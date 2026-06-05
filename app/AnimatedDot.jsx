"use client";

import { useEffect, useState } from "react";

const STAR_COLORS = [
  "#ffffff",
  "#ffe9c4",
  "#cad7ff",
  "#ffd2a1",
  "#a8c4ff",
  "#fff4e0",
];

function generateKeyframes(id) {
  const steps = 10;
  let x = 0;
  let y = 0;

  const keyframes = Array.from({ length: steps + 1 }, (_, i) => {
    const percent = Math.round((i / steps) * 100);
    x += (Math.random() - 0.5) * 80;
    y += (Math.random() - 0.5) * 40;
    x = Math.max(-200, Math.min(200, x));
    y = Math.max(-80, Math.min(80, y));
    const opacity = i === 0 || i === steps ? 0 : Math.random() * 0.5 + 0.3;
    return `${percent}% { transform: translate(${x}px, ${y}px); opacity: ${opacity}; }`;
  });

  return `@keyframes floatDot${id} { ${keyframes.join(" ")} }`;
}

const twinkleKeyframes = `
  @keyframes twinkle {
    0%, 100% { filter: brightness(1); }
    40%       { filter: brightness(3.5); }
    70%       { filter: brightness(0.6); }
  }
`;

function randomSize() {
  const rand = Math.random();
  if (rand < 0.6) return Math.random() * 2 + 0.8; // 60% → tiny
  if (rand < 0.85) return Math.random() * 2 + 2.5; // 25% → small
  if (rand < 0.97) return Math.random() * 2 + 4; // 12% → medium
  return Math.random() * 2 + 6; //  3% → large
}

export default function AnimatedDots() {
  const [mounted, setMounted] = useState(false);
  const [dots, setDots] = useState([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 320 }, (_, i) => {
        const duration = Math.random() * 5 + 10;
        const size = randomSize();
        return {
          id: i,
          size,
          left: Math.random() * 100,
          top: Math.random() * 100,
          delay: -(Math.random() * duration),
          duration,
          twinkleDuration: Math.random() * 4 + 3,
          twinkleDelay: -(Math.random() * 5),
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          keyframes: generateKeyframes(i),
        };
      }),
    );
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <style>{twinkleKeyframes}</style>
      <style>{dots.map((d) => d.keyframes).join("\n")}</style>

      {/* Stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[5]">
        {dots.map((dot) => (
          <span
            key={dot.id}
            className="absolute rounded-full"
            style={{
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              background: dot.color,
              opacity: 0,
              willChange: "transform, opacity, filter",
              boxShadow:
                dot.size > 4
                  ? `0 0 ${dot.size * 2}px ${dot.size}px ${dot.color}66`
                  : `0 0 ${dot.size * 1.5}px ${dot.size * 0.8}px ${dot.color}44`,
              animation: `
                floatDot${dot.id} ${dot.duration}s ${dot.delay}s infinite ease-in-out,
                twinkle ${dot.twinkleDuration}s ${dot.twinkleDelay}s infinite ease-in-out
              `,
            }}
          />
        ))}
      </div>
    </>
  );
}
