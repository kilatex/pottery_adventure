import OptionButton from '../components/OptionButton'
import ScreenCard from '../components/ScreenCard'

export default function ChoiceQuestionScreen({ title, question, options, onSelect }) {
  return (
    <ScreenCard title={title} subtitle={question}>
      {options.map((option) => (
        <OptionButton
          key={option.id}
          label={option.label}
          onClick={() => onSelect(option.id)}
        />
      ))}
    </ScreenCard>
  )
}
