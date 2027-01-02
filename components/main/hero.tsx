"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

import { HeroContent } from "@/components/sub/hero-content";
import { useHeroTheme } from "@/lib/hero-theme-context";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export const Hero = () => {
  const { mode } = useHeroTheme();
  const isDay = mode === "day";
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  // Neither the sitewide CSS prefers-reduced-motion rule nor the
  // framer-motion MotionConfig reaches a plain <video autoPlay loop> tag —
  // this looping sun/blackhole background kept animating at full speed for
  // visitors who have that OS setting on, same gap already closed for the
  // starfield and framer-motion elsewhere on the site.
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reducedMotion, mode]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Background moves slower than the page scroll (classic parallax depth layer).
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  // Foreground content drifts a little and fades as it leaves the viewport.
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  // bgY/contentY are plain scroll-linked transforms, not framer-motion
  // animate/transition props, so MotionConfig's reducedMotion="user"
  // (motion-provider.tsx) never reaches them — same gap already closed
  // above for this section's own background video. Pin both to their
  // resting position for reduced-motion visitors instead of letting the
  // page continuously translate them as they scroll.

  return (
    <div
      ref={sectionRef}
      id="hero"
      className="relative flex flex-col h-full w-full overflow-hidden"
    >
      <motion.div style={{ y: reducedMotion ? "0%" : bgY }} className="absolute inset-0 h-full w-full">
        {isDay ? (
          <video
            key="sun"
            ref={bgVideoRef}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="-scale-x-100 absolute top-[-40px] sm:top-[-60px] lg:top-[-80px] left-0 w-full h-full object-cover -z-20"
          >
            <source src="/videos/sun.webm" type="video/webm" />
          </video>
        ) : (
          <video
            key="blackhole"
            ref={bgVideoRef}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="rotate-180 absolute top-[-180px] sm:top-[-260px] lg:top-[-340px] left-0 w-full h-full object-cover -z-20"
          >
            <source src="/videos/blackhole.webm" type="video/webm" />
          </video>
        )}

        {/* Subtle scrim so body text keeps enough contrast over the brightest part of the visual */}
        <div
          className={`absolute inset-0 -z-10 bg-gradient-to-b ${
            isDay
              ? "from-[#1a0f00]/10 via-[#1a0f00]/40 to-[#030014]"
              : "from-[#030014]/10 via-[#030014]/50 to-[#030014]"
          }`}
        />

        {/* Extra left-side darkening in day mode so the bright sun disc never fights with the hero copy */}
        {isDay && (
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0c0400]/95 via-[#0c0400]/55 to-transparent" />
        )}
      </motion.div>

      <motion.div style={{ y: reducedMotion ? "0%" : contentY, opacity: contentOpacity }}>
        <HeroContent />
      </motion.div>
    </div>
  );
};
