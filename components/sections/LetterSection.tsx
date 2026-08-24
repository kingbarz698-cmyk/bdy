'use client';
import { motion } from 'motion/react';

export function LetterSection({ letterText }: { letterText: string }) {
  return (
    <section 
      className="relative px-6 py-24 mx-auto overflow-hidden min-h-[120vh]"
      style={{
        background: 'radial-gradient(circle at center, #FFE047 0%, #FFC700 100%)',
      }}
    >
      <div className="sticky top-[10%] w-full max-w-[340px] md:max-w-md mx-auto z-10 flex justify-center pb-[20vh]">
        {/* Base Layer (Static Striped Mat Board - No Animation) */}
        <motion.div 
          initial={{ scale: 0.92, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="w-full relative rounded-[16px] shadow-2xl p-4 md:p-6 overflow-hidden"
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
            )`
          }}
        >
          {/* Top Layer (Letter Sheet) with Vector Torn Paper Mask on Left & Right Only */}
          <motion.div 
            initial={{ rotate: -2, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            className="w-full relative"
            style={{ filter: 'drop-shadow(0px 8px 12px rgba(0,0,0,0.15))' }}
          >
             <div 
               className="bg-[#FFF6E5] p-6 md:p-10 min-h-[300px]"
               style={{
                 clipPath: 'polygon(0% 0%, 100% 0%, 98.5% 2%, 100% 4%, 99% 6%, 100% 8%, 98.5% 10%, 100% 12%, 99% 14%, 100% 16%, 98.5% 18%, 100% 20%, 99% 22%, 100% 24%, 98.5% 26%, 100% 28%, 99% 30%, 100% 32%, 98.5% 34%, 100% 36%, 99% 38%, 100% 40%, 98.5% 42%, 100% 44%, 99% 46%, 100% 48%, 98.5% 50%, 100% 52%, 99% 54%, 100% 56%, 98.5% 58%, 100% 60%, 99% 62%, 100% 64%, 98.5% 66%, 100% 68%, 99% 70%, 100% 72%, 98.5% 74%, 100% 76%, 99% 78%, 100% 80%, 98.5% 82%, 100% 84%, 99% 86%, 100% 88%, 98.5% 90%, 100% 92%, 99% 94%, 100% 96%, 98.5% 98%, 100% 100%, 0% 100%, 1.5% 98%, 0% 96%, 1% 94%, 0% 92%, 1.5% 90%, 0% 88%, 1% 86%, 0% 84%, 1.5% 82%, 0% 80%, 1% 78%, 0% 76%, 1.5% 74%, 0% 72%, 1% 70%, 0% 68%, 1.5% 66%, 0% 64%, 1% 62%, 0% 60%, 1.5% 58%, 0% 56%, 1% 54%, 0% 52%, 1.5% 50%, 0% 48%, 1% 46%, 0% 44%, 1.5% 42%, 0% 40%, 1% 38%, 0% 36%, 1.5% 34%, 0% 32%, 1% 30%, 0% 28%, 1.5% 26%, 0% 24%, 1% 22%, 0% 20%, 1.5% 18%, 0% 16%, 1% 14%, 0% 12%, 1.5% 10%, 0% 8%, 1% 6%, 0% 4%, 1.5% 2%, 0% 0%)'
               }}
             >
               <div className="relative z-10 flex flex-col gap-6 w-full h-full">
                 <p className="font-manrope text-[13px] md:text-[14px] leading-[1.6] text-[#0F172A] whitespace-pre-wrap">
                   {letterText || "We combine a summer camp a\nmanico, odento secamo, got ith\nmamito som tion guarnar\naepedndooen is nogundentoa ef\nenso nomsuan I he serh omsmon\nand we colos comon hao nem\n1 ho anshoan ahe namingal norion\nnad hardher the comocarte bru.\nniunato fua a prrono regnhe a\nsnoring on the sno of con\n\nTher is you is oman and sia gir\nbogen"}
                 </p>
                 
                 <p className="font-instrument italic text-[18px] text-[#0F172A] mt-auto pt-4">
                   Paper
                 </p>
               </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
