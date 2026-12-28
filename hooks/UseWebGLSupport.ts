import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

let supported: boolean | undefined;

function readSupport() {
  if (supported === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    supported = context !== null;
    // Browsers cap the number of live contexts; this one was only a question.
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return supported;
}

/** `undefined` on the server and during hydration, then whether WebGL works. */
export function useWebGLSupport() {
  return useSyncExternalStore(subscribe, readSupport, () => undefined);
}
