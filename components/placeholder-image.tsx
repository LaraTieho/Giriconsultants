import { ImageOff } from "lucide-react";

// No project photography/maps supplied yet (see /docs/site-content.md
// "Content gaps to flag to the client"). An honestly-labelled placeholder is
// preferable to stock imagery for a technical consultancy.
// Solid charcoal rather than the brand gradient: white text needs
// guaranteed contrast, and the gradient's lighter stop (#90C13E) fails WCAG
// AA against white at any text size — see the Prompt 12 accessibility pass.
export function PlaceholderImage({ className }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-brand-charcoal text-white ${className ?? ""}`}
      role="img"
      aria-label="Project imagery pending"
    >
      <ImageOff className="h-8 w-8" aria-hidden="true" />
      <span className="font-display text-xs font-bold uppercase tracking-wide">
        Project imagery pending
      </span>
    </div>
  );
}
