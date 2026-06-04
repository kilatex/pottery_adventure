import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'

export default function BuildSundayScreen({ activities, selected, onToggle, summary, onGenerate, onNext }) {
  const hasSelections = selected.length > 0

  return (
    <ScreenCard title="Build Your Perfect Sunday" subtitle="Pick multiple activities and let the portal improvise a plan.">
      <div className="grid grid-cols-2 gap-2">
        {activities.map((item) => {
          const isSelected = selected.includes(item.id)

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggle(item.id)}
              className={`rounded-2xl border px-3 py-3 text-left transition active:scale-[0.98] ${
                isSelected
                  ? 'border-[#ca6137] bg-[#ffeede] text-[#7b351b]'
                  : 'border-[#efcfbc] bg-[#fff8f3] text-[#7b4a35]'
              }`}
            >
              <p className="text-2xl">{item.emoji}</p>
              <p className="mt-1 text-sm font-bold">{item.label}</p>
            </button>
          )
        })}
      </div>

      {!summary ? (
        <PrimaryButton disabled={!hasSelections} onClick={onGenerate}>
          Generate Sunday Plan
        </PrimaryButton>
      ) : null}

      {summary ? (
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#efcfbc] bg-[#fff8f3] px-4 py-4 text-sm font-semibold leading-relaxed text-[#763018]">
            {summary}
          </div>
          <PrimaryButton onClick={onNext}>Continue</PrimaryButton>
        </div>
      ) : null}
    </ScreenCard>
  )
}
