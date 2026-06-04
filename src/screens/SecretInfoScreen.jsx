import PrimaryButton from '../components/PrimaryButton'
import ImageChoice from '../components/ImageChoice'
import MiniGameTitle from '../components/MiniGameTitle'
import ScreenCard from '../components/ScreenCard'

export default function SecretInfoScreen({ categories, selected, onSelect, onComplete }) {
  const isComplete = categories.every((category) => selected[category.id])

  return (
    <ScreenCard title="Secret Information Collection" subtitle="Purely casual data. Definitely not strategic.">
      <MiniGameTitle title="Quick visual preferences" subtitle="Tap one option in each section." />

      <div className="space-y-4">
        {categories.map((category) => (
          <section key={category.id} className="space-y-2">
            <p className="text-sm font-bold text-[#7b4027]">{category.title}</p>
            <div className="grid grid-cols-2 gap-2">
              {category.options.map((option) => (
                <ImageChoice
                  key={option.id}
                  emoji={option.emoji}
                  title={option.label}
                  selected={selected[category.id] === option.id}
                  onClick={() => onSelect(category.id, option.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-2">
        <PrimaryButton disabled={!isComplete} onClick={onComplete}>
          Continue Mission
        </PrimaryButton>
      </div>
    </ScreenCard>
  )
}
