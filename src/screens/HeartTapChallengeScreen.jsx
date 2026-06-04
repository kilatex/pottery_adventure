import { Heart } from 'lucide-react'
import ScreenCard from '../components/ScreenCard'

export default function HeartTapChallengeScreen({ taps, target, onTap }) {
  return (
    <ScreenCard title="Heart Tap Challenge" subtitle="Tap the heart 20 times. Confidence points are real enough.">
      <button
        type="button"
        onClick={onTap}
        className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-[#f7657c] text-white shadow-[0_14px_30px_rgba(247,101,124,0.4)] transition active:scale-95"
        aria-label="Tap heart"
      >
        <Heart size={72} fill="currentColor" />
      </button>

      <p className="text-center text-lg font-bold text-[#82253d]">❤️ +1 Confidence</p>
      <p className="text-center text-sm font-semibold text-[#9a445a]">
        {Math.min(taps, target)} / {target} taps
      </p>
    </ScreenCard>
  )
}
