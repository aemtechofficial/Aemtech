// Shared mutable state read inside the render loop (no React re-renders needed).
export const store = {
  mouse: { x: 0, y: 0 },
  scrollStage: 0, // fractional stage index driven by DOM sections
  scrollVel: 0,
  activeProject: 0,
  isMobile: typeof window !== "undefined" ? window.innerWidth < 900 : false,
};

export const STAGE_DEPTH = 34; // world units between stages along -Z
