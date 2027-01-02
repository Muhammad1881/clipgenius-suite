import { useEffect, useRef, type ReactNode } from "react";

/** Progressive enhancement: content stays visible without JavaScript. */
export function ScrollReveals({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>(".scroll-reveal");
    if (!elements || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-reveal-state", "visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -48px 0px" });

    const showAll = () => {
      observer.disconnect();
      elements.forEach((element) => element.setAttribute("data-reveal-state", "visible"));
    };
    if (preference.matches) showAll();
    else elements.forEach((element) => {
      // Never hide content that was already visible on first paint.
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.setAttribute("data-reveal-state", "visible");
      } else {
        element.setAttribute("data-reveal-state", "pending");
        observer.observe(element);
      }
    });
    const onPreferenceChange = () => { if (preference.matches) showAll(); };
    preference.addEventListener("change", onPreferenceChange);
    // Keyboard users should never have to focus invisible content.
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const card = event.target.closest(".scroll-reveal");
        card?.setAttribute("data-reveal-state", "visible");
        if (card) observer.unobserve(card);
      }
    };
    const node = root.current;
    node?.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
      node?.removeEventListener("focusin", onFocus);
    };
  }, []);

  return <div ref={root} className="contents">{children}</div>;
}