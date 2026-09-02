'use client';
import { motion, AnimatePresence } from 'motion/react';

const TORN_PAPER_CLIP =
  'polygon(0% 0%, 100% 0%, 98.5% 2%, 100% 4%, 99% 6%, 100% 8%, 98.5% 10%, 100% 12%, 99% 14%, 100% 16%, 98.5% 18%, 100% 20%, 99% 22%, 100% 24%, 98.5% 26%, 100% 28%, 99% 30%, 100% 32%, 98.5% 34%, 100% 36%, 99% 38%, 100% 40%, 98.5% 42%, 100% 44%, 99% 46%, 100% 48%, 98.5% 50%, 100% 52%, 99% 54%, 100% 56%, 98.5% 58%, 100% 60%, 99% 62%, 100% 64%, 98.5% 66%, 100% 68%, 99% 70%, 100% 72%, 98.5% 74%, 100% 76%, 99% 78%, 100% 80%, 98.5% 82%, 100% 84%, 99% 86%, 100% 88%, 98.5% 90%, 100% 92%, 99% 94%, 100% 96%, 98.5% 98%, 100% 100%, 0% 100%, 1.5% 98%, 0% 96%, 1% 94%, 0% 92%, 1.5% 90%, 0% 88%, 1% 86%, 0% 84%, 1.5% 82%, 0% 80%, 1% 78%, 0% 76%, 1.5% 74%, 0% 72%, 1% 70%, 0% 68%, 1.5% 66%, 0% 64%, 1% 62%, 0% 60%, 1.5% 58%, 0% 56%, 1% 54%, 0% 52%, 1.5% 50%, 0% 48%, 1% 46%, 0% 44%, 1.5% 42%, 0% 40%, 1% 38%, 0% 36%, 1.5% 34%, 0% 32%, 1% 30%, 0% 28%, 1.5% 26%, 0% 24%, 1% 22%, 0% 20%, 1.5% 18%, 0% 16%, 1% 14%, 0% 12%, 1.5% 10%, 0% 8%, 1% 6%, 0% 4%, 1.5% 2%, 0% 0%)';

const FALLBACK_LETTER =
  'We combine a summer camp a\nmanico, odento secamo, got ith\nmamito som tion guarnar\naepedndooen is nogundentoa ef\nenso nomsuan I he serh omsmon\nand we colos comon hao nem';

export function LetterModal({
  isOpen,
  onClose,
  letterText,
  letterClosing,
}: {
  isOpen: boolean;
  onClose: () => void;
  letterText: string;
  letterClosing?: string;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-5 py-10 bg-midnight/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Letter"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] md:max-w-md max-h-[85vh] overflow-y-auto rounded-[16px] shadow-2xl p-4 md:p-6"
            style={{
              background: `repeating-linear-gradient(
                -45deg,
                #2563EB,
                #2563EB 20px,
                #FF4D30 20px,
                #FF4D30 40px,
                #10B981 40px,
                #10B981 60px,
                #FFE600 60px,
                #FFE600 80px,
                #8B5CF6 80px,
                #8B5CF6 100px
              )`,
            }}
          >
            <button
              onClick={onClose}
              aria-label="Close letter"
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-paper border border-midnight/30 flex items-center justify-center text-midnight text-sm font-bold shadow-md"
            >
              ✕
            </button>

            <div
              className="bg-[#FFF6E5] p-6 md:p-8 min-h-[280px]"
              style={{ clipPath: TORN_PAPER_CLIP }}
            >
              <div className="relative z-10 flex flex-col gap-6 w-full h-full">
                <p className="font-manrope text-[13px] md:text-[14px] leading-[1.6] text-[#0F172A] whitespace-pre-wrap">
                  {letterText || FALLBACK_LETTER}
                </p>
                <p className="font-instrument italic text-[18px] text-[#0F172A] mt-auto pt-4">
                  {letterClosing || 'Love, always'}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
