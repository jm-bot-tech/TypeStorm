/** Milestone/streak-break banner, the hidden capture input, and the footer
 *  hint — identical across every mode. */
export default function RunLayer({ banner, heat, inputRef, onKeyDown, reducedMotion, hint }) {
  return (
    <>
      {banner && (
        <div className="pointer-events-none absolute -top-2 left-0 right-0 z-30 flex justify-center">
          <span
            key={banner.id}
            className="font-display px-6 py-2 text-2xl font-black sm:text-4xl"
            style={{
              color: banner.kind === "break" ? "#F43F5E" : heat.color,
              textShadow:
                banner.kind === "break"
                  ? "0 0 30px rgba(244,63,94,0.8)"
                  : `0 0 30px ${heat.glow}`,
              animation: reducedMotion
                ? "none"
                : banner.kind === "break"
                  ? "comboShatter 0.9s ease-in forwards"
                  : "bannerIn 0.4s ease-out",
            }}
          >
            {banner.text}
          </span>
        </div>
      )}

      <input
        ref={inputRef}
        onKeyDown={onKeyDown}
        autoFocus
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className="absolute h-px w-px opacity-0"
        aria-label="Typing input"
      />

      <p className="font-terminal text-[10px] tracking-[0.25em] text-slate-700">{hint}</p>
    </>
  );
}
