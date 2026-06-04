import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'

export default function WelcomeScreen({ onNext }) {
  return (
    <ScreenCard
      title="🎨 Pottery Date Portal™"
      subtitle="This is now a playful compatibility game. No boring forms allowed."
      footer={<PrimaryButton onClick={onNext}>Start Game Mode</PrimaryButton>}
    >
      <p className="rounded-2xl bg-[#fff0e6] p-4 text-center text-sm leading-relaxed text-[#78412a]">
        Swipe, tap, predict chaos, and unlock the final approval.
      </p>
    </ScreenCard>
  )
}
