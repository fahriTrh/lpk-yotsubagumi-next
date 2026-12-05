"use client";

import { useEffect } from "react";

const executed = new Set<string>();

export default function ScriptRunner({ code }: { code: string }) {
  useEffect(() => {
    if (executed.has(code)) return;
    executed.add(code);
    try {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.text = code;
      document.body.appendChild(script);
    } catch (e) {
      console.error("ScriptRunner error", e);
    }
  }, [code]);
  return null;
}