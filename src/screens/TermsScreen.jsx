import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'

export default function TermsScreen({ terms, accepted, onToggle, onContinue }) {
  return (
    <ScreenCard
      title="Terms & Conditions"
      subtitle="Please review these legally-not-binding pottery declarations."
      footer={
        <PrimaryButton disabled={!accepted} onClick={onContinue}>
          Accept and Continue
        </PrimaryButton>
      }
    >
      <ul className="space-y-3">
        {terms.map((term) => (
          <li
            key={term}
            className="rounded-2xl border border-[#efcfbc] bg-[#fff8f3] px-4 py-3 text-sm leading-relaxed text-[#6f3922]"
          >
            ☑ {term}
          </li>
        ))}
      </ul>

      <label className="mt-1 flex items-center gap-3 rounded-xl bg-[#ffeede] px-4 py-3 text-sm font-semibold text-[#84472f]">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(event) => onToggle(event.target.checked)}
          className="h-5 w-5 accent-[#c8582e]"
        />
        I accept these glorious pottery terms.
      </label>
    </ScreenCard>
  )
}
