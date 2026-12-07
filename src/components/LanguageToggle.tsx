"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";

export default function LanguageToggle() {
  const pathname = usePathname() || "/";
  const isJa = pathname === "/ja" || pathname.startsWith("/ja/");

  useEffect(() => {
    document.documentElement.lang = isJa ? "ja" : "id";
  }, [isJa]);

  const ready = useSyncExternalStore(
    (callback) => {
      window.addEventListener("lpk:loaded", callback);
      return () => window.removeEventListener("lpk:loaded", callback);
    },
    () => (window as unknown as { __lpkLoaded?: boolean }).__lpkLoaded === true,
    () => false
  );

  const toggleHref = isJa
    ? pathname.replace(/^\/ja/, "") || "/"
    : `/ja${pathname === "/" ? "" : pathname}`;

  if (!ready) return null;

  return (
    <a
      href={toggleHref}
      className="fixed right-4 top-20 z-[10000] inline-flex items-center gap-1.5 border border-[#DAD9D0] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#141E16] shadow-sm backdrop-blur-xs transition-colors hover:border-[#2A8A24] hover:text-[#1B5C20] xl:top-4"
      aria-label={isJa ? "Switch to Indonesian" : "日本語に切り替え"}
    >
      <span className={`inline-flex items-center gap-1 ${isJa ? "opacity-50" : ""}`}>
        <svg width="20" height="14" viewBox="0 0 3 2" aria-hidden="true" className="rounded-[2px] shadow-sm">
          <rect width="3" height="1" y="0" fill="#E30A17" />
          <rect width="3" height="1" y="1" fill="#FFFFFF" />
        </svg>
        <span className="text-[10px] font-bold leading-none">ID</span>
      </span>
      <span className="text-[#DAD9D0]">/</span>
      <span className={`inline-flex items-center gap-1 ${isJa ? "" : "opacity-50"}`}>
        <svg width="20" height="14" viewBox="0 0 30 20" aria-hidden="true" className="rounded-[2px] shadow-sm">
          <rect width="30" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="6" fill="#BC002D" />
        </svg>
        <span className="text-[10px] font-bold leading-none">JP</span>
      </span>
    </a>
  );
}
