"use client";

import { useEffect } from "react";

interface MobileSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

// Bottom sheet for phones and tablets: same rounded-top light panel as the
// login page. Hidden from lg up, where pages show the side panel instead.
export default function MobileSheet({
  open,
  onClose,
  title,
  children,
}: MobileSheetProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    // If the window grows to desktop width, close so the page isn't left scroll-locked
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) onClose();
    };

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#17181C]/60"
      />
      <div className="relative max-h-[88vh] overflow-y-auto rounded-t-[22px] bg-[#F3F3F1] px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#CFCFCA]" />
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#55575E] uppercase">
            {title}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="h-8 cursor-pointer rounded px-2 text-[13px] font-semibold text-[#2B4BB9] hover:text-[#1E3690]"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
