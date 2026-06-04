import { useEffect } from 'react'
import ScreenCard from '../components/ScreenCard'

export default function RedFlagScannerGameScreen({ cards, index, onChoose, onDone }) {
  const isDone = index >= cards.length

  useEffect(() => {
    if (!isDone) {
      return undefined
    }

    const timer = setTimeout(onDone, 1100)
    return () => clearTimeout(timer)
  }, [isDone, onDone])

  if (isDone) {
    return (
      <ScreenCard title="Red Flag Scanner" subtitle="Analysis complete.">
        <div className="space-y-2 rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] p-4 text-center text-[#7a2f15]">
          <p className="text-lg font-bold">No red flags detected.</p>
          <p className="text-sm font-semibold">Results appear suspiciously positive.</p>
        </div>
      </ScreenCard>
    )
  }

  const current = cards[index]

  return (
    <ScreenCard title="Red Flag Scanner" subtitle="Card by card analysis in progress.">
      <div className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] p-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a6562d]">
          Card {index + 1}/{cards.length}
        </p>
        <p className="mt-3 text-xl font-bold leading-snug text-[#7a2f15]">{current.text}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="rounded-2xl bg-[#f86565] px-4 py-4 text-base font-bold text-white shadow-[0_10px_20px_rgba(234,87,87,0.28)] active:scale-[0.98]"
          onClick={() => onChoose(current.id, 'red')}
        >
          🚩 Red Flag
        </button>
        <button
          type="button"
          className="rounded-2xl bg-[#29b56a] px-4 py-4 text-base font-bold text-white shadow-[0_10px_20px_rgba(41,181,106,0.3)] active:scale-[0.98]"
          onClick={() => onChoose(current.id, 'green')}
        >
          ✅ Green Flag
        </button>
      </div>
    </ScreenCard>
  )
}
