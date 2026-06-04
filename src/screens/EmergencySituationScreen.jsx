import OptionButton from '../components/OptionButton'
import ScreenCard from '../components/ScreenCard'

export default function EmergencySituationScreen({ options, onSelect }) {
  return (
    <ScreenCard
      title="Emergency Pottery Situation"
      subtitle="Santiago proudly presents this masterpiece. What do you do?"
    >
      <div className="rounded-2xl border border-[#eac7b2] bg-[#fff5ee] p-4 text-center">
        <p className="text-6xl">🫠</p>
        <p className="mt-2 text-sm font-semibold text-[#824229]">Terrible pottery creation detected.</p>
      </div>

      {options.map((item) => (
        <OptionButton
          key={item.id}
          label={`${item.emoji} ${item.label}`}
          onClick={() => onSelect(item.id)}
        />
      ))}
    </ScreenCard>
  )
}
