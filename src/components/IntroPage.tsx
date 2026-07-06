import { motion } from "motion/react";

export function IntroPage({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center px-6 py-8 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: -6 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 140, damping: 12 }}
        className="mb-8 grid h-24 w-24 place-items-center rounded-[10px] border-[3px] text-2xl font-black tracking-[0.1em]"
        style={{
          borderStyle: "double",
          borderColor: "var(--seal-red)",
          color: "var(--seal-red)",
          background: "rgba(157,47,34,0.06)",
          boxShadow: "0 0 0 1px rgba(157,47,34,0.25), 0 18px 40px rgba(0,0,0,0.15)",
        }}
      >
        SẮC
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-4 text-[0.78rem] font-bold uppercase tracking-[0.28em]"
        style={{ color: "var(--seal-red)" }}
      >
        — chiếu chỉ dòng sử việt —
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-[clamp(2.6rem,8vw,5.2rem)] font-black leading-[1.05]"
        style={{ color: "var(--ink)" }}
      >
        Cuộn Chiếu Chỉ
        <span
          className="mt-2 block text-[0.55em] italic"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--ink-soft)" }}
        >
          gần 3000 năm dựng nước và giữ nước
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mx-auto mt-6 max-w-[600px] text-[clamp(0.95rem,1.3vw,1.08rem)] leading-[1.85]"
        style={{ color: "var(--ink-soft)" }}
      >
        Mỗi lần lật là một đoạn chiếu chỉ được mở ra, kể lại một thời đại của lịch sử Việt Nam — từ
        huyền sử Hồng Bàng đến ngày kinh đô Huế khép lại nền quân chủ năm 1945.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        whileHover={{ y: -3, background: "rgba(157,47,34,0.12)" }}
        onClick={onOpen}
        className="mt-10 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold"
        style={{
          borderColor: "var(--seal-red)",
          color: "var(--seal-red)",
          background: "rgba(157,47,34,0.04)",
        }}
      >
        Mở chiếu chỉ <span className="text-lg">→</span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.4 }}
        className="mt-8 text-[0.7rem] uppercase tracking-[0.2em]"
        style={{ color: "var(--ink-soft)" }}
      >
        Cuộn · phím ↑ ↓ · vuốt dọc
      </motion.p>
    </div>
  );
}
