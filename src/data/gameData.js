// ---- EDIT THIS FILE to swap in your real names, photos and answers ----
// Images live in /public/images/... and are referenced WITHOUT "public".
// If an image file is missing, the app shows the text instead (handy for testing).

export const players = [
  'Alex',
  'Bri',
  'Cam',
  'Dani',
  'Eli',
  'Finn',
  'Gia',
  'Hugo',
  'Ivy',
] // the 9 people who are playing

// ACT 1: 4 Squares. Clue 1 = hardest (4 pts) ... Clue 4 = easiest (1 pt)
// subject = player the round is about (they sit out). Use null for a decoy.
export const act1 = [
  {
    answer: 'Alex',
    subject: 'Alex',
    clues: [
      'images/act1/r1-1.jpg',
      'images/act1/r1-2.jpg',
      'images/act1/r1-3.jpg',
      'images/act1/r1-4.jpg',
    ],
  },
  {
    answer: 'Bri',
    subject: 'Bri',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Cam',
    subject: 'Cam',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Mutual friend Sam (decoy)',
    subject: null,
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Dani',
    subject: 'Dani',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Alex (again!)',
    subject: 'Alex',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Gia',
    subject: 'Gia',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Hugo',
    subject: 'Hugo',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
  {
    answer: 'Ivy',
    subject: 'Ivy',
    clues: ['Clue 1 (hard)', 'Clue 2', 'Clue 3', 'Clue 4 (easy)'],
  },
]

// ACT 2: Group photo. Guess the event / era. Flat points per correct guess.
export const act2Points = 3
export const act2 = [
  { image: 'images/act2/p1.jpg', answer: 'Beach trip, summer 2019' },
  { image: 'images/act2/p2.jpg', answer: "Ben's 21st birthday, 2021" },
  { image: 'images/act2/p3.jpg', answer: 'Placeholder event' },
]

// ACT 3: Groupchat. Guess who wrote it. Flat points per correct author.
export const act3Points = 1
export const act3 = [
  {
    image: 'images/act3/m1.jpg',
    revealImage: 'images/act3/m1-full.jpg',
    answer: 'Finn',
    subject: 'Finn',
  },
  {
    image: 'images/act3/m2.jpg',
    revealImage: null,
    answer: 'Sam (not here tonight)',
    subject: null,
  },
  {
    image: 'images/act3/m3.jpg',
    revealImage: null,
    answer: 'Placeholder author',
    subject: null,
  },
]
