import { motion } from "motion/react";

export function FinalePage({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center px-6 py-8 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: -6 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 140, damping: 12 }}
        className="mb-6 grid h-[74px] w-[74px] place-items-center rounded-[10px] border-[3px] text-lg font-black tracking-[0.1em]"
        style={{
          borderStyle: "double",
          borderColor: "var(--seal-red)",
          color: "var(--seal-red)",
          background: "rgba(157,47,34,0.06)",
        }}
      >
        CHUNG
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-[clamp(1.9rem,4.6vw,3rem)] font-black"
        style={{ color: "var(--ink)" }}
      >
        Chiếu chỉ khép lại
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mx-auto mt-4 max-w-[640px] leading-[1.85]"
        style={{ color: "var(--ink-soft)" }}
      >
        Khi Bảo Đại thoái vị tại Huế năm 1945, chế độ quân chủ Việt Nam kết thúc. Nhưng dòng chảy
        lịch sử không dừng ở một cột mốc — nó vẫn tiếp tục trong di tích, địa danh và cách người
        Việt kể về nguồn cội của mình.
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        whileHover={{ y: -3, background: "rgba(157,47,34,0.12)" }}
        onClick={onRestart}
        className="mt-10 inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold"
        style={{
          borderColor: "var(--seal-red)",
          color: "var(--seal-red)",
          background: "rgba(157,47,34,0.04)",
        }}
      >
        <span className="text-lg">↺</span> Cuộn lại từ đầu
      </motion.button>
    </div>
  );
}
