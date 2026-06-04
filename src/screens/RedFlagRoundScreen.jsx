import OptionButton from '../components/OptionButton'
import ScreenCard from '../components/ScreenCard'

export default function RedFlagRoundScreen({ questions, index, onSelect, onDone }) {
  if (index >= questions.length) {
    return (
      <ScreenCard title="Green Flag or Red Flag Round" subtitle="Analysis complete.">
        <div className="space-y-2 rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] p-4 text-center text-[#7a2f15]">
          <p className="text-lg font-bold">No red flags detected.</p>
          <p className="text-sm font-semibold">Results appear suspiciously positive.</p>
        </div>
        <OptionButton label="Continue" onClick={onDone} />
      </ScreenCard>
    )
  }

  const current = questions[index]

  return (
    <ScreenCard title="Green Flag or Red Flag Round" subtitle={current.text}>
      <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#a6562d]">
        Question {index + 1}/{questions.length}
      </p>
      <OptionButton label="🚩 Red Flag" onClick={() => onSelect(current.id, 'red')} />
      <OptionButton label="✅ Green Flag" onClick={() => onSelect(current.id, 'green')} />
    </ScreenCard>
  )
}
