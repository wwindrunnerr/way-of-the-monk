"use client";

import { useState } from "react";
import { LandingIntro } from "@/components/home/LandingIntro";
import { WanderingIsleMap } from "@/components/isle/WanderingIsleMap";
import { MistOverlay } from "@/components/shared/MistOverlay";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-950 text-stone-100">
      <MistOverlay />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.18),transparent_45%)]" />
      {!entered && <LandingIntro onEnter={() => setEntered(true)} />}

      <section
        className={`absolute inset-0 transition-opacity duration-1000 ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-stone-950" />

        <div className="relative flex min-h-screen items-center justify-center p-6">
          <WanderingIsleMap />
        </div>
      </section>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent" />
    </main>
  );
}