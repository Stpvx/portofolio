"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Max tilt in degrees. Touch devices get half. */
  max?: number;
  /** Render the holographic pointer glare. */
  glare?: boolean;
};

/**
 * Wraps content in a pointer/touch-reactive 3D perspective card.
 * GSAP drives the rotation; the glare follows the pointer via CSS vars.
 * Falls back to a static card under prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className = "",
  style,
  max = 8,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const strength = e.pointerType === "touch" ? max * 0.5 : max;

    gsap.to(el, {
      rotationY: (px - 0.5) * strength * 2,
      rotationX: -(py - 0.5) * strength * 2,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power3.out",
      overwrite: true,
    });

    if (glareRef.current) {
      glareRef.current.style.setProperty("--mx", `${px * 100}%`);
      glareRef.current.style.setProperty("--my", `${py * 100}%`);
      glareRef.current.style.opacity = "1";
    }
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.6)",
      overwrite: true,
    });
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`group relative [transform-style:preserve-3d] will-change-transform ${className}`}
      style={style}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(0, 240, 255, 0.2), transparent 65%)",
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}
