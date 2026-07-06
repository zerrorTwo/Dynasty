import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { eras } from "@/data/eras";
import { IntroPage } from "./IntroPage";
import { FinalePage } from "./FinalePage";
import { EraPage } from "./EraPage";
import { ScrollRod } from "./ScrollRod";
import { PaperTexture, GrainOverlay } from "./PaperTexture";
import { EraBadge, NavArrow, ProgressDots } from "./ScrollChrome";

type PageKind = "intro" | "era" | "finale";
type Page = { kind: PageKind; eraIndex?: number };

const pages: Page[] = [
  { kind: "intro" },
  ...eras.map((_, i) => ({ kind: "era" as const, eraIndex: i })),
  { kind: "finale" },
];

export function ScrollOfHistory() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const reduce = useReducedMotion();

  const go = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(pages.length - 1, target));
      if (clamped === index) return;
      setDir(clamped > index ? 1 : -1);
      setIndex(clamped);
    },
    [index],
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const accum = useRef(0);
  const lastWheel = useRef(0);
  useEffect(() => {
    const THRESHOLD = 60;
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheel.current > 180) accum.current = 0;
      lastWheel.current = now;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      accum.current += delta;
      while (accum.current >= THRESHOLD) {
        accum.current -= THRESHOLD;
        next();
      }
      while (accum.current <= -THRESHOLD) {
        accum.current += THRESHOLD;
        prev();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [next, prev]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(pages.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go]);

  const current = pages[index];
  const currentEra = current.kind === "era" ? eras[current.eraIndex!] : undefined;
  const badgeLabel =
    current.kind === "intro"
      ? "Mở đầu"
      : current.kind === "finale"
        ? "Kết thúc"
        : currentEra!.name;

  const flipVariants = reduce
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (d: number) => ({
          y: d > 0 ? "100%" : "-100%",
          rotateX: d > 0 ? -8 : 8,
          opacity: 0,
          transformOrigin: d > 0 ? "top center" : "bottom center",
        }),
        center: {
          y: 0,
          rotateX: 0,
          opacity: 1,
          transformOrigin: "center center",
        },
        exit: (d: number) => ({
          y: d > 0 ? "-100%" : "100%",
          rotateX: d > 0 ? 8 : -8,
          opacity: 0,
          transformOrigin: d > 0 ? "bottom center" : "top center",
        }),
      };

  return (
    <div
      className="relative h-[100svh] w-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 20% 0%, rgba(201,143,74,.13), transparent 40rem), radial-gradient(circle at 85% 20%, rgba(157,47,34,.16), transparent 34rem), linear-gradient(180deg, var(--bg-scroll-1), var(--bg-scroll-2) 40%, #170c08 100%)",
      }}
    >
      <GrainOverlay />
      <EraBadge label={badgeLabel} visible={index > 0} />

      <div
        className="relative z-[2] flex h-full w-full items-center justify-center px-4"
        style={{ perspective: 2200 }}
      >
        <div className="relative flex h-full max-h-[900px] w-full max-w-[1100px] flex-col justify-center py-8">
          <div className="relative z-20 w-full">
            <ScrollRod position="top" />
          </div>

          <div
            className="relative mt-[-13px] flex-1"
            style={{ transformStyle: "preserve-3d" }}
          >
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.div
                key={index}
                custom={dir}
                variants={flipVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduce ? 0.2 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag={reduce ? false : "y"}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.y < -60) next();
                  else if (info.offset.y > 60) prev();
                }}
                className="relative h-full w-full overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(0,0,0,0.08)]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,0,0,.16), transparent 4%, transparent 96%, rgba(0,0,0,.16)), linear-gradient(180deg, var(--paper), var(--paper-2))",
                  backfaceVisibility: "hidden",
                }}
              >
                <PaperTexture />
                <div className="relative z-[1] h-full w-full overflow-y-auto">
                  {current.kind === "intro" && <IntroPage onOpen={next} />}
                  {current.kind === "era" && (
                    <EraPage
                      era={currentEra!}
                      pageNumber={current.eraIndex! + 1}
                      total={eras.length}
                    />
                  )}
                  {current.kind === "finale" && <FinalePage onRestart={() => go(0)} />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-20 mt-[-13px] w-full">
            <ScrollRod position="bottom" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-y-0 left-3 z-30 hidden items-center sm:flex">
        <NavArrow dir="left" onClick={prev} disabled={index === 0} />
      </div>
      <div className="pointer-events-none fixed inset-y-0 right-3 z-30 hidden items-center sm:flex">
        <NavArrow dir="right" onClick={next} disabled={index === pages.length - 1} />
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex flex-col items-center gap-2">
        <ProgressDots total={pages.length} index={index} onGo={go} />
        <p
          className="text-[0.65rem] uppercase tracking-[0.22em]"
          style={{ color: "rgba(236,220,180,0.55)" }}
        >
          {index + 1} / {pages.length}
        </p>
      </div>
    </div>
  );
}
