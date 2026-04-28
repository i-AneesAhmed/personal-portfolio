"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed pointer-events-none z-30 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{
        width: "400px",
        height: "400px",
        background:
          "radial-gradient(circle, rgba(0, 243, 255, 0.06) 0%, rgba(188, 19, 254, 0.03) 30%, transparent 70%)",
        borderRadius: "50%",
        willChange: "left, top",
      }}
    />
  );
}
