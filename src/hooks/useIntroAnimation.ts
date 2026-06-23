import { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export const useIntroAnimation = (
  containerRef: RefObject<HTMLElement | null>,
  onComplete: () => void
) => {
  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // Targets
      const helloText = containerRef.current.querySelector(".hello-text");
      const handIcon = containerRef.current.querySelector(".hand-icon");
      const niceText = containerRef.current.querySelector(".nice-text");
      const splitChars = containerRef.current.querySelectorAll(".exit-part");

      // Initial state
      gsap.set([helloText, niceText], {
        opacity: 0,
        y: 30,
        scale: 0.9,
        filter: "blur(10px)",
      });
      gsap.set(handIcon, {
        opacity: 0,
        scale: 0,
        rotate: -30,
      });

      // 1. Entrance Animation
      tl.to([helloText], {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1,
        ease: "power3.out",
      })
      .to(
        handIcon,
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      )
      .to(
        niceText,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
        },
        "-=0.6"
      );

      // 2. Waving Animation for the hand (approx 2 seconds)
      tl.to(handIcon, {
        rotate: 20,
        duration: 0.2,
        yoyo: true,
        repeat: 7,
        ease: "sine.inOut",
        transformOrigin: "bottom right"
      }, "-=0.2");

      // Hold for a moment to let the user read
      tl.to({}, { duration: 0.3 });

      // 3. Exit animation
      tl.to(splitChars, {
        y: () => -50 - Math.random() * 50,
        x: () => (Math.random() - 0.5) * 50,
        opacity: 0,
        scale: 1.2,
        filter: "blur(10px)",
        duration: 1,
        stagger: {
          each: 0.02,
          from: "random"
        },
        ease: "power2.in",
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      }, "-=0.5");
    },
    { scope: containerRef }
  );
};
