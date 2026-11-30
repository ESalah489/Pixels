import { ensureGsapRegistered } from "@/lib/gsap-registry";

/** Shared GSAP timing so every accordion in the studio opens and closes identically. */
export const ACCORDION_DURATION = 0.5;
export const ACCORDION_EASE = "power3.inOut";

export interface AccordionMotionTargets {
  readonly panel: HTMLElement | null;
  readonly inner: HTMLElement | null;
  readonly icon: HTMLElement | null;
}

/** Sets the correct icon rotation on first paint without animating. */
export function syncAccordionIcon(icon: HTMLElement | null, isOpen: boolean): void {
  if (!icon) return;
  ensureGsapRegistered().set(icon, { rotate: isOpen ? 45 : 0 });
}

/**
 * Smoothly expands/collapses one accordion item.
 * The panel height must NOT be controlled by React `style` after mount — GSAP owns it —
 * otherwise React would snap the height before the tween starts (the old "jump").
 */
export function animateAccordionItem(
  { panel, inner, icon }: AccordionMotionTargets,
  isOpen: boolean,
  reducedMotion: boolean,
): void {
  if (!panel) return;

  const gsap = ensureGsapRegistered();
  const duration = reducedMotion ? 0 : ACCORDION_DURATION;

  const targets = [panel, inner, icon].filter(
    (node): node is HTMLElement => node !== null,
  );
  gsap.killTweensOf(targets);

  if (isOpen) {
    gsap.fromTo(
      panel,
      { height: panel.offsetHeight },
      { height: "auto", duration, ease: ACCORDION_EASE },
    );
    if (inner) {
      gsap.fromTo(
        inner,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? 0 : duration * 0.8,
          delay: reducedMotion ? 0 : 0.1,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }
  } else {
    gsap.to(panel, { height: 0, duration, ease: ACCORDION_EASE });
    if (inner) {
      gsap.to(inner, {
        opacity: 0,
        y: -6,
        duration: reducedMotion ? 0 : duration * 0.45,
        ease: "power2.in",
      });
    }
  }

  if (icon) {
    gsap.to(icon, {
      rotate: isOpen ? 45 : 0,
      duration,
      ease: ACCORDION_EASE,
    });
  }
}
