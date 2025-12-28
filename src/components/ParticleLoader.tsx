"use client";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

type ParticleLoaderProps = {
  active: boolean;
  message?: string;
};

export default function ParticleLoader({ active, message }: ParticleLoaderProps) {
  const controls = useAnimationControls();

  useEffect(() => {
    controls.start(active ? "animate" : "idle");
  }, [active, controls]);

  const particles = Array.from({ length: 36 }).map((_, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, scale: 0.4 }}
      variants={{
        animate: {
          opacity: [0.2, 1, 0.25],
          scale: [0.4, 1, 0.6],
          transition: {
            duration: 2.2,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut",
          },
        },
        idle: {
          opacity: 0,
          scale: 0.4,
        },
      }}
      className="absolute rounded-full"
      style={{
        width: 6,
        height: 6,
        left: `${50 + Math.cos((i / 36) * Math.PI * 2) * 40}%`,
        top: `${50 + Math.sin((i / 36) * Math.PI * 2) * 40}%`,
        background:
          "radial-gradient(circle, rgba(0,255,255,0.9) 0%, rgba(0,255,255,0.3) 60%, transparent 100%)",
        filter: "drop-shadow(0 0 6px rgba(0,255,255,0.8))",
      }}
      animate={controls}
    />
  ));

  return (
    <div className="relative h-40 w-40">
      <motion.div
        animate={controls}
        initial={{ opacity: 0 }}
        variants={{
          animate: { opacity: 1 },
          idle: { opacity: 0 },
        }}
        className="absolute inset-0"
      >
        {particles}
      </motion.div>
      {active && (
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center text-white/80">
          <p className="text-sm">{message || "Shaping Dreamscape..."}</p>
        </div>
      )}
    </div>
  );
}
