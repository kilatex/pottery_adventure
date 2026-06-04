import { useEffect, useState } from 'react'
import ScreenCard from '../components/ScreenCard'

export default function ProcessingScreen({ stats, onComplete }) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((current) => current + 1)
    }, 350)

    const doneTimer = setTimeout(() => {
      onComplete()
    }, 2600)

    return () => {
      clearInterval(timer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  const dots = '.'.repeat((frame % 3) + 1)

  return (
    <ScreenCard
      title="Application Processing"
      subtitle="Crunching elite romantic pottery metrics..."
    >
      <div className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] px-4 py-4 text-center text-sm font-semibold text-[#7a2f15]">
        Processing application{dots}
      </div>

      <div className="space-y-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] px-4 py-3"
          >
            <p className="text-sm text-[#7f4e37]">{stat.label}</p>
            <p className="text-base font-bold text-[#7a2f15]">{stat.value}</p>
          </div>
        ))}
      </div>
    </ScreenCard>
  )
}
