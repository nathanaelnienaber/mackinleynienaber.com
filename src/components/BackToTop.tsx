"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted transition-colors hover:text-foreground"
    >
      Back to Top
    </button>
  );
}
