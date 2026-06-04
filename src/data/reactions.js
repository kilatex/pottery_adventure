export const reactions = {
  excitedVery: [
    "Yo se que estás muy emocionada preciosa :).",
  ],
  excitedReally: [
    'Y si no estuvieses really excited I would be concerned.',
  ],
  excitedExtreme: [
    "I bet you can't wait :)"
  ],
  yourFutureArtist: [
    'I know tienes el potencial de artista',
  ],
  yourSolidMug: [
    'Solid como mucho, you are probably very bad at making mugs.',
  ],
  yourTryingBest: [
    'Great answer. Therapy-level self awareness.',
  ],
  yourDisaster: [
    'Complete disaster is still better than no effort.',
  ],
  bobbaYesA: [
    'Excellent decision.',
    'Correct hydration strategy.',
    'This answer unlocked bonus happiness.',
  ],
  bobbaYesB: [
    'Correct answer.',
    'Impeccable judgment detected.',
    'Exactly. No notes.',
  ],
  santiagoMasterpiece: [
    'Finally. Someone believes in him.',
  ],
  santiagoCup: [
    'Minimalist and wise. Approved.',
  ],
  santiagoConcerning: [
    'No me tienes fe moi :(.',
  ],
  santiagoAuthorities: [
    'Rude, very rude moi, ves como me lanzas rocas.',
  ],
  foodRamen: [
    'Asian selected. Cozy genius behavior.',
  ],
  foodTacos: [
    'Mexican selected. Peak decision making.',
  ],
  foodBurgers: [
    'Tu sabes this is my favorite option :).',
  ],
  foodPizza: [
    'Pizza selected. Universally correct.',
  ],
  foodHealthy: [
    'Deja de ser aburrida, we are gonna eat something else :).',
  ],
  flowerChoice: [
    'Noted for completely unrelated reasons 👀',
    'Si a las flores, no a las patadas :)'
  ],
  redFlagRed: [
    'Red flag selected. Drama department alerted.',
    'Concern noted. Clipboard updated.',
    'Fair warning registered.',
  ],
  redFlagGreen: [
    'Green flag selected. Optimism accepted.',
    'Approved by vibes committee.',
    'Healthy choice detected.',
  ],
  rocksAlert: [
    "Dont lie, you know you love Santiago's flowers.",
  ],
}

const redFlagQuestionReactions = {
  makingAppsForFirstDates: {
    red: [
      'Red flag for apps on first dates? No te vuelvo a hacer nada mas nunca.',
    ],
    green: [
      'Green flag selected. Productivity and romance combined. Risky but iconic.',
      'Approved. Custom app effort appreciated by the board.',
    ],
  },
  bringingArepas: {
    red: [
      'Red flag on arepas? I know estaban dry but wow, that bad?.',
      ],
    green: [
      'Las proximas wont be that dry I promise :).',
    ],
  },
  gettingUpsetAndNotSayingAnything: {
    red: [
      'Correct, thats a red flag. Communication patch required.',
      'Red selected. Emotional debugging needed.',
    ],
    green: [
      'Interesting choice. Confidence level: mysterious.',
    ],
  },
  notSavingSpinachDip: {
    red: [
      'Absolutely red flag. Sharing dip is non-negotiable.',
    ],
    green: [
      'It is not a green flag ni a bate, and you know it!, save some for me next time.',
    ],
  },
}

export function getRandomReaction(key) {
  const pool = reactions[key] ?? ['Noted. The portal remains impressed.']
  const index = Math.floor(Math.random() * pool.length)
  return pool[index]
}

export function getRedFlagReaction(questionId, decision) {
  const pool = redFlagQuestionReactions[questionId]?.[decision]

  if (!pool || pool.length === 0) {
    return getRandomReaction(decision === 'red' ? 'redFlagRed' : 'redFlagGreen')
  }

  const index = Math.floor(Math.random() * pool.length)
  return pool[index]
}
