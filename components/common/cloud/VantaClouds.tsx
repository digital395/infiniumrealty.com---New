"use client";

import { useEffect, useRef, type ReactNode } from "react";

type VantaEffect = { destroy: () => void; resize?: () => void };

interface VantaCloudsProps {
  children?: ReactNode;
  className?: string;
}

/**
 * Full-bleed Vanta "clouds2" background.
 * Loaded client-side only (three + vanta touch `window`).
 * The CSS gradient on the wrapper is the fallback while WebGL loads
 * or when WebGL is unavailable.
 */
export default function VantaClouds({ children, className = "" }: VantaCloudsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let effect: VantaEffect | null = null;
    let cancelled = false;

    (async () => {
      try {
        const THREE = await import("three");
        const mod: any = await import("vanta/dist/vanta.clouds2.min");
        const CLOUDS2 = mod.default ?? mod;
        if (cancelled || !ref.current) return;

        effect = CLOUDS2({
          el: ref.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          // clouds2 defaults
          backgroundColor: 0x000000,
          skyColor: 0x5ca6ca,
          cloudColor: 0xadc1de,
          lightColor: 0xffffff,
          speed: 1,
          texturePath: "/noise.png",
        }) as VantaEffect;
      } catch (err) {
        // WebGL unsupported etc. — the CSS gradient fallback stays visible.
        console.warn("Vanta clouds2 failed to start", err);
      }
    })();

    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative min-h-[100svh] w-full overflow-hidden bg-gradient-to-b from-[#5ca6ca] to-[#adc1de] ${className}`}
    >
      {children}
    </div>
  );
}
