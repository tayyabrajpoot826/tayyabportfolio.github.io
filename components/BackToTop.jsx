"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

export default function BackToTop() {
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={isVisible ? "back-to-top is-visible" : "back-to-top"}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Icon name="chevronsUp" />
    </button>
  );
}
