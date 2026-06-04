import OptionButton from '../components/OptionButton'
import ScreenCard from '../components/ScreenCard'

export default function RapidFireScreen({ question, index, total, onAnswer }) {
  return (
    <ScreenCard
      title={`Rapid Fire ${index + 1}/${total}`}
      subtitle="One tap. No overthinking. Trust your vibe."
    >
      <p className="rounded-2xl bg-[#fff4eb] p-4 text-center text-lg font-bold text-[#89442a]">{question.question}</p>
      {question.answers.map((answer) => (
        <OptionButton key={answer} label={answer} onClick={() => onAnswer(answer)} />
      ))}
    </ScreenCard>
  )
}
