"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import Image from "next/image";
import LottieAnimation from "./LottieAnimation"; // helper component

export default function AnimatedFooter() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const lottieSrcLight =
    "https://lottie.host/c7dd88d3-a398-4885-baa7-039f5d632cf2/pSa3HzWGDW.lottie";
  const lottieSrcDark =
    "https://lottie.host/a2805080-b708-4ec9-98bb-fa8b200776fd/KSesjfg2R4.lottie";

  // Generate small randomized variations
  const generateLottieConfig = (count: number) => {
    return Array(count)
      .fill(0)
      .map(() => ({
        speed: +(Math.random() * 0.3 + 0.5).toFixed(2), // 0.5-0.8
        segment: (() => {
          const start = Math.floor(Math.random() * 10); // 0–9
          const minLength = 40; // min 40 frames
          const end = Math.min(
            start + Math.floor(Math.random() * 20 + minLength),
            75
          ); // cap at 75
          return [start, end] as [number, number];
        })(),
        width: 130,
        height: 130,
      }));
  };

  const darkLotties = generateLottieConfig(4); // four stars

  return (
    <div className="fixed bottom-0 w-full z-0 pointer-events-none">
      {/* Light mode */}
      {resolvedTheme === "light" && (
        <div className="flex mx-auto w-10/12">
          <LottieAnimation height={600} width={600} src={lottieSrcLight} />
        </div>
      )}

      {/* Dark mode */}
      {resolvedTheme === "dark" && (
        <div className="flex justify-between mx-auto w-10/12 bg-[url('/star-bg.png')] bg-repeat-x">
          {Array(2)
            .fill(0)
            .map((_, colIndex) => (
              <div key={colIndex}>
                {darkLotties
                  .slice(colIndex * 2, colIndex * 2 + 2)
                  .map((cfg, idx) => (
                    <LottieAnimation
                      key={idx}
                      src={lottieSrcDark}
                      speed={cfg.speed}
                      segment={cfg.segment}
                      width={cfg.width}
                      height={cfg.height}
                    />
                  ))}
              </div>
            ))}
        </div>
      )}

      <div className="md:justify-between mx-auto flex w-10/12 pb-2 justify-start">
        <Image
          src="/desertplant1.png"
          alt="desert plant 1"
          priority
          width={200}
          height={200}
          className="lg:w-64 w-32 h-auto"
        />
        <Image
          src="/desertplant2.png"
          alt="desert plant 2"
          priority
          width={200}
          height={200}
          className="lg:w-64 w-32"
        />
      </div>
    </div>
  );
}
