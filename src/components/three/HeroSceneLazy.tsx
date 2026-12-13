"use client";

import dynamic from "next/dynamic";

/** Three.js sahnesini yalnızca istemcide ve tembel olarak yükler (ilk JS paketini küçültür). */
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export function HeroSceneLazy() {
  return <HeroScene />;
}
