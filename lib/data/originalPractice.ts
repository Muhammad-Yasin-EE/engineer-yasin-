export type PracticeQuestion = { id:string; topic:string; prompt:string; options:string[]; answer:number; explanation:string }
export const originalPractice: PracticeQuestion[] = [
  {
    "id": "ey-skills-1",
    "topic": "Verbal reasoning",
    "prompt": "Complete the series: 7, 12, 19, 28, ?",
    "options": [
      "36",
      "37",
      "39",
      "41"
    ],
    "answer": 2,
    "explanation": "Differences are 5, 7, 9 and next 11. 28 + 11 = 39."
  },
  {
    "id": "ey-skills-2",
    "topic": "Verbal reasoning",
    "prompt": "Compass is to direction as weighing scale is to what?",
    "options": [
      "Temperature",
      "Mass",
      "Time",
      "Length only"
    ],
    "answer": 1,
    "explanation": "A compass indicates direction; a weighing scale measures mass (or weight)."
  },
  {
    "id": "ey-skills-3",
    "topic": "Verbal reasoning",
    "prompt": "If each letter shifts one place forward, what does BIRD become?",
    "options": [
      "CJSE",
      "CJRD",
      "AHQC",
      "DKTF"
    ],
    "answer": 0,
    "explanation": "B→C, I→J, R→S, D→E."
  },
  {
    "id": "ey-skills-4",
    "topic": "Verbal reasoning",
    "prompt": "Which number does not belong: 9, 16, 25, 32?",
    "options": [
      "9",
      "16",
      "25",
      "32"
    ],
    "answer": 3,
    "explanation": "9, 16 and 25 are perfect squares; 32 is not."
  },
  {
    "id": "ey-skills-5",
    "topic": "Verbal reasoning",
    "prompt": "Every trainee has an ID. Noor is a trainee. What follows?",
    "options": [
      "Noor has an ID",
      "Noor is an instructor",
      "All ID holders are trainees",
      "Noor has two IDs"
    ],
    "answer": 0,
    "explanation": "The first statement applies to every trainee, including Noor."
  },
  {
    "id": "ey-skills-6",
    "topic": "Verbal reasoning",
    "prompt": "Complete the sequence: AZ, BY, CX, ?",
    "options": [
      "DV",
      "DW",
      "EX",
      "DY"
    ],
    "answer": 1,
    "explanation": "First letters advance A, B, C, D; second letters move backwards Z, Y, X, W."
  },
  {
    "id": "ey-skills-7",
    "topic": "Numerical reasoning",
    "prompt": "A notebook costs Rs 240 after a 20% discount. What was its original price?",
    "options": [
      "Rs 288",
      "Rs 300",
      "Rs 260",
      "Rs 320"
    ],
    "answer": 1,
    "explanation": "Rs 240 is 80% of the original, so 240 ÷ 0.8 = Rs 300."
  },
  {
    "id": "ey-skills-8",
    "topic": "Numerical reasoning",
    "prompt": "A class has 18 girls and 12 boys. What fraction are boys?",
    "options": [
      "2/3",
      "3/5",
      "2/5",
      "1/3"
    ],
    "answer": 2,
    "explanation": "There are 30 students. 12/30 simplifies to 2/5."
  },
  {
    "id": "ey-skills-9",
    "topic": "Numerical reasoning",
    "prompt": "Solve 3x + 7 = 28.",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "explanation": "Subtract 7 from both sides to obtain 3x = 21, then divide by 3."
  },
  {
    "id": "ey-skills-10",
    "topic": "Numerical reasoning",
    "prompt": "A bus travels 90 km in 1.5 hours at constant speed. Its average speed is:",
    "options": [
      "45 km/h",
      "60 km/h",
      "75 km/h",
      "135 km/h"
    ],
    "answer": 1,
    "explanation": "Speed equals distance divided by time: 90 ÷ 1.5 = 60 km/h."
  },
  {
    "id": "ey-skills-11",
    "topic": "Numerical reasoning",
    "prompt": "The mean of 6, 10, 14 and 18 is:",
    "options": [
      "10",
      "11",
      "12",
      "14"
    ],
    "answer": 2,
    "explanation": "The sum is 48 and there are 4 values. 48 ÷ 4 = 12."
  },
  {
    "id": "ey-skills-12",
    "topic": "Numerical reasoning",
    "prompt": "A rectangle measures 8 cm by 5 cm. Its perimeter is:",
    "options": [
      "13 cm",
      "26 cm",
      "40 cm",
      "80 cm"
    ],
    "answer": 1,
    "explanation": "Perimeter is 2 × (8 + 5) = 26 cm."
  },
  {
    "id": "ey-skills-13",
    "topic": "English",
    "prompt": "Choose the sentence with correct subject–verb agreement.",
    "options": [
      "The books is ready.",
      "The book are ready.",
      "The books are ready.",
      "The books was ready."
    ],
    "answer": 2,
    "explanation": "The plural subject 'books' takes the plural verb 'are'."
  },
  {
    "id": "ey-skills-14",
    "topic": "English",
    "prompt": "Choose the closest meaning of 'concise'.",
    "options": [
      "Brief and clear",
      "Extremely loud",
      "Uncertain",
      "Unkind"
    ],
    "answer": 0,
    "explanation": "Concise means expressing information clearly in relatively few words."
  },
  {
    "id": "ey-skills-15",
    "topic": "English",
    "prompt": "Complete: She has been studying ___ two hours.",
    "options": [
      "since",
      "for",
      "from",
      "during"
    ],
    "answer": 1,
    "explanation": "Use 'for' with a duration such as two hours; 'since' indicates a starting point."
  },
  {
    "id": "ey-skills-16",
    "topic": "English",
    "prompt": "Choose the correctly spelled word.",
    "options": [
      "Neccessary",
      "Necesary",
      "Necessary",
      "Necassary"
    ],
    "answer": 2,
    "explanation": "Necessary has one c and two s letters."
  },
  {
    "id": "ey-skills-17",
    "topic": "English",
    "prompt": "Which is the antonym of 'expand'?",
    "options": [
      "Increase",
      "Enlarge",
      "Contract",
      "Extend"
    ],
    "answer": 2,
    "explanation": "Contract means to become smaller, the opposite of expand."
  },
  {
    "id": "ey-skills-18",
    "topic": "English",
    "prompt": "Choose the correct passive form of 'The team completed the project.'",
    "options": [
      "The project completed the team.",
      "The project was completed by the team.",
      "The team was completed.",
      "The project is completing the team."
    ],
    "answer": 1,
    "explanation": "Past simple passive uses 'was/were' followed by the past participle: was completed."
  }
]
export const practiceTopics = ['Verbal reasoning', 'Numerical reasoning', 'English'] as const
