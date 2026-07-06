import { motion } from "motion/react";

export function ScrollRod({ position }: { position: "top" | "bottom" }) {
  return (
    <motion.div
      initial={{ scaleX: 0.3, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex h-[26px] w-full items-center"
    >
      <Finial />
      <div
        className="mx-[-2px] h-full flex-1 rounded-full shadow-[0_10px_26px_rgba(0,0,0,0.55),inset_0_2px_3px_rgba(255,255,255,0.18),inset_0_-3px_5px_rgba(0,0,0,0.4)]"
        style={{
          background:
            "repeating-linear-gradient(180deg, rgba(0,0,0,.16) 0 2px, transparent 2px 5px), linear-gradient(180deg, var(--wood-3), var(--wood-1) 45%, var(--wood-2))",
        }}
      />
      <Finial />
      {position === "bottom" && <Tassel />}
    </motion.div>
  );
}

function Finial() {
  return (
    <div
      className="h-8 w-8 flex-none rounded-full shadow-[0_6px_14px_rgba(0,0,0,0.55),inset_0_0_0_2px_rgba(255,255,255,0.22)]"
      style={{
        background:
          "radial-gradient(circle at 32% 28%, var(--gold-2), var(--gold) 55%, #6d4c11 100%)",
      }}
    />
  );
}

function Tassel() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, type: "spring", stiffness: 120, damping: 12 }}
      className="absolute left-1/2 top-full -translate-x-1/2"
    >
      <div
        className="mx-auto h-12 w-[3px]"
        style={{ background: "linear-gradient(180deg, var(--seal-red), var(--seal-red-2))" }}
      />
      <motion.div
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top center" }}
        className="mx-auto -mt-1 h-7 w-7 rounded-[50%_50%_46%_46%] shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
      >
        <div
          className="h-full w-full rounded-[50%_50%_46%_46%]"
          style={{
            background: "radial-gradient(circle at 35% 30%, #d4574a, var(--seal-red-2) 70%)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
