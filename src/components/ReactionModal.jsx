import { AnimatePresence, motion } from 'framer-motion'
import PrimaryButton from './PrimaryButton'

export default function ReactionModal({ isOpen, title, message, onConfirm }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="w-full max-w-sm rounded-3xl border border-white/70 bg-white p-5 shadow-[0_20px_40px_rgba(84,46,20,0.25)]"
            initial={{ scale: 0.88, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ab5a2d]">{title}</p>
            <p className="mt-3 text-lg font-bold leading-snug text-[#6f2d13]">{message}</p>
            <div className="mt-5">
              <PrimaryButton onClick={onConfirm}>Continue</PrimaryButton>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
