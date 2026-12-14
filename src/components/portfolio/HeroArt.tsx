"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { mountHeroScene } from "./hero-scene";

export default function HeroArt() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof mountHeroScene> | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const target = host.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;

    async function update() {
      const attempt = ++generation;
      scene.current?.dispose();
      scene.current = undefined;
      setReady(false);
      setPaused(false);
      if (!target || motionPreference.matches) return;

      try {
        const { mountHeroScene } = await import("./hero-scene");
        if (generation === attempt) {
          scene.current = mountHeroScene(target, () => setReady(true), () => setReady(false));
        }
      } catch {
        // The image remains visible if WebGL or the scene chunk is unavailable.
      }
    }

    const frame = requestAnimationFrame(update);
    motionPreference.addEventListener("change", update);
    return () => {
      generation++;
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", update);
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, []);

  function toggleAnimation() {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  }

  return (
    <div className={`hero-art${ready ? " hero-art-ready" : ""}`}>
      <span className="hero-art-cross hero-art-top-left" aria-hidden="true" />
      <span className="hero-art-cross hero-art-bottom-right" aria-hidden="true" />
      <div className="hero-art-image" aria-hidden="true">
        <Image src="/images/projects/developer-portfolio.webp" alt="" fill sizes="(max-width: 820px) 100vw, 50vw" loading="eager" />
      </div>
      <div className="hero-canvas" ref={host} aria-hidden="true" />
      {ready && (
        <button className="art-playback" type="button" onClick={toggleAnimation} aria-label={paused ? "Play 3D animation" : "Pause 3D animation"}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
