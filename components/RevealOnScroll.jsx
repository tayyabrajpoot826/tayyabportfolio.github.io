"use client";

import { useEffect } from "react";

/**
 * Plays the entrance animation of every element that has a data-reveal attribute
 * the first time it scrolls into view. The animations are in styles/base.css.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.revealed = "";
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
