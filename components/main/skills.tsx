"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  BACKEND_SKILL,
  FRONTEND_SKILL,
  FULLSTACK_SKILL,
  OTHER_SKILL,
} from "@/constants";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Each group renders in its own row, in display order. SKILL_DATA (the
// original, pre-grouping list in constants/index.ts) is deliberately left
// out here: 11 of its 13 entries duplicate ones already shown below —
// HTML, CSS, JavaScript, Tailwind CSS, React, Redux, React Query,
// TypeScript and Next.js 14 from FRONTEND_SKILL, plus Node.js and MongoDB
// from BACKEND_SKILL — so this section used to render the same icon twice,
// once per row. Its two genuinely unique entries (WordPress, Stripe) now
// live in BACKEND_SKILL instead.
const SKILL_GROUPS = [FRONTEND_SKILL, BACKEND_SKILL, FULLSTACK_SKILL, OTHER_SKILL];

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  // Neither the sitewide CSS prefers-reduced-motion rule nor the
  // framer-motion MotionConfig reaches a plain <video autoPlay loop> tag —
  // this looping background kept animating at full speed for visitors who
  // have that OS setting on, same gap already closed for the starfield and
  // framer-motion elsewhere on the site.
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Background layer drifts slower than the foreground skill icons.
  const bgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-16 sm:py-20 px-4 sm:scale-95 lg:scale-90"
    >
      <div data-companion-dock="skills">
        <SkillText />
      </div>

      {SKILL_GROUPS.map((group, groupIndex) => (
        <div
          key={groupIndex}
          className="flex flex-row justify-center flex-wrap mt-4 gap-4 sm:gap-5 items-center max-w-4xl"
        >
          {group.map((skill, i) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              icon={skill.icon}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      ))}

      <div className="w-full h-full absolute">
        <motion.div
          style={{ y: bgY }}
          className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover"
        >
          <video
            ref={bgVideoRef}
            className="w-full h-auto"
            preload="none"
            playsInline
            loop
            muted
            autoPlay
            aria-hidden="true"
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </motion.div>
      </div>
    </section>
  );
};
