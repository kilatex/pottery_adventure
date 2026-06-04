import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/**
 * Sends Pottery Date Portal results using EmailJS.
 * @param {Object} surveyResults - Normalized survey result payload.
 * @returns {Promise<void>}
 */
export async function sendSurveyResults(surveyResults) {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error('Missing EmailJS environment variables.')
  }

  const emailBody = `🎨 POTTERY DATE PORTAL SUBMISSION\n\n---\nExcitement:\n${surveyResults.excitement}\n\nHer Pottery Performance:\n${surveyResults.userPotteryPerformance}\n\nBobba:\n${surveyResults.bobba}\n\nSantiago Performance:\n${surveyResults.santiagoPerformance}\n\nFood Choice:\n${surveyResults.foodChoice}\n\nFlower Choice:\n${surveyResults.flowerChoice}\n\n---\nGreen Flag / Red Flag Results\n\nMaking Apps For First Dates:\n${surveyResults.makingAppsForFirstDates}\n\nBringing Arepas:\n${surveyResults.bringingArepas}\n\nGetting Upset And Not Saying Anything:\n${surveyResults.gettingUpsetAndNotSayingAnything}\n\nNot Saving Spinach Dip:\n${surveyResults.notSavingSpinachDip}\n\n---\nSubmitted At:\n${surveyResults.submittedAt}`

  const templateParams = {
    to_email: surveyResults.toEmail,
    toEmail: surveyResults.toEmail,
    excitement: surveyResults.excitement,
    userPotteryPerformance: surveyResults.userPotteryPerformance,
    bobba: surveyResults.bobba,
    santiagoPerformance: surveyResults.santiagoPerformance,
    foodChoice: surveyResults.foodChoice,
    flowerChoice: surveyResults.flowerChoice,
    makingAppsForFirstDates: surveyResults.makingAppsForFirstDates,
    bringingArepas: surveyResults.bringingArepas,
    gettingUpsetAndNotSayingAnything: surveyResults.gettingUpsetAndNotSayingAnything,
    notSavingSpinachDip: surveyResults.notSavingSpinachDip,
    submittedAt: surveyResults.submittedAt,
    greenFlags: JSON.stringify({
      makingAppsForFirstDates: surveyResults.makingAppsForFirstDates,
      bringingArepas: surveyResults.bringingArepas,
      gettingUpsetAndNotSayingAnything: surveyResults.gettingUpsetAndNotSayingAnything,
      notSavingSpinachDip: surveyResults.notSavingSpinachDip,
    }),
    email_body: emailBody,
  }

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      { publicKey: EMAILJS_PUBLIC_KEY },
    )
  } catch (error) {
    const status = error?.status
    const details = error?.text || error?.message || 'Unknown EmailJS error.'

    if (status === 412) {
      throw new Error(
        `EmailJS configuration issue (412). Verify template recipient fields, required template variables, and allowed origins in EmailJS Security. Details: ${details}`,
        { cause: error },
      )
    }

    if (status === 403) {
      throw new Error(
        `EmailJS blocked the request (403). Check EmailJS Security settings (origin restrictions and browser/API access). Details: ${details}`,
        { cause: error },
      )
    }

    throw new Error(`Email submission failed${status ? ` (${status})` : ''}: ${details}`, {
      cause: error,
    })
  }
}
