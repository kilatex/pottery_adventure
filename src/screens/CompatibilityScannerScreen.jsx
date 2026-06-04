import { useEffect, useMemo, useState } from 'react'
import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'

const STEP_DURATION_MS = 900

export default function CompatibilityScannerScreen({ checks, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [phase, setPhase] = useState('scanning')

  const redFlagIndex = useMemo(
    () => checks.findIndex((item) => item.toLowerCase().includes('red flags')),
    [checks],
  )

  const currentLabel = useMemo(() => {
    if (checks.length === 0) {
      return 'Running compatibility scan...'
    }

    return checks[Math.min(currentIndex, checks.length - 1)]
  }, [checks, currentIndex])

  useEffect(() => {
    if (checks.length === 0) {
      onComplete()
      return undefined
    }

    if (phase !== 'scanning') {
      return undefined
    }

    if (currentIndex >= checks.length) {
      onComplete()
      return undefined
    }

    const isRedFlagStep = currentIndex === redFlagIndex
    const timer = setTimeout(() => {
      if (isRedFlagStep) {
        setPhase('alert')
        return
      }

      setCurrentIndex((index) => index + 1)
    }, STEP_DURATION_MS)

    return () => clearTimeout(timer)
  }, [checks, currentIndex, onComplete, phase, redFlagIndex])

  const handleAlertAccept = () => {
    setPhase('scanning')
    setCurrentIndex((index) => index + 1)
  }

  return (
    <ScreenCard
      title="Compatibility Check"
      subtitle="Quick system scan before the pottery mission begins."
    >
      <div className="relative min-h-[190px]">
        {phase === 'scanning' ? (
          <div className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] px-4 py-5 text-center">
            <p className="text-lg font-bold text-[#7a2f15]">{currentLabel}</p>
            <p className="mt-2 text-sm text-[#8c624b]">Running cute diagnostics...</p>
          </div>
        ) : null}

        {phase === 'alert' ? (
          <div className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-black/35 p-2 backdrop-blur-[2px]">
            <div className="w-full rounded-3xl border-2 border-red-300 bg-gradient-to-b from-red-50 to-white px-5 py-7 text-center shadow-[0_16px_42px_rgba(239,68,68,0.3)]">
              <p className="text-5xl">🚨</p>
              <p className="mt-2 text-2xl font-extrabold uppercase tracking-wide text-red-700">
                We found a red flag!
              </p>
              <p className="mt-3 text-base font-bold leading-relaxed text-red-700">
                Being that hot and sexy puede ser una red flag porque todos van a querer a ese bombonsito trululu!
              </p>
              <div className="mt-5">
                <PrimaryButton onClick={handleAlertAccept}>Aceptar</PrimaryButton>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </ScreenCard>
  )
}
