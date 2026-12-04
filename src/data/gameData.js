// ---- EDIT THIS FILE to swap in your real names, photos and answers ----
// Images live in /public/images/... and are referenced WITHOUT "public".
// If an image file is missing, the app shows the text instead (handy for testing).

export const players = [
  'Allen',
  'Brian',
  'Dom',
  'Pia',
  'Racel',
  'Kyla',
  'John',
  'Mariel',
  'Nikki',
  'Eric',
] // the 10 people who are playing

// ACT 1: 4 Squares. Clue 1 = hardest (4 pts) ... Clue 4 = easiest (1 pt)
// subject = player the round is about (they sit out). Use null for a decoy.
export const act1 = [
  {
    answer: 'Allen',
    subject: 'Allen',
    clues: [
      'images/act1/Allen-1.jpg',
      'images/act1/Allen-2.jpg',
      'images/act1/Allen-3.jpg',
      'images/act1/Allen-4.jpg',
    ],
  },
  {
    answer: 'Racel',
    subject: 'Racel',
    clues: [
      'images/act1/Racel-1.png',
      'images/act1/Racel-2.png',
      'images/act1/Racel-3.jpg',
      'images/act1/Racel-4.jpg',
    ],
  },
  {
    answer: 'Brian',
    subject: 'Brian',
    clues: [
      'images/act1/Brian-1.jpg',
      'images/act1/Brian-2.jpg',
      'images/act1/Brian-3.jpg',
      'images/act1/Brian-4.jpg',
    ],
  },
  {
    answer: 'Eric',
    subject: 'Eric',
    clues: [
      'images/act1/Eric-1.jpg',
      'images/act1/Eric-2.jpg',
      'images/act1/Eric-3.jpg',
      'images/act1/Eric-4.jpg',
    ],
  },
  {
    answer: 'Pia',
    subject: 'Pia',
    clues: [
      'images/act1/Pia-1.jpg',
      'images/act1/Pia-2.jpg',
      'images/act1/Pia-3.jpg',
      'images/act1/Pia-4.jpg',
    ],
  },
  {
    answer: 'John',
    subject: 'John',
    clues: [
      'images/act1/John-1.jpg',
      'images/act1/John-2.jpg',
      'images/act1/John-3.jpeg',
      'images/act1/John-4.jpg',
    ],
  },
  {
    answer: 'Dom',
    subject: 'Dom ',
    clues: [
      'images/act1/Dom-1.jpg',
      'images/act1/Dom-2.jpg',
      'images/act1/Dom-3.jpg',
      'images/act1/Dom-4.jpg',
    ],
  },
  {
    answer: 'Micheal Jackson',
    subject: 'Micheal Jackson',
    clues: [
      'images/act1/Micheal-1.jpg',
      'images/act1/Micheal-2.jpg',
      'images/act1/Micheal-3.jpg',
      'images/act1/Micheal-4.gif',
    ],
  },
  {
    answer: 'Mariel',
    subject: 'Mariel',
    clues: [
      'images/act1/Mariel-1.png',
      'images/act1/Mariel-2.jpg',
      'images/act1/Mariel-3.png',
      'images/act1/Mariel-4.jpg',
    ],
  },
  {
    answer: 'Allen',
    subject: 'Allen',
    clues: [
      'images/act1/Allen-5.jpg',
      'images/act1/Allen-6.jpg',
      'images/act1/Allen-7.jpg',
      'images/act1/Allen-8.png',
    ],
  },
  {
    answer: 'Kyla',
    subject: 'Kyla',
    clues: [
      'images/act1/Kyla-1.png',
      'images/act1/Kyla-2.jpg',
      'images/act1/Kyla-3.jpg',
      'images/act1/Kyla-4.jpg',
    ],
  },
  {
    answer: 'Nikki',
    subject: 'Nikki',
    clues: [
      'images/act1/Nikki-1.jpg',
      'images/act1/Nikki-2.gif',
      'images/act1/Nikki-3.jpg',
      'images/act1/Nikki-4.jpg',
    ],
  },
]

// ACT 2: Group photo. Guess the event / era. Flat points per correct guess.
export const act2Points = 1
export const act2 = [
  {
    image: 'images/act2/FormalApril2023.jpg',
    answer: 'Formal Night, Summer 2023',
  },
  {
    image: 'images/act2/JANKBQ2025.jpg',
    answer: 'Korean Barbecue, Summer 2025',
  },
  {
    image: 'images/act2/Racel-Karori-Hangout2024.jpg',
    answer: 'Hangouts at Racels, Summer 2024',
  },
  {
    image: 'images/act2/DomsBday2026.jpg',
    answer: "Dom's Birthday, Autumn 2026",
  },
  {
    image: 'images/act2/Khristmas2023.jpg',
    answer: 'Karowa Christmas, Summer 2023',
  },
]

// ACT 3: Groupchat. Guess who wrote it. Flat points per correct author.
export const act3Points = 4
export const act3 = [
  {
    image: 'images/act3/MarielSays.png',
    revealImage: 'images/act3/MarielSays-full.png',
    answer: 'Mariel',
    subject: 'Mariel',
  },
  {
    image: 'images/act3/NikkiSays2.png',
    revealImage: 'images/act3/NikkiSays2-full.png',
    answer: 'Nikki',
    subject: 'Nikki',
  },
  {
    image: 'images/act3/BrianSays.png',
    revealImage: 'images/act3/BrianSays-full.png',
    answer: 'Brian',
    subject: 'Brian',
  },
  {
    image: 'images/act3/Valantines.png',
    revealImage: 'images/act3/Valantines-full.png',
    answer: 'Allen, Pia, Nikki, Kyla',
    subject: 'Allen, Pia, Nikki, Kyla',
  },
  {
    image: 'images/act3/NikkiSays.png',
    revealImage: 'images/act3/NikkiSays-full.png',
    answer: 'Nikki',
    subject: 'Nikki',
  },
  {
    image: 'images/act3/PIaKylaSays.png',
    revealImage: 'images/act3/PIaKylaSays-full.png',
    answer: 'Pia,Kyla',
    subject: 'Pia,Kyla',
  },
  {
    image: 'images/act3/AllenSays.png',
    revealImage: 'images/act3/AllenSays-full.png',
    answer: 'Allen',
    subject: 'Allen',
  },
]
