const About = () => (
  <section id="about" aria-labelledby="about-heading" className="section-standard about-section">
    <div className="layout-container">
      <div className="content-standard about-brief">
        <div className="about-copy">
          <h2 id="about-heading" className="section-title">About</h2>
          <p>I'm a cyber security student at FAST NUCES Islamabad. In my internships I've deployed Wazuh and Elastic, written XML and YARA detection rules, triaged 30+ alerts a day and investigated a Lumma Stealer packet capture.</p>
          <p>I also write software. At NetraLink I owned analytics, audit and reporting for a DNS firewall built in Go, and I led the team behind RootSentinel, the detector you can try at the top of this page.</p>
          <p>On campus I'm Head of Operations at Cyber Space Legion. I also write forensics challenges for CTFs, including NASCON 2026 and RDX National CTF.</p>
          <p className="about-direction">Next, I want to learn to secure the cloud systems these applications run on.</p>
        </div>
        <dl className="about-facts">
          <div><dt>Looking for</dt><dd>SOC, detection and security engineering roles</dd></div>
          <div><dt>Education</dt><dd>BS Cyber Security, Class of 2028</dd></div>
          <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
        </dl>
      </div>
    </div>
  </section>
);

export default About;
