import { useCallback, useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import PrimaryButton from '../components/PrimaryButton'
import ScreenCard from '../components/ScreenCard'
import { sendSurveyResults } from '../services/emailService'

export default function FinalApprovalScreen({ stats, surveyResults }) {
  const [submitState, setSubmitState] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const submitResults = useCallback(async () => {
    try {
      setSubmitState('submitting')
      setErrorMessage('')
      await sendSurveyResults(surveyResults)
      setSubmitState('success')
    } catch (error) {
      setSubmitState('error')
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to submit right now. Please retry in a moment.',
      )
    }
  }, [surveyResults])

  useEffect(() => {
    const timer = setTimeout(() => {
      submitResults()
    }, 0)

    return () => clearTimeout(timer)
  }, [submitResults])

  useEffect(() => {
    // Small bursts keep the confetti playful without overwhelming mobile devices.
    if (submitState !== 'success') {
      return undefined
    }

    const burst = () =>
      confetti({
        particleCount: 110,
        spread: 80,
        startVelocity: 35,
        origin: { y: 0.7 },
        colors: ['#f97316', '#ef4444', '#facc15', '#fb7185'],
      })

    burst()
    const timeout = setTimeout(burst, 450)

    return () => clearTimeout(timeout)
  }, [submitState])

  return (
    <ScreenCard
      title="APPLICATION APPROVED ❤️"
      subtitle="Final compatibility report is complete."
    >
      {submitState === 'submitting' ? (
        <div className="rounded-2xl border border-[#f0d2bf] bg-[#fff8f3] px-4 py-4 text-center text-sm font-semibold text-[#7a2f15]">
          Submitting results...
        </div>
      ) : null}

      {submitState === 'success' ? (
        <div className="rounded-2xl border border-[#e9d2bf] bg-[#fff4e9] px-4 py-4 text-center text-sm font-bold text-[#8a421f]">
          Results successfully submitted.
        </div>
      ) : null}

      {submitState === 'error' ? (
        <div className="space-y-3 rounded-2xl border border-[#f1c5c5] bg-[#fff2f2] px-4 py-4 text-center">
          <p className="text-sm font-bold text-[#9b2c2c]">
            We could not submit your results this time.
          </p>
          <p className="text-xs text-[#9b2c2c]">{errorMessage}</p>
          <PrimaryButton onClick={submitResults}>Retry Submission</PrimaryButton>
        </div>
      ) : null}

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

      <p className="rounded-2xl bg-[#fff2df] p-4 text-center text-base font-semibold text-[#89421e]">
        Looking forward to Sunday 😊
      </p>
    </ScreenCard>
  )
}
