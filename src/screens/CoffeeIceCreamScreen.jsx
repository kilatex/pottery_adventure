import ImageChoice from '../components/ImageChoice'
import MiniGameTitle from '../components/MiniGameTitle'
import ScreenCard from '../components/ScreenCard'

export default function CoffeeIceCreamScreen({ options, onSelect }) {
  return (
    <ScreenCard title="Coffee vs Ice Cream" subtitle="Choose wisely. The portal is judging with love.">
      <MiniGameTitle title="Pick your Sunday fuel" />
      <div className="grid grid-cols-1 gap-3">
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
