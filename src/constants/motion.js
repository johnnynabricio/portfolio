// Toutes les valeurs GSAP centralisées ici
// ❌ Plus jamais : ease: "power4.out" écrit à la main partout

export const EASE = {
  out:      "power4.out",
  in:       "power4.in",
  inOut:    "power4.inOut",
  elastic:  "elastic.out(1, 0.3)",
  bounce:   "bounce.out",
}

export const DURATION = {
  fast:   0.3,
  normal: 0.6,
  slow:   1.2,
  xslow:  1.8,
}

export const STAGGER = {
  fast:   0.05,
  normal: 0.1,
  slow:   0.2,
}