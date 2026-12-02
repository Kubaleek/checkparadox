"use client";

import { createContext, Fragment, useContext, useEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

type RevealTag = "div" | "section" | "article" | "li" | "header" | "footer" | "nav" | "aside";
type RevealProps = HTMLAttributes<HTMLElement> & Readonly<{
  as?: RevealTag;
  children: ReactNode;
  immediate?: boolean;
  staggerMs?: number;
}>;

const RevealGroupContext = createContext(0);

function useReveal(ref: RefObject<HTMLElement | null>, immediate: boolean) {
  useEffect(() => {
    const element = ref.current;
    if (!element || immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!("IntersectionObserver" in window)) {
      element.dataset.revealState = "visible";
      return;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      element.dataset.revealState = "visible";
      return;
    }

    element.dataset.revealState = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      element.dataset.revealState = "visible";
      observer.disconnect();
    }, { threshold: 0.14, rootMargin: "0px 0px -4% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate, ref]);
}

export function Reveal({ as = "div", className, children, immediate = false, style, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, immediate);
  const Element = as;
  return (
    <Element
      {...props}
      ref={ref as never}
      className={cn("scroll-reveal", immediate && "scroll-reveal--immediate", className)}
      style={style}
      data-scroll-reveal="true"
    >
      {children}
    </Element>
  );
}

export function RevealGroup({ children, staggerMs = 75 }: Readonly<{
  children: ReactNode;
  staggerMs?: number;
}>) {
  return (
    <RevealGroupContext.Provider value={staggerMs}>
      <Fragment>{children}</Fragment>
    </RevealGroupContext.Provider>
  );
}

export function RevealItem({ as = "div", index = 0, immediate = false, staggerMs: itemStaggerMs, className, style, ...props }: RevealProps & Readonly<{ index?: number }>) {
  const groupStaggerMs = useContext(RevealGroupContext);
  const staggerMs = itemStaggerMs ?? groupStaggerMs;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, immediate);
  const Element = as;
  return (
    <Element
      {...props}
      ref={ref as never}
      className={cn("scroll-reveal", immediate && "scroll-reveal--immediate", className)}
      style={{ ...style, "--reveal-delay": `${index * staggerMs}ms` } as CSSProperties}
      data-scroll-reveal="true"
    >
      {props.children}
    </Element>
  );
}
