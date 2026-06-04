import { motion } from 'framer-motion'
import ScreenCard from '../components/ScreenCard'

export default function DeveloperNotesScreen() {
  return (
    <ScreenCard title="Developer Notes" subtitle="Internal note leaked from mission control:">
      <p className="rounded-2xl bg-[#fff5ec] p-5 text-center text-lg font-semibold leading-relaxed text-[#7e3a1f]">
        The pottery sounds fun.
        <br />
        <br />
        But honestly,
        <br />
        <br />
        the part I&apos;m looking forward to most is spending time with you.
      </p>

      <motion.div
        className="text-center text-4xl"
        animate={{ scale: [1, 1.16, 1], y: [0, -3, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ❤️
      </motion.div>
    </ScreenCard>
  )
}
