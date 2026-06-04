import ImageChoice from '../components/ImageChoice'
import MiniGameTitle from '../components/MiniGameTitle'
import ScreenCard from '../components/ScreenCard'

export default function PotteryPredictionScreen({ options, onSelect }) {
  return (
    <ScreenCard title="Pottery Outcome Prediction" subtitle="Forecast the masterpiece with confidence.">
      <MiniGameTitle title="What will Santiago build?" />
      <div className="grid grid-cols-2 gap-3">
        {options.map((item) => (
          <ImageChoice
            key={item.id}
            emoji={item.emoji}
            title={item.title}
            caption={item.caption}
            onClick={() => onSelect(item.id)}
          />
        ))}
      </div>
    </ScreenCard>
  )
}
