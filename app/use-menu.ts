"use client";

import { useEffect } from "react";

// While the phone menu is open: lock the page behind it and let Escape close it.
export function useMenu(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const before = body.style.overflow;
    body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = before;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
}
