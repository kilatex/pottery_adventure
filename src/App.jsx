import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MobileLayout from './components/MobileLayout'
import ReactionModal from './components/ReactionModal'
import {
  compatibilityChecks,
  bobbaOptions,
  excitementOptions,
  finalResults,
  flowerSelectionOptions,
  flowersOrRocksOptions,
  foodAfterPotteryOptions,
  redFlagRoundQuestions,
  santiagoPotteryOptions,
  yourPotteryOptions,
} from './data/appData'
import { getRandomReaction, getRedFlagReaction } from './data/reactions'
import { triggerHaptic } from './utils/haptics'
import ChoiceQuestionScreen from './screens/ChoiceQuestionScreen'
import CompatibilityScannerScreen from './screens/CompatibilityScannerScreen'
import FakeAnalysisScreen from './screens/FakeAnalysisScreen'
import FinalApprovalScreen from './screens/FinalApprovalScreen'
import RedFlagScannerGameScreen from './screens/RedFlagScannerGameScreen'

const LAST_SCREEN_INDEX = 11
const SUBMISSION_EMAIL = 'santiagodmaldon@gmail.com'

function getOptionLabel(options, id, fallback = 'Not answered') {
  return options.find((option) => option.id === id)?.label ?? fallback
}

function buildSurveySubmission(answers) {
  return {
    excitement: getOptionLabel(excitementOptions, answers.excitement),
    userPotteryPerformance: getOptionLabel(yourPotteryOptions, answers.userPotteryPerformance),
    bobba: getOptionLabel(bobbaOptions, answers.bobba),
    santiagoPerformance: getOptionLabel(santiagoPotteryOptions, answers.santiagoPerformance),
    foodChoice: getOptionLabel(foodAfterPotteryOptions, answers.foodChoice),
    flowerChoice: getOptionLabel(flowerSelectionOptions, answers.flowerChoice),
    makingAppsForFirstDates: answers.greenFlags.makingAppsForFirstDates || 'Not answered',
    bringingArepas: answers.greenFlags.bringingArepas || 'Not answered',
    gettingUpsetAndNotSayingAnything:
      answers.greenFlags.gettingUpsetAndNotSayingAnything || 'Not answered',
    notSavingSpinachDip: answers.greenFlags.notSavingSpinachDip || 'Not answered',
    submittedAt: new Date().toLocaleString(),
    toEmail: SUBMISSION_EMAIL,
  }
}

