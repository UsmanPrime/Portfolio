import {
  BoxGeometry, Color, DirectionalLight, DoubleSide, EdgesGeometry, Group, HemisphereLight, InstancedMesh, LineBasicMaterial,
  LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D, OrthographicCamera, PCFSoftShadowMap, PlaneGeometry,
  QuadraticBezierCurve3, Raycaster, RingGeometry, Scene, SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import type { BufferGeometry, Material } from "three";
import { isMachine, labCamera, labelledNodes, labelPosition, machineIds, machines, nodes } from "@/data/labScenario";
import type { MachineId, NodeId } from "@/data/labScenario";
import { cableToCore, healthyMachines, routeBetween } from "./labSimulation";
import type { LabEvent, MachineStates, Route } from "./labSimulation";

/* Draws the simulation. It keeps no rules of its own: machine states change only through events and sync(). */

export interface LabScene {
  /** Resolves when the shaders are compiled and the first frame is drawn. */
  ready: Promise<void>;
  handle(event: LabEvent): void;
  /** Match the simulation after a reset, or when the scene loads during an attack. */
  sync(states: MachineStates): void;
  /** A small hop, for a machine picked while nothing is running. */
  nudge(id: MachineId): void;
  setMotion(on: boolean): void;
  render(seconds: number): void;
  dispose(): void;
}

interface Options {
  labels: Partial<Record<NodeId, HTMLElement | null>>;
  onSelect: (id: MachineId) => void;
  onContextLost: () => void;
}

const TRAFFIC = 46;
const PACKET_CUBES = 7;
const PACKET_GAP = .36;
const BEAM_SECONDS = 2.6;
const MAX_TURN = .6;
/** With motion off, frames are drawn only for this long after something changes. */
const SETTLE_SECONDS = 3;

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

export function createLabScene(stage: HTMLElement, { labels, onSelect, onContextLost }: Options): LabScene {
  const css = getComputedStyle(stage);
  const token = (name: string) => {
    const [h, s, l] = css.getPropertyValue(name).trim().split(/\s+/).map(parseFloat);
    return new Color().setHSL(h / 360, s / 100, l / 100, SRGBColorSpace);
  };
  const paper = token("--lab-paper");
  const sage = token("--hero-sage");
  const lime = token("--brand-lime");
  const alertRed = token("--lab-alert");
  const infectedRed = token("--lab-infected");
  const screen = token("--lab-screen");
  const infectedScreen = token("--lab-infected-screen");

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  stage.prepend(canvas);

  const scene = new Scene();
  const world = new Group();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 100);
  camera.position.copy(labCamera.position);
  camera.lookAt(0, 0, 0);
  camera.position.add(labCamera.pan);
  const sun = new DirectionalLight(token("--lab-sun"), 2.6);
  sun.position.set(-6, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 40 });
  scene.add(world, sun, new HemisphereLight(token("--lab-sky"), token("--lab-cable"), 2.1));

  /* ---------- building blocks ---------- */
  const unitBox = new BoxGeometry(1, 1, 1);
  const matte = (color: Color) => new MeshLambertMaterial({ color });
  const box = (parent: Object3D, material: Material, size: [number, number, number], at: [number, number, number]) => {
    const mesh = new Mesh(unitBox, material);
    mesh.scale.set(...size);
    mesh.position.set(...at);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const floorPoint = (id: NodeId) => new Vector3(nodes[id].x, 0, nodes[id].z);
  const groupAt = (id: NodeId) => {
    const group = new Group();
    group.position.copy(floorPoint(id));
    world.add(group);
    return group;
  };

  /* ---------- floor, cables and fixed nodes ---------- */
  const slab = matte(token("--lab-slab"));
  for (const [x, z, width, depth] of [[2.5, 6.8, 10.4, 2.9], [-5, -2.6, 3, 3], [7.3, -2.7, 4.6, 5], [1.2, -6.2, 3, 2.8], [-7.6, 6.6, 2.4, 2.4]]) {
    box(world, slab, [width, .3, depth], [x, -.15, z]);
  }
  const cable = matte(token("--lab-cable"));
  for (const id of labelledNodes) {
    const corners = cableToCore(id);
    corners.slice(1).forEach(([x, z], index) => {
      const [startX, startZ] = corners[index];
      const run = box(world, cable, [Math.abs(x - startX) + .13, .05, Math.abs(z - startZ) + .13], [(x + startX) / 2, .03, (z + startZ) / 2]);
      run.castShadow = false;
    });
  }
  box(world, matte(sage), [1, .35, 1], [0, .17, 0]);

  const tower = groupAt("soc");
  const towerSkin = matte(sage);
  box(tower, towerSkin, [1.9, .3, 1.5], [0, .15, 0]);
  const lamp = matte(sage);
  for (let i = 0; i < 3; i++) box(tower, lamp, [1.5 - i * .32, .55, 1.1 - i * .2], [0, .6 + i * .62, 0]);

  const wall = groupAt("fw");
  wall.rotation.y = Math.PI / 4;
  const brick = matte(token("--lab-wall"));
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 4; column++) {
      box(wall, brick, [.66, .34, .42], [(column - 1.5) * .7 + (row % 2 ? .17 : -.17), .2 + row * .38, 0]);
    }
  }
  const cloud = groupAt("net");
  const cloudSkin = matte(token("--lab-cloud"));
  for (const [x, y, z, size] of [[0, .55, 0, 1.1], [-.62, .34, .45, .68], [.6, .4, -.4, .8], [.5, .26, .62, .52]]) {
    box(cloud, cloudSkin, [size, size, size], [x, y, z]);
  }

  /* ---------- machines ---------- */
  const keys = matte(token("--lab-keys"));
  const keysPlane = new PlaneGeometry(1.1, .42);
  const screenPlane = new PlaneGeometry(1, 1);
  const cageBox = new BoxGeometry(1.9, 2, 1.9).translate(0, 1, 0);
  const cageEdges = new EdgesGeometry(cageBox);
  const cageSkin = new MeshBasicMaterial({ color: lime, transparent: true, opacity: .2, depthWrite: false });
  const cageLine = new LineBasicMaterial({ color: lime });
  const ringShape = new RingGeometry(.94, 1, 40);

  const buildMachine = (id: MachineId) => {
    const group = groupAt(id);
    const skin = matte(paper);
    const face = new MeshBasicMaterial({ color: screen });
    const panel = (parent: Object3D, width: number, height: number, at: [number, number, number]) => {
      const mesh = new Mesh(screenPlane, face);
      mesh.scale.set(width, height, 1);
      mesh.position.set(...at);
      parent.add(mesh);
    };
    if (machines[id].kind === "laptop") {
      box(group, skin, [1.35, .12, .95], [0, .08, 0]);
      const lid = new Group();
      lid.position.set(0, .13, -.45);
      lid.rotation.x = -.28;
      box(lid, skin, [1.35, .92, .08], [0, .46, 0]);
      panel(lid, 1.18, .74, [0, .47, .045]);
      const keyboard = new Mesh(keysPlane, keys);
      keyboard.rotation.x = -Math.PI / 2;
      keyboard.position.set(0, .145, -.08);
      group.add(lid, keyboard);
    } else {
      const [units, width] = id === "dc" ? [5, 1.5] : [3, 1.4];
      for (let i = 0; i < units; i++) {
        box(group, skin, [width, .5, 1.25], [0, .27 + i * .57, 0]);
        panel(group, width * .8, .16, [0, .27 + i * .57, .63]);
      }
    }
    const cage = new Mesh(cageBox, cageSkin);
    cage.add(new LineSegments(cageEdges, cageLine));
    cage.scale.y = .001;
    cage.visible = false;
    const ring = new Mesh(ringShape, new MeshBasicMaterial({ color: alertRed, transparent: true, side: DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = .06;
    ring.visible = false;
    group.add(cage, ring);
    return { group, skin, face, cage, ring, hop: 0 };
  };
  const models = Object.fromEntries(machineIds.map(id => [id, buildMachine(id)])) as Record<MachineId, ReturnType<typeof buildMachine>>;
  let states = healthyMachines();

  /* ---------- background traffic ---------- */
  const routes = new Map<string, Route>();
  const routeFor = (from: NodeId, to: NodeId) => {
    const key = `${from}>${to}`;
    let route = routes.get(key);
    if (!route) routes.set(key, route = routeBetween(from, to));
    return route;
  };
  const spot = new Vector3();
  /** Writes the point `distance` along a route into `spot`. */
  const travel = ({ points, marks, length }: Route, distance: number, height: number) => {
    const reached = Math.max(0, Math.min(length, distance));
    let i = 1;
    while (i < marks.length - 1 && marks[i] < reached) i++;
    const share = (reached - marks[i - 1]) / (marks[i] - marks[i - 1] || 1);
    const [startX, startZ] = points[i - 1];
    spot.set(startX + (points[i][0] - startX) * share, height, startZ + (points[i][1] - startZ) * share);
  };
  const traffic = new InstancedMesh(new BoxGeometry(.2, .14, .2), new MeshBasicMaterial(), TRAFFIC);
  traffic.frustumCulled = false;
  world.add(traffic);
  const dummy = new Object3D();
  const plainTraffic = token("--lab-traffic");
  const destinations: NodeId[] = ["net", "net", "file", "dc", ...machineIds];
  const spawn = (index: number) => {
    const machine = pick(machineIds);
    const telemetry = index % 3 === 0;
    let peer: NodeId = telemetry ? "soc" : pick(destinations);
    if (peer === machine) peer = "net";
    const incoming = !telemetry && Math.random() < .5;
    traffic.setColorAt(index, telemetry ? sage : plainTraffic);
    traffic.instanceColor!.needsUpdate = true;
    return { machine, peer, route: incoming ? routeFor(peer, machine) : routeFor(machine, peer), distance: 0, speed: 2.2 + Math.random() * 2 };
  };
  const flows = Array.from({ length: TRAFFIC }, (_, index) => {
    const flow = spawn(index);
    flow.distance = Math.random() * flow.route.length;
    return flow;
  });

  /* ---------- attack packets and alert beams ---------- */
  const packetSkin = new MeshBasicMaterial({ color: alertRed });
  const packets: { route: Route; distance: number; speed: number; cubes: Mesh[] }[] = [];
  const beams: { mesh: Mesh<TubeGeometry, MeshBasicMaterial>; age: number; count: number; landed: boolean }[] = [];
  let lampLevel = 0;

  const showPacket = (from: NodeId, to: NodeId, duration: number) => {
    if (!motion) return;
    const route = routeFor(from, to);
    const cubes = Array.from({ length: PACKET_CUBES }, (_, index) => {
      const cube = new Mesh(unitBox, packetSkin);
      cube.scale.setScalar(.34 * (1 - index * .12));
      cube.visible = false;
      world.add(cube);
      return cube;
    });
    packets.push({ route, distance: 0, speed: route.length / duration, cubes });
  };
  const showBeam = (id: MachineId) => {
    const start = floorPoint(id).setY(1);
    const end = floorPoint("soc").setY(2.4);
    const middle = start.clone().add(end).multiplyScalar(.5).setY(6);
    const tube = new TubeGeometry(new QuadraticBezierCurve3(start, middle, end), 40, .07, 6);
    const mesh = new Mesh(tube, new MeshBasicMaterial({ color: lime, transparent: true }));
    if (motion) tube.setDrawRange(0, 0);
    world.add(mesh);
    beams.push({ mesh, age: 0, count: tube.index!.count, landed: false });
  };
  const removePacket = (index: number) => packets.splice(index, 1).forEach(({ cubes }) => world.remove(...cubes));
  const removeBeam = (index: number) => beams.splice(index, 1).forEach(({ mesh }) => {
    world.remove(mesh);
    mesh.geometry.dispose();
    mesh.material.dispose();
  });
  const clearEffects = () => {
    while (packets.length) removePacket(0);
    while (beams.length) removeBeam(0);
  };

  /* ---------- size, turning and picking ---------- */
  let motion = true;
  let awake = SETTLE_SECONDS;
  let clock = 0;
  let yaw = 0;
  let turn = 0;
  let lean = 0;
  let drag: { x: number; turn: number; moved: number } | null = null;
  const wake = () => { awake = SETTLE_SECONDS; };

  const resize = () => {
    const { clientWidth, clientHeight } = stage;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    const unit = Math.max(labCamera.width / clientWidth, labCamera.height / clientHeight) / 2;
    camera.right = clientWidth * unit;
    camera.left = -camera.right;
    camera.top = clientHeight * unit;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    wake();
    // Resizing clears the canvas, so redraw before the browser paints.
    if (compiled) renderer.render(scene, camera);
  };
  const placeLabels = () => labelledNodes.forEach(id => {
    const { x, y } = labelPosition(id, yaw);
    labels[id]?.style.setProperty("--x", x.toFixed(3));
    labels[id]?.style.setProperty("--y", y.toFixed(3));
  });

  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const press = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button")) return;
    drag = { x: event.clientX, turn, moved: 0 };
  };
  const move = (event: PointerEvent) => {
    if (drag) {
      const distance = event.clientX - drag.x;
      turn = Math.max(-MAX_TURN, Math.min(MAX_TURN, drag.turn + distance * .004));
      drag.moved = Math.max(drag.moved, Math.abs(distance));
      wake();
    } else if (event.pointerType === "mouse") {
      lean = (event.clientX / window.innerWidth - .5) * .09;
    }
  };
  const release = (event: PointerEvent) => {
    const pressed = drag;
    drag = null;
    if (!pressed || pressed.moved > 6) return;
    const bounds = stage.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
    raycaster.setFromCamera(pointer, camera);
    let nearest = Infinity;
    let selected: MachineId | undefined;
    for (const id of machineIds) {
      const hit = raycaster.intersectObject(models[id].group, true).find(({ object }) => object !== models[id].ring);
      if (hit && hit.distance < nearest) { nearest = hit.distance; selected = id; }
    }
    if (selected) onSelect(selected);
  };
  const cancel = () => { drag = null; };
  const lost = (event: Event) => { event.preventDefault(); onContextLost(); };
  const observer = new ResizeObserver(resize);
  stage.addEventListener("pointerdown", press);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", cancel);
  canvas.addEventListener("webglcontextlost", lost);

  /* ---------- frames ---------- */
  const animate = (seconds: number) => {
    clock += seconds;
    const ease = 1 - Math.exp(-seconds * 7);
    const target = turn + (motion ? lean : 0);
    if (Math.abs(target - yaw) > .0005) {
      yaw += (target - yaw) * ease;
      world.rotation.y = yaw;
      renderer.shadowMap.needsUpdate = true;
      placeLabels();
    }

    traffic.visible = motion;
    if (motion) {
      flows.forEach((flow, index) => {
        flow.distance += flow.speed * seconds;
        if (flow.distance > flow.route.length) flow = flows[index] = spawn(index);
        travel(flow.route, flow.distance, .13);
        dummy.position.copy(spot);
        const cut = states[flow.machine].isolated || (isMachine(flow.peer) && states[flow.peer].isolated);
        dummy.scale.setScalar(cut ? 0 : 1);
        dummy.updateMatrix();
        traffic.setMatrixAt(index, dummy.matrix);
      });
      traffic.instanceMatrix.needsUpdate = true;
    }

    for (let i = packets.length; i--;) {
      const packet = packets[i];
      packet.distance += packet.speed * seconds;
      packet.cubes.forEach((cube, index) => {
        const distance = packet.distance - index * PACKET_GAP;
        cube.visible = distance > 0 && distance < packet.route.length;
        if (!cube.visible) return;
        travel(packet.route, distance, .3);
        cube.position.copy(spot);
      });
      if (packet.distance > packet.route.length + PACKET_CUBES * PACKET_GAP) removePacket(i);
    }

    for (let i = beams.length; i--;) {
      const beam = beams[i];
      beam.age += seconds;
      const drawn = motion ? Math.min(1, beam.age / .55) : 1;
      beam.mesh.geometry.setDrawRange(0, Math.floor(beam.count * drawn / 18) * 18);
      beam.mesh.material.opacity = Math.max(0, Math.min(1, BEAM_SECONDS - beam.age));
      if (beam.age > .5 && !beam.landed) { beam.landed = true; lampLevel = 1; }
      if (beam.age > BEAM_SECONDS) removeBeam(i);
    }
    lampLevel = Math.max(0, lampLevel - seconds * .7);
    lamp.color.copy(sage).lerp(lime, lampLevel);

    for (const id of machineIds) {
      const { infected, alerted, isolated } = states[id];
      const model = models[id];
      const { skin, face, cage, ring, group } = model;
      skin.color.lerp(infected ? (alerted ? alertRed : infectedRed) : paper, ease);
      face.color.lerp(isolated ? lime : infected ? infectedScreen : screen, ease);
      cage.scale.y += ((isolated ? 1 : .001) - cage.scale.y) * (motion ? ease : 1);
      cage.visible = isolated || cage.scale.y > .02;
      ring.visible = infected && !isolated;
      const wave = motion ? clock * .8 % 1 : 0;
      ring.scale.setScalar(.8 + wave * 1.3);
      ring.material.opacity = 1 - wave;
      if (model.hop) {
        model.hop = motion ? Math.max(0, model.hop - seconds * 2.4) : 0;
        group.position.y = Math.sin(model.hop * Math.PI) * .5;
        renderer.shadowMap.needsUpdate = true;
      }
    }
  };

  let compiled = false;
  let disposed = false;
  renderer.shadowMap.needsUpdate = true;
  resize();
  observer.observe(stage);
  const ready = renderer.compileAsync(scene, camera).then(() => {
    if (disposed) return;
    compiled = true;
    animate(0);
    renderer.render(scene, camera);
  });

  const freeGpu = () => {
    clearEffects();
    const resources = new Set<BufferGeometry | Material>([unitBox, packetSkin]);
    scene.traverse(object => {
      if (object instanceof Mesh || object instanceof LineSegments) resources.add(object.geometry).add(object.material);
    });
    resources.forEach(resource => resource.dispose());
    traffic.dispose();
    sun.dispose();
    renderer.dispose();
  };

  return {
    ready,
    handle(event) {
      if (event.type === "log") return;
      wake();
      if (event.type === "packet") showPacket(event.from, event.to, event.duration);
      else if (event.type === "infect") states[event.machine].infected = event.infected;
      else if (event.type === "isolate") states[event.machine].isolated = true;
      else if (event.type === "alert") {
        states[event.machine].alerted = true;
        showBeam(event.machine);
      }
    },
    sync(next) {
      states = next;
      clearEffects();
      wake();
    },
    nudge(id) {
      if (motion) models[id].hop = 1;
    },
    setMotion(on) {
      motion = on;
      if (!on) while (packets.length) removePacket(0);
      wake();
    },
    render(seconds) {
      if (!compiled) return;
      if (!motion && awake <= 0) return;
      awake -= seconds;
      animate(seconds);
      renderer.render(scene, camera);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      observer.disconnect();
      stage.removeEventListener("pointerdown", press);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.remove();
      // Three.js still reads the materials while shaders compile, so wait for that to end.
      if (compiled) freeGpu();
      else void ready.then(freeGpu);
    },
  };
}
