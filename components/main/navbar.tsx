"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/main/theme-toggle";
import { LINKS, NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Keyboard users expect Escape to dismiss an open disclosure menu like
  // this one — only listen while it's actually open.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        // The menu's links live inside an AnimatePresence block and
        // unmount on close — if focus was on one of them (as it would be
        // for a keyboard user who'd tabbed into the open menu), the
        // browser drops focus to <body> once its element disappears,
        // silently bouncing the user back to the top of the page. Send
        // focus back to the button that opened the menu, per the standard
        // disclosure-menu pattern (WAI-ARIA APG: Esc moves focus to the
        // button).
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // The mobile menu panel renders fixed over the page (it lives inside this
  // navbar's own `fixed top-0` wrapper), but without this the page behind it
  // was still scrollable — so a swipe/scroll while the menu was open moved
  // the hidden content underneath without the menu itself appearing to move,
  // which read as broken. Lock body scroll for as long as the menu is open
  // and restore whatever overflow value was there before.
  useEffect(() => {
    if (!isOpen) return;
    const { style } = document.body;
    const previousOverflow = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <nav aria-label="Primary" className="w-full h-[84px] fixed top-0 shadow-lg shadow-[var(--accent-shadow)] bg-[var(--navbar-bg)] backdrop-blur-md z-50 px-4 sm:px-6 lg:px-10">
      <div className="w-full h-full flex flex-row items-center justify-between max-w-7xl m-auto">
        <Link
          href="/"
          aria-label="Haroun Bayoudh — home"
          className="h-auto w-auto flex flex-row items-center shrink-0"
          onClick={() => setIsOpen(false)}
        >
          {/* Decorative: the link's accessible name comes from aria-label
              above, so screen readers aren't also read "Logo" (and, on
              desktop, a second redundant "Haroun Bayoudh" from the text
              below, which is hidden from the accessibility tree on mobile
              since it's hidden from view there too). */}
          <Image
            src="/logo.png"
            alt=""
            width={64}
            height={64}
            draggable={false}
            // logo.png is a 206x256 portrait mark, not a square — forcing it
            // into this square box with no object-fit let the browser's
            // default ("fill") stretch it non-uniformly, visibly squashing
            // the monogram wider and shorter than the real artwork. Same
            // object-contain fix already used for the project cards'
            // non-square thumbnails.
            className="cursor-pointer hover:animate-slowspin object-contain w-[40px] h-[40px] sm:w-[52px] sm:h-[52px] lg:w-[64px] lg:h-[64px]"
          />
          <div
            className="font-bold ml-[10px] hidden md:block text-gray-300"
            aria-hidden="true"
          >
            Haroun Bayoudh
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex flex-row items-center justify-between flex-1 max-w-[560px] h-full mx-6">
          <div className="flex items-center justify-between w-full h-auto border-[var(--accent-pill-border)] bg-[var(--accent-pill-bg)] px-[20px] py-[10px] rounded-full text-gray-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[var(--accent-solid)] transition whitespace-nowrap"
              >
                {link.title}
              </Link>
            ))}

            {/* source code */}
            <Link
              href={LINKS.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer hover:text-[var(--accent-solid)] transition whitespace-nowrap"
            >
              Source Code
              {/* Visible text alone doesn't tell a screen reader user this
                  link opens a new tab — same gap already closed for the
                  security-news headlines. */}
              <span className="sr-only"> (opens in new tab)</span>
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex flex-row items-center gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
              // These are icon-only links: aria-label fully defines the
              // accessible name, so a sr-only child span (the fix used
              // elsewhere on the site) would be ignored here — the
              // "opens in new tab" notice has to live in the label itself.
              aria-label={`${name} (opens in new tab)`}
              className="cursor-pointer"
            >
              <Icon className="h-6 w-6 text-white" />
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            // Pairs this disclosure button with the panel it opens, per the
            // standard WAI-ARIA disclosure pattern — aria-expanded alone
            // tells assistive tech *that* something toggled, aria-controls
            // tells it *which* element did, so it can be announced/navigated
            // to directly instead of only inferred from DOM order.
            aria-controls="mobile-nav-menu"
            className="inline-flex items-center justify-center rounded-full p-2 text-gray-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-solid)]"
          >
            {isOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-[84px] left-0 w-full bg-[#030014] border-t border-[var(--accent-border-solid)] shadow-lg shadow-[var(--accent-shadow)] px-6 py-6"
          >
            <div className="flex flex-col gap-5 text-gray-200 text-base">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.title}
                  href={link.link}
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer hover:text-[var(--accent-solid)] transition"
                >
                  {link.title}
                </Link>
              ))}
              <Link
                href={LINKS.sourceCode}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer hover:text-[var(--accent-solid)] transition"
              >
                Source Code
                <span className="sr-only"> (opens in new tab)</span>
              </Link>
            </div>

            <div className="flex flex-row gap-6 mt-6">
              {SOCIALS.map(({ link, name, icon: Icon }) => (
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  key={name}
                  aria-label={`${name} (opens in new tab)`}
                  className="cursor-pointer"
                >
                  <Icon className="h-6 w-6 text-white" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
