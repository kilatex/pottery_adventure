import OptionButton from '../components/OptionButton'
import ScreenCard from '../components/ScreenCard'

export default function QuestionCardScreen({ question, answers, onAnswer }) {
  return (
    <ScreenCard title="Question Card" subtitle={question}>
      {answers.map((answer) => (
        <OptionButton key={answer} label={answer} onClick={() => onAnswer(answer)} />
      ))}
    </ScreenCard>
  )
}
