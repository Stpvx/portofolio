"use client";

// SSR-safe boundary for the WebGL hero: nothing renders on the server,
// and three.js never enters the server bundle.

import dynamic from "next/dynamic";

const InteractiveScene = dynamic(
  () => import("./InteractiveScene").then((m) => m.InteractiveScene),
  { ssr: false },
);

export default function SceneWrapper() {
  return <InteractiveScene />;
}
