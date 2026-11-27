"use client";

import { useEffect, useRef } from "react";

import CharStream from "@/components/CharStream";
import ParticleBurst from "@/components/ParticleBurst";
import Panel from "@/components/ui/Panel";

/**
 * Wrapped multi-line target used by SENTENCES and ESSAY.
 * When `follow` is set the panel scrolls to keep the caret in view.
 */
export default function PassageDisplay({
  text,
  typed,
  heat,
  hasError,
  showCaret,
  pulse,
  particles,
  reducedMotion,
  follow = false,
  maxHeight,
}) {
  const caretRef = useRef(null);

  useEffect(() => {
    if (!follow) return;
    caretRef.current?.scrollIntoView({ block: "nearest" });
  }, [follow, typed]);

  return (
    <div className="relative flex w-full justify-center">
      <Panel
        className="w-full max-w-3xl px-6 py-6 sm:px-10 sm:py-8"
        style={{ borderColor: hasError ? "rgba(244,63,94,0.4)" : `${heat.color}33` }}
      >
        <div
          className={follow ? "overflow-y-auto" : ""}
          style={maxHeight ? { maxHeight } : undefined}
        >
          <CharStream
            key={pulse}
            target={text}
            typed={typed}
            heat={heat}
            showCaret={showCaret}
            caretRef={caretRef}
            glow={false}
            dim
            reducedMotion={reducedMotion}
            className="font-word select-none text-xl leading-[2] tracking-wide sm:text-2xl"
            style={{ animation: reducedMotion || follow ? "none" : "wordIn 0.18s ease-out" }}
          />
        </div>
      </Panel>

      <ParticleBurst particles={particles} />
    </div>
  );
}
