"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (
        !sectionRef.current ||
        !pinRef.current ||
        !titleRef.current ||
        !overlayRef.current
      )
        return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          pin: pinRef.current,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // 1. Fade out the subtitle very early in the scroll (0 to 15%)
      if (subtitleRef.current) {
        tl.to(subtitleRef.current, { opacity: 0, duration: 0.15 }, 0);
      }

      // 2. Scale the yellow title massively over the entire scroll duration (0 to 100%)
      tl.to(
        titleRef.current,
        {
          scale: 800,
          duration: 1, // Relative duration 1
          ease: "power2.in",
        },
        0, // Start at time 0
      );

      // 3. Fade in a solid yellow overlay to perfectly seal all gaps.
      // This happens towards the end of the scale (from 60% to 100% of the scroll)
      tl.to(
        overlayRef.current,
        {
          opacity: 1,
          duration: 0.4,
          ease: "power1.inOut",
        },
        0.6, // Starts at 60% of the timeline
      );
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef} style={{ height: "150vh" }}>
      <section
        ref={pinRef}
        id="hero"
        className="relative w-full h-screen bg-jd-green flex items-center justify-center overflow-hidden z-30"
      >
        {/* Solid yellow overlay that fades in to cover the green background and seal the text gaps */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-jd-yellow opacity-0 z-40 pointer-events-none"
        />

        {/* Text content wrapper */}
        <div className="flex flex-col items-center justify-center will-change-transform relative z-50">
          <h1
            ref={titleRef}
            className="text-jd-yellow font-black leading-[0.85] tracking-tight text-[4rem] sm:text-[5rem] md:text-[8rem] lg:text-[10rem] select-none will-change-transform"
            style={{ transformOrigin: "center center" }}
          >
            ZTrak Plus
          </h1>
          <p
            ref={subtitleRef}
            className="text-jd-white text-base sm:text-lg md:text-2xl font-light mt-6 tracking-wide max-w-md mx-auto leading-relaxed text-center"
          >
            Tu nueva podadora autónoma
          </p>
        </div>
      </section>
    </div>
  );
}
