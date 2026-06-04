import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'

export default function SwipeInterestScreen({ choices, onSelect }) {
  return (
    <ScreenCard title="Sunday Pottery Date" subtitle="Tinder mode enabled. Swipe judgment with zero pressure.">
      <div className="rounded-3xl border border-[#f1d0bc] bg-[#fff8f2] p-5 text-center shadow-[0_12px_26px_rgba(201,121,81,0.18)]">
        <p className="text-6xl">🎨</p>
        <p className="mt-3 text-2xl font-bold text-[#7a2f15]">Sunday Pottery Date</p>
        <p className="mt-1 text-sm text-[#8a6048]">One chance. Clay everywhere. Questionable masterpieces.</p>
      </div>

      <div className="space-y-3">
        {choices.map((choice) => (
          <PrimaryButton key={choice.id} onClick={() => onSelect(choice.id)}>
            {choice.label}
          </PrimaryButton>
        ))}
      </div>
    </ScreenCard>
  )
}
