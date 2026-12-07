"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LOGO = "/uploads/cms/brand/20261204011604-7pmr80fChAXe.webp";

export default function LoadingScreen() {
  const pathname = usePathname() || "/";
  const isJa = pathname === "/ja" || pathname.startsWith("/ja/");
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let minTimer: ReturnType<typeof setTimeout> | undefined;
    // eslint-disable-next-line prefer-const
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const hide = () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (minTimer) clearTimeout(minTimer);
      document.body.style.overflow = prevOverflow;
      setFading(true);
      setTimeout(() => {
        setVisible(false);
        (window as unknown as { __lpkLoaded?: boolean }).__lpkLoaded = true;
        window.dispatchEvent(new Event("lpk:loaded"));
      }, 420);
    };

    const startHide = () => {
      minTimer = setTimeout(hide, 320);
    };

    if (document.readyState === "complete") {
      startHide();
    } else {
      window.addEventListener("load", startHide, { once: true });
    }

    fallbackTimer = setTimeout(() => {
      hide();
    }, 6000);

    return () => {
      window.removeEventListener("load", startHide);
      if (minTimer) clearTimeout(minTimer);
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-[420ms] ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-live="polite"
              aria-label={isJa ? "ページを読み込み中" : "Memuat halaman"}
    >
      <img
        src={LOGO}
        alt="LPK Yotsu Bagumi Medan"
        className="h-20 w-20 rounded-full border border-[#2A8A24]/30 bg-white object-cover animate-pulse"
        draggable={false}
      />
      <div className="mt-6 flex items-center gap-2" aria-hidden="true">
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#2A8A24] animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#2A8A24] animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#2A8A24] animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
      <p className="mt-5 text-sm font-medium tracking-wide text-[#5B665D]">
        {isJa ? "LPK Yotsu Bagumi Medan を読み込み中…" : "Memuat LPK Yotsu Bagumi Medan…"}
      </p>
    </div>
  );
}
