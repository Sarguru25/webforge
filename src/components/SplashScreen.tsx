"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useIntroAnimation } from "@/hooks/useIntroAnimation";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplitText = ({ text }: { text: string }) => {
  return (
    <>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="exit-part inline-block"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </span>
      ))}
    </>
  );
};

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // To avoid scroll while splash screen is active
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useIntroAnimation(containerRef, onComplete);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#001507] text-white"
    >
      <div className="text-center font-sans tracking-tight">
        <h1 className="hello-text text-2xl md:text-5xl lg:text-7xl font-bold mb-4 flex items-center justify-center gap-4">
          <SplitText text="Hello Friends" />
          <div className="hand-icon inline-block exit-part">
            <Image
              src="/hand.svg"
              alt="Waving Hand"
              width={70}
              height={70}
              priority
              className="w-20 h-20 md:w-55 md:h-55"
            />
          </div>
        </h1>
        <p className="nice-text text-2xl md:text-3xl font-light text-gray-300">
          <SplitText text="Nice to meet you" />
        </p>
      </div>
    </div>
  );
}
