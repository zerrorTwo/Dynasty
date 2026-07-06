import { motion } from "motion/react";
import type { Era } from "@/data/eras";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
});

export function EraPage({ era, pageNumber, total }: { era: Era; pageNumber: number; total: number }) {
  return (
    <div
      className="relative grid h-full w-full grid-cols-1 gap-6 px-[clamp(1.1rem,4vw,3rem)] py-[clamp(1rem,3vw,2rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8"
      style={{ color: "var(--ink)" }}
    >
      {/* Image column */}
      <motion.figure
        initial={{ opacity: 0, scale: 1.04, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative m-0 flex flex-col overflow-hidden"
      >
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            border: "1px solid rgba(42,29,16,0.2)",
            boxShadow:
              "0 18px 40px rgba(0,0,0,0.28), inset 0 0 0 6px var(--paper), inset 0 0 0 7px rgba(42,29,16,0.18)",
          }}
        >
          <motion.img
            src={era.image}
            alt={era.imageCaption}
            loading="lazy"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="h-full w-full object-cover"
            style={{ filter: "sepia(0.28) saturate(0.9) contrast(0.98)" }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, transparent 55%, rgba(58,32,10,0.35) 100%), linear-gradient(180deg, rgba(255,240,200,0.08), rgba(80,40,10,0.18))",
            }}
          />
          <div
            className="absolute right-3 top-3 grid h-14 w-14 place-items-center text-2xl font-black shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
            style={{
              borderStyle: "double",
              borderWidth: 2,
              borderColor: "var(--seal-red)",
              color: "var(--seal-red)",
              background: "rgba(247,232,195,0.92)",
              transform: `rotate(${pageNumber % 2 === 0 ? -6 : 5}deg)`,
            }}
          >
            {era.seal}
          </div>
        </div>
        <figcaption
          className="mt-2 text-center text-[0.72rem] italic"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--ink-soft)" }}
        >
          {era.imageCaption}
        </figcaption>
      </motion.figure>

      {/* Text column */}
      <div className="flex min-w-0 flex-col">
        <motion.div {...rise(0.15)} className="mb-3">
          <p
            className="text-[0.72rem] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--seal-red)" }}
          >
            Kỷ {era.index} · triều đại {pageNumber}/{total}
          </p>
          <h2
            className="mt-1 text-[clamp(1.6rem,3.4vw,2.4rem)] font-extrabold leading-[1.1]"
            style={{ color: "var(--ink)" }}
          >
            {era.name}
          </h2>
          <p
            className="mt-1 text-[0.95rem] italic"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--ink-soft)" }}
          >
            {era.period}
          </p>
        </motion.div>

        <motion.div
          {...rise(0.25)}
          className="mb-4 text-justify text-[clamp(0.9rem,1.2vw,1.02rem)] leading-[1.8]"
          style={{ color: "var(--ink-soft)" }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 140, damping: 12 }}
            className="float-left mr-3 mt-1 leading-[0.82]"
            style={{
              fontFamily: "'Noto Serif', serif",
              fontWeight: 900,
              fontSize: "clamp(2.8rem,5vw,4rem)",
              color: "var(--seal-red)",
            }}
          >
            {era.drop}
          </motion.span>
          {era.summary.slice(1)}
        </motion.div>

        <motion.div
          {...rise(0.35)}
          className="grid grid-cols-1 border-y sm:grid-cols-3"
          style={{ borderColor: "rgba(42,29,16,0.16)" }}
        >
          {[
            { label: "Kinh đô", value: era.capital },
            { label: "Nhân vật", value: era.figure },
            { label: "Dấu mốc", value: era.milestone },
          ].map((f, i) => (
            <div
              key={f.label}
              className="border-t p-3 sm:border-l sm:border-t-0 sm:first:border-l-0"
              style={{
                borderColor: "rgba(42,29,16,0.16)",
                borderTopWidth: i === 0 ? 0 : undefined,
              }}
            >
              <small
                className="mb-1 block text-[0.65rem] font-bold uppercase tracking-[0.14em]"
                style={{ color: "var(--seal-red)" }}
              >
                {f.label}
              </small>
              <strong className="block text-[0.9rem] leading-[1.3]" style={{ color: "var(--ink)" }}>
                {f.value}
              </strong>
            </div>
          ))}
        </motion.div>

        {era.quote && (
          <motion.blockquote
            {...rise(0.45)}
            className="mt-4 border-l-[3px] pl-4"
            style={{ borderColor: "var(--seal-red)", color: "var(--ink-soft)" }}
          >
            <p
              className="text-[clamp(0.95rem,1.4vw,1.1rem)] italic leading-[1.6]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              « {era.quote} »
            </p>
            {era.quoteAuthor && (
              <cite
                className="mt-1 block text-[0.72rem] not-italic"
                style={{ color: "var(--seal-red)" }}
              >
                — {era.quoteAuthor}
              </cite>
            )}
          </motion.blockquote>
        )}
      </div>
    </div>
  );
}
