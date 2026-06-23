import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export const useRevealAnimation = (
  containerRef: RefObject<HTMLElement | null>,
  isRevealed: boolean
) => {
  useGSAP(
    () => {
      if (!isRevealed || !containerRef.current) return;

      const elements = containerRef.current.children;

      gsap.fromTo(
        elements,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power2.out",
          delay: 0.2, // slight delay after splash screen unmounts
        }
      );
    },
    { dependencies: [isRevealed], scope: containerRef }
  );
};

export const useScrollAnimation = (
  ref: RefObject<HTMLElement | null>,
  type: "fade-up" | "slide-left" | "slide-right" | "scale-in" | "reveal-mask",
  options: { delay?: number; duration?: number; threshold?: number } = {}
) => {
  const { delay = 0, duration = 1 } = options;

  useGSAP(
    () => {
      if (!ref.current) return;

      const el = ref.current;
      
      let fromProps: gsap.TweenVars = {};
      let toProps: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%", // when the top of the element hits 85% of viewport
          toggleActions: "play none none reverse",
        },
      };

      switch (type) {
        case "fade-up":
          fromProps = { opacity: 0, y: 100 };
          break;
        case "slide-left":
          fromProps = { opacity: 0, x: 100 };
          break;
        case "slide-right":
          fromProps = { opacity: 0, x: -100 };
          break;
        case "scale-in":
          fromProps = { opacity: 0, scale: 0.8 };
          break;
        case "reveal-mask":
          fromProps = { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" };
          toProps.clipPath = "polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)";
          toProps.ease = "power4.inOut";
          toProps.duration = 1.5;
          break;
      }

      gsap.fromTo(el, fromProps, toProps);
    },
    { scope: ref }
  );
};

export const useParallaxAnimation = (
  ref: RefObject<HTMLElement | null>,
  speed: number = 0.5
) => {
  useGSAP(
    () => {
      if (!ref.current) return;

      gsap.fromTo(
        ref.current,
        { y: 0 },
        {
          y: () => -window.innerHeight * speed,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: ref }
  );
};