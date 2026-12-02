"use client";

import { useEffect } from "react";

export function ScrollEntry() {
  useEffect(() => {
    if (window.location.hash) return;

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    root.style.scrollBehavior = previousScrollBehavior;
  }, []);

  return null;
}
