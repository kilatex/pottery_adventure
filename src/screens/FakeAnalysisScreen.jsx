import { useEffect, useState } from 'react'
import ScreenCard from '../components/ScreenCard'

export default function FakeAnalysisScreen({ onComplete }) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((current) => current + 1)
    }, 300)

    const doneTimer = setTimeout(onComplete, 2200)

    return () => {
      clearInterval(timer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  const dots = '.'.repeat((frame % 3) + 1)

  return (
    <ScreenCard title="Running Final Analysis" subtitle="Please wait while highly questionable algorithms process everything.">
      <div className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] px-4 py-4 text-center text-sm font-semibold text-[#7a2f15]">
        Analyzing results{dots}
      </div>
    </ScreenCard>
  )
}
