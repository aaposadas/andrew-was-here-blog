"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

interface LottieAnimationProps {
  src: string;
  speed?: number;
  segment?: [number, number];
  width?: number;
  height?: number;
}

export default function LottieAnimation({
  src,
  speed = 1,
  segment,
  width,
  height,
}: LottieAnimationProps) {
  return (
    <DotLottieReact
      src={src}
      loop
      autoplay
      speed={speed}
      segment={segment}
      style={{ width, height }}
    />
  );
}