function App() {
  const [screen, setScreen] = useState(1)
  const [redFlagIndex, setRedFlagIndex] = useState(0)
  const [answers, setAnswers] = useState({
    excitement: '',
    userPotteryPerformance: '',
    bobba: '',
    santiagoPerformance: '',
    foodChoice: '',
    flowersOrRocks: '',
    flowerChoice: '',
    greenFlags: {
      makingAppsForFirstDates: '',
      bringingArepas: '',
      gettingUpsetAndNotSayingAnything: '',
      notSavingSpinachDip: '',
    },
  })

  const [reactionModal, setReactionModal] = useState({
    isOpen: false,
    title: '',
    message: '',
  })

  const pendingActionRef = useRef(null)

  const goNext = useCallback(() => {
    setScreen((current) => Math.min(current + 1, LAST_SCREEN_INDEX))
  }, [])

  const showReaction = useCallback((reactionKey, title, onConfirm) => {
    triggerHaptic([8, 30, 8])
    pendingActionRef.current = onConfirm ?? null

    setReactionModal({
      isOpen: true,
      title,
      message: getRandomReaction(reactionKey),
    })
  }, [])

  const handleReactionConfirm = useCallback(() => {
    triggerHaptic(14)
    setReactionModal((current) => ({ ...current, isOpen: false }))

    const pending = pendingActionRef.current
    pendingActionRef.current = null

    if (pending) {
      pending()
    }
  }, [])

  const handleSimpleChoice = useCallback(
    (field, choiceId, reactionTitle) => {
      setAnswers((current) => ({ ...current, [field]: choiceId }))
      showReaction(choiceId, reactionTitle, goNext)
    },
    [goNext, showReaction],
  )

  const handleFlowersOrRocks = useCallback(
    (choiceId) => {
      if (choiceId === 'rocks') {
        showReaction('rocksAlert', 'Alert', undefined)
        return
      }

      setAnswers((current) => ({ ...current, flowersOrRocks: choiceId }))
      showReaction('flowerChoice', 'Excellent Choice', goNext)
    },
    [goNext, showReaction],
  )

  const handleFlowerSelection = useCallback(
    (choiceId) => {
      setAnswers((current) => ({ ...current, flowerChoice: choiceId }))
      showReaction('flowerChoice', 'Flower Selection', goNext)
    },
    [goNext, showReaction],
  )

  const handleRedFlagChoice = useCallback(
    (cardId, decision) => {
      const decisionLabel = decision === 'red' ? 'Red Flag' : 'Green Flag'

      setAnswers((current) => ({
        ...current,
        greenFlags: {
          ...current.greenFlags,
          [cardId]: decisionLabel,
        },
      }))

      triggerHaptic([8, 30, 8])
      pendingActionRef.current = () => {
        setRedFlagIndex((current) => current + 1)
      }

      setReactionModal({
        isOpen: true,
        title: 'Scanner Update',
        message: getRedFlagReaction(cardId, decision),
      })
    },
    [],
  )

  let screenContent

  if (screen === 1) {
    screenContent = (
      <CompatibilityScannerScreen checks={compatibilityChecks} onComplete={goNext} />
    )
  } else if (screen === 2) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="How excited are you for our pottery adventure?"
        options={excitementOptions}
        onSelect={(choiceId) => handleSimpleChoice('excitement', choiceId, 'Response')}
      />
    )
  } else if (screen === 3) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="How do you think YOUR pottery performance will be?"
        options={yourPotteryOptions}
        onSelect={(choiceId) =>
          handleSimpleChoice('userPotteryPerformance', choiceId, 'Prediction')
        }
      />
    )
  } else if (screen === 4) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="Quieres Bobbas?"
        options={bobbaOptions}
        onSelect={(choiceId) => handleSimpleChoice('bobba', choiceId, 'Decision')}
      />
    )
  } else if (screen === 5) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="How do you think Santiago's pottery performance will be?"
        options={santiagoPotteryOptions}
        onSelect={(choiceId) =>
          handleSimpleChoice('santiagoPerformance', choiceId, 'Santiago Analysis')
        }
      />
    )
  } else if (screen === 6) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="What sounds good after pottery?"
        options={foodAfterPotteryOptions}
        onSelect={(choiceId) => handleSimpleChoice('foodChoice', choiceId, 'Food System')}
      />
    )
  } else if (screen === 7) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="Would you rather Santiago throw flowers or rocks at you?"
        options={flowersOrRocksOptions}
        onSelect={handleFlowersOrRocks}
      />
    )
  } else if (screen === 8) {
    screenContent = (
      <ChoiceQuestionScreen
        title="Question"
        question="Choose your flowers."
        options={flowerSelectionOptions}
        onSelect={handleFlowerSelection}
      />
    )
  } else if (screen === 9) {
    screenContent = (
      <RedFlagScannerGameScreen
        cards={redFlagRoundQuestions}
        index={redFlagIndex}
        onChoose={handleRedFlagChoice}
        onDone={goNext}
      />
    )
  } else if (screen === 10) {
    screenContent = <FakeAnalysisScreen onComplete={goNext} />
  } else {
    screenContent = (
      <FinalApprovalScreen stats={finalResults} surveyResults={buildSurveySubmission(answers)} />
    )
  }

  return (
    <MobileLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        >
          {screenContent}
        </motion.div>
      </AnimatePresence>

      <ReactionModal
        isOpen={reactionModal.isOpen}
        title={reactionModal.title}
        message={reactionModal.message}
        onConfirm={handleReactionConfirm}
      />
    </MobileLayout>
  )
}

export default App
