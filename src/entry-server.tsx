import { renderToString } from "react-dom/server";
import App from "./App";

/** Build the same component tree that the browser hydrates, without browser effects. */
export function render() {
  return renderToString(<App />);
}
