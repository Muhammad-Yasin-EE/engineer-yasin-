// ─────────────────────────────────────────────────────────────────────────────
// OFFICIAL ISSB COMPREHENSIVE PREPARATION REPOSITORY (ALL REMAINING MODULES)
// Authentic standards researched from Inter Services Selection Board protocols,
// Pakistan Military Academy (PMA), PAF GD(P), PN Cadet testing manuals.
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. PICTURE STORY WRITING (TAT - THEMATIC APPERCEPTION TEST) ──────────────
export interface TatScene {
  id: number
  title: string
  theme: string
  description: string
  imageUrl?: string
  idealOfficerQualities: string[]
  sampleStory: {
    background: string
    currentAction: string
    positiveOutcome: string
  }
}

export const tatScenarios: TatScene[] = [
  {
    id: 1,
    title: "Youth Scaling High Building Wall During Emergency Rescue",
    theme: "Courage & Quick-Action Civic Rescue",
    description: "A brave young candidate scaling an external building wall and structural pipe to reach an endangered resident trapped on an upper window terrace.",
    imageUrl: "/images/tat/scene-1.jpg",
    idealOfficerQualities: ["Courage", "Calculated Risk", "Physical Agility", "Selfless Service"],
    sampleStory: {
      background: "Hamza, an energetic college athlete and civil defense volunteer, was walking past a residential apartment block when an electrical short circuit ignited the stairwell, trapping an elderly resident on the second-floor terrace.",
      currentAction: "Without panicking or waiting passively, Hamza assessed structural anchor points, utilized the exterior masonry projections and rain-pipe to scale the exterior wall safely, forced open the bolted window latch, and cleared an emergency ventilation airway.",
      positiveOutcome: "His bold physical agility and calculated bravery allowed the trapped resident to breathe safely until Rescue 1122 fire ladders arrived, earning Hamza the Provincial Civil Valor Commendation."
    }
  },
  {
    id: 2,
    title: "Seated Military Officer Contemplating Tactical Resolution",
    theme: "Emotional Calmness & Analytical Composure",
    description: "An armed forces officer sitting quietly with hands supporting forehead in composed mental focus before finalizing a complex strategic operational command.",
    imageUrl: "/images/tat/scene-2.jpg",
    idealOfficerQualities: ["Composure", "Analytical Clarity", "Emotional Resilience", "Strategic Foresight"],
    sampleStory: {
      background: "Major Tariq, commanding a remote field battalion, faced sudden unexpected communication interference due to extreme mountain blizzard conditions just hours before a critical supply drop.",
      currentAction: "Instead of succumbing to impulsive anxiety, Major Tariq withdrew to his command table in composed silence to systematically evaluate backup secondary radio relay frequencies, alternate solar battery allocations, and ground signaling protocols.",
      positiveOutcome: "His serene analytical focus produced a foolproof optical light-beacon contingency plan, ensuring 100% precision in airborne supply recovery and keeping garrison morale exceptionally high."
    }
  },
  {
    id: 3,
    title: "Young Cadet Grooming Before High-Stakes Appearance",
    theme: "Discipline, Professional Pride & Self-Confidence",
    description: "A confident, smartly dressed young gentleman checking his attire and posture in front of an oval vanity mirror prior to a decisive leadership assessment.",
    imageUrl: "/images/tat/scene-3.jpg",
    idealOfficerQualities: ["Self-Respect", "Military Grooming", "Confidence", "Punctuality"],
    sampleStory: {
      background: "Bilal, a disciplined candidate preparing for his final ISSB Deputy President Interview, understood that outer personal grooming reflects inner clarity, self-respect, and strict organizational standards.",
      currentAction: "On the morning of his examination, he woke up early for rigorous physical calisthenics, meticulously pressed his formal blazer, polished his leather oxford shoes, and inspected his confident, upright posture in the mirror with optimistic composure.",
      positiveOutcome: "His crisp military grooming and composed smile set an immediate commanding first impression during the interview, leading to an exemplary recommendation for presidential commission."
    }
  },
  {
    id: 4,
    title: "Courageous Citizen Intercepting Fleeing Street Snatcher",
    theme: "Civic Vigilance & Active Law Enforcement Support",
    description: "A vigilant pedestrian actively running to intercept an armed chain robber fleeing through a bustling market street while coordinating with law enforcement.",
    imageUrl: "/images/tat/scene-4.jpg",
    idealOfficerQualities: ["Social Vigilance", "Bravery", "Initiative", "Community Safety"],
    sampleStory: {
      background: "While returning from university library through Anarkali square, sports captain Usman noticed a fleeing street robber who had just snatched a female family's purse, causing panic among bystanders.",
      currentAction: "Demonstrating swift presence of mind, Usman shouted loud clear instructions to clear the rickshaw pathway, anticipated the suspect's blind turn, sprinted diagonally to intercept the robber with an athletic tackle, and disarmed the perpetrator safely.",
      positiveOutcome: "His bold community intervention recovered the family's valuables completely unharmed and secured the suspect until patrol officers arrived, inspiring neighborhood shopkeepers to form a vigilant citizen watch club."
    }
  },
  {
    id: 5,
    title: "Two Individuals in Deep Conversation",
    theme: "Interpersonal Empathy & Conflict Resolution",
    description: "A blurry, grainy sketch of two people having a conversation in a dimly lit room, with ambiguous facial expressions.",
    imageUrl: "/images/tat/scene-5.jpg",
    idealOfficerQualities: ["Empathy", "Persuasion", "Active Listening", "Composure"],
    sampleStory: {
      background: "As a senior cadet, Ali noticed that two of his junior squad members were having a recurring disagreement regarding their guard duty schedules, affecting squad morale.",
      currentAction: "Ali invited both cadets to his room for a calm, private discussion. He actively listened to their concerns without taking sides, ensuring both felt heard and respected.",
      positiveOutcome: "Through his empathetic mediation, the cadets resolved their differences, reorganized their schedule cooperatively, and the squad's unity and performance significantly improved."
    }
  },
  {
    id: 6,
    title: "Solitary Figure Looking Out a Window",
    theme: "Strategic Foresight & Mental Preparation",
    description: "A very blurry sketch of a person standing alone looking out a window into the distance.",
    imageUrl: "/images/tat/scene-6.jpg",
    idealOfficerQualities: ["Foresight", "Mental Resilience", "Planning", "Focus"],
    sampleStory: {
      background: "Lieutenant Hasan was assigned to lead a challenging border patrol operation the next morning. It was his first major independent command in hostile terrain.",
      currentAction: "Instead of sleeping restlessly, he stood by his window, mentally rehearsing the patrol routes, anticipating potential ambush points, and visualizing his team's rapid response protocols.",
      positiveOutcome: "His quiet, solitary mental preparation ensured that when a sudden sandstorm hit during the patrol, his team executed the contingency plan flawlessly without a single casualty."
    }
  },
  {
    id: 7,
    title: "Figure Scaling a High Structure",
    theme: "Determination & Physical Courage",
    description: "A grainy, dark sketch of a young man climbing a vertical rope or structure.",
    imageUrl: "/images/tat/scene-7.jpg",
    idealOfficerQualities: ["Determination", "Courage", "Stamina", "Willpower"],
    sampleStory: {
      background: "During the final obstacle course of the academy, Cadet Tariq sprained his wrist slightly but still had the 12-foot vertical rope climb remaining to pass the test.",
      currentAction: "Ignoring the fatigue and discomfort, Tariq utilized his leg-lock technique to conserve arm strength, maintaining a slow but highly determined upward progression, refusing to give up.",
      positiveOutcome: "His sheer willpower allowed him to touch the top beam within the time limit, earning him the respect of his instructors and inspiring his peers to push their own limits."
    }
  },
  {
    id: 8,
    title: "Individual Working Late at a Desk",
    theme: "Dedication & Sense of Responsibility",
    description: "A blurry, ambiguous sketch of a figure working diligently at a desk late at night.",
    imageUrl: "/images/tat/scene-8.jpg",
    idealOfficerQualities: ["Responsibility", "Dedication", "Focus", "Hard Work"],
    sampleStory: {
      background: "Captain Usman was tasked with drafting a comprehensive logistics report for an upcoming brigade-level deployment, with a very strict deadline.",
      currentAction: "Understanding the critical importance of accurate supplies for the troops, Usman voluntarily stayed up late at his desk, meticulously cross-checking ammunition and ration tallies against field requirements.",
      positiveOutcome: "His dedicated late-night effort resulted in a flawless logistics plan, ensuring the brigade was perfectly equipped for their month-long deployment without any shortages."
    }
  },
  {
    id: 9,
    title: "Group Pointing Towards the Horizon",
    theme: "Team Leadership & Decisive Action",
    description: "A highly blurry charcoal sketch of a group of people in an open field, pointing at something in the distance.",
    imageUrl: "/images/tat/scene-9.jpg",
    idealOfficerQualities: ["Leadership", "Initiative", "Teamwork", "Quick Decision Making"],
    sampleStory: {
      background: "While leading a routine navigational exercise, Cadet Omar and his squad noticed a sudden plume of smoke rising from a nearby civilian forested area.",
      currentAction: "Taking immediate initiative, Omar gathered his squad, pointed out the precise coordinates of the smoke, delegated two cadets to alert base command, and led the rest to form a preliminary firebreak.",
      positiveOutcome: "His decisive leadership and effective team coordination contained the fire until emergency services arrived, preventing a major ecological disaster."
    }
  }
]

// ── 2. POINTER STORY & MERITS/DEMERITS ───────────────────────────────────────
export const pointerStoryPrompts = [
  "While inspecting the border perimeter checkpost during a stormy midnight, Lieutenant Umar suddenly detected an unscheduled radar signature moving through the ravine...",
  "As Aslam stepped onto the stage to present his university's innovative robotics project to an international delegation, the main power supply collapsed...",
  "During a high-altitude mountaineering expedition in Gilgit-Baltistan, a sudden blizzard broke the primary radio antenna connecting team leader Bilal to base camp...",
  "Returning home from college library after sundown, Maryam noticed smoke billowing out from an unguarded biochemical storage facility next to a residential block..."
]

export const meritsDemeritsGuide = {
  overview: "The Merit & Demerit assessment evaluates your self-awareness and emotional integrity. Never write destructive flaws that clash with basic military ethics (such as dishonesty, cowardice, short temper, or procrastination). Instead, choose genuine areas of growth that show aspiration.",
  recommendedMerits: [
    "Resilient discipline and regular early morning physical fitness habits.",
    "Strong emotional stability and calm decision-making during high-pressure crises.",
    "Helpful collaborative spirit with high regard for team success over individual glory.",
    "Deep curiosity for strategic geo-politics, military technology, and scientific innovation.",
    "Respect for organizational hierarchy, punctuality, and unwavering loyalty to assigned tasks."
  ],
  acceptableDemerits: [
    "Tend to be overly critical of my own output, continually seeking perfection in minor task details.",
    "Occasionally spend excessive leisure hours reading military technical journals and analytical literature.",
    "Sometimes take on additional tasks from struggling peers, which demands tighter personal time scheduling.",
    "Prefer straightforward communication, which can initially appear direct in casual social gatherings.",
    "Constantly pushing personal athletic limits, requiring mindful attention to required physical recovery intervals."
  ]
}

// ── 3. SELF-DESCRIPTION (SD) WRITING TEMPLATES ──────────────────────────────
export const selfDescriptionTemplates = [
  {
    category: "1. Parents' Perspective (What do your parents think about you?)",
    sample: "My parents view me as an obedient, deeply dependable, and responsible family member. They appreciate my self-driven commitment to academics and regular fitness discipline without needing reminder. They trust my emotional maturity during difficult financial or medical family decisions, though they occasionally advise me to maintain a healthier work-rest balance when preparing for competitive examinations."
  },
  {
    category: "2. Teachers' Perspective (What do your teachers think about you?)",
    sample: "My teachers and academic professors regard me as an articulate, intellectually curious, and punctual student. They consistently entrust me with classroom leadership roles, lab project coordination, and campus sports representation due to my cooperative attitude. They value my ability to accept constructive feedback with grace and apply academic solutions to practical campus problems."
  },
  {
    category: "3. Friends' & Peers' Perspective (What do your friends think about you?)",
    sample: "My friends look up to me as a trustworthy confidant, energizing motivator, and reliable companion during challenging situations. They appreciate my calm demeanor during competitive sports and group project deadlines. They know I never abandon team commitments, though they sometimes note that I prefer productive discussions and training sessions over idle socializing."
  },
  {
    category: "4. Enemies' / Rivals' Perspective (What do your rivals think about you?)",
    sample: "Individuals who compete against me in athletic tournaments or academic debates view me as a formidable, disciplined, and principled competitor. They recognize that I adhere strictly to rules of fair play without succumbing to emotional taunts. They respect my resilience in turning strategic losses into lessons, knowing I treat opposition with dignitary sportsmanship rather than personal malice."
  },
  {
    category: "5. Personal Evaluation & Goal in Life (What do you think about yourself?)",
    sample: "I evaluate myself as an adaptable, spiritually grounded, and enthusiastic aspirant dedicated to lifelong learning and national service. My primary life goal is to earn a commissioned rank in the Pakistan Armed Forces, serving my homeland with professional distinction, ethical integrity, and courageous leadership while continuously developing my tactical and strategic engineering capabilities."
  }
]

// ── 4. GTO TASKS & RULES REPOSITORY ─────────────────────────────────────────
export const gtoGroundRules = [
  {
    title: "1. The Colour Rule",
    badge: "Most Critical Protocol",
    color: "emerald",
    details: [
      "WHITE ZONE: Safe for both candidates and all helping materials (planks, ballis, ropes). Both can stand or rest freely.",
      "BLUE / GREEN ZONE: Safe ONLY for candidates. Helping materials must NOT touch blue or green surfaces at any time!",
      "RED ZONE: Complete Out of Bounds! Neither candidates nor any helping material may touch red painted timber, metal, or ground."
    ]
  },
  {
    title: "2. The Rigidity Rule",
    badge: "Structural Physics",
    color: "blue",
    details: [
      "Two rigid helping materials (such as two wooden planks or a plank plus a bamboo balli) CANNOT be tied directly together in mid-air to extend length.",
      "They must be securely rested upon, wedged, or lashed to a stable ground structure, white post, or support frame within the testing arena."
    ]
  },
  {
    title: "3. The Infinity Rule",
    badge: "Boundary Restriction",
    color: "purple",
    details: [
      "The starting line and finish line of an obstacle course are considered to extend outward into infinity in both left and right directions.",
      "Candidates cannot circumvent or walk around the obstacle field; the only valid route is straight across the obstacle zone using rules."
    ]
  },
  {
    title: "4. The Distance (4-Feet) Rule",
    badge: "Safety & Logic",
    color: "amber",
    details: [
      "No candidate is permitted to jump over any gap or distance across out-of-bounds red territory that exceeds 4 feet (approx. 1.2 meters).",
      "For any gap greater than 4 feet, candidates must intelligently construct a cantilever, mechanical bridge, or pivot using provided helping timber."
    ]
  }
]

export const individualObstaclesList = [
  { no: 1, name: "Ditch Jump (Long Jump)", marks: 1, technique: "Run with steady velocity, leap from edge with dominant foot, swing arms forward, and land cleanly on double feet with bent knees." },
  { no: 2, name: "Zig-Zag Wooden Balance", marks: 2, technique: "Maintain upright posture, extend arms horizontally for dynamic equilibrium, and look straight at table end rather than down at your feet." },
  { no: 3, name: "High Tea / Wooden Wall (5 Feet)", marks: 3, technique: "Approach at medium speed, plant one foot on wall mid-section, hoist chest upward using triceps press, and roll vault smoothly over the top ledge." },
  { no: 4, name: "Drum & Box Leap", marks: 4, technique: "Step firmly onto lower preparatory barrel, spring immediately onto tall wooden platform without breaking momentum, and execute a controlled drop." },
  { no: 5, name: "Tarzan Swing (Single Ditch)", marks: 5, technique: "Grasp thick hanging manila rope high with both palms, step backward to build tension, leap forward off ramp, and release cleanly over the sand pit edge." },
  { no: 6, name: "Double Ditch & Timber Vault", marks: 6, technique: "Clear the initial shallow trench with a sprint stride, plant hands firmly on center dividing post, and kick legs horizontally over second trench." },
  { no: 7, name: "Balancing Bridge & Ramp", marks: 7, technique: "Walk smoothly up inclined plank without rushing; maintain rhythmic breathing across horizontal beam before controlled jogging down exit slope." },
  { no: 8, name: "Tiger Leap / Burma Loop (9 Feet)", marks: 8, technique: "Ascend wooden scaffolding ladder rapidly, leap outward to grab hanging suspended rope loop with forearms/elbow lock, and slide down under control." },
  { no: 9, name: "Vertical Rope Climbing (12 Feet)", marks: 9, technique: "Use essential J-hook foot lock (securing rope between feet); pull upward with leg extension rather than relying exclusively on arm biceps strength." },
  { no: 10, name: "Tarzan Swing & High Rope Jump", marks: 10, technique: "Ascend elevated launching tower, grip heavy swing rope high, swing across deep obstacle excavation, and drop precisely within designated touchdown perimeter." }
]

// ── 5. DEPUTY PRESIDENT (DP) INTERVIEW REPOSITORY ───────────────────────────
export const dpInterviewQuestions = {
  personalAndFamily: [
    { q: "Introduce yourself briefly, covering your educational career and major extracurricular accomplishments.", focus: "Confidence, clear articulation, concise summary without arrogance." },
    { q: "Why did you decide to join the Pakistan Armed Forces rather than pursuing a lucrative civilian engineering or administrative career?", focus: "Genuine patriotism, desire for structured disciplined life, national defense commitment." },
    { q: "What is your father's profession and monthly household income? How do you manage family financial budgeting?", focus: "Absolute truthfulness, economic awareness, appreciation for parental sacrifice." },
    { q: "Who is your favorite personality or historical military commander, and what three specific qualities do you emulate from them?", focus: "Value alignment (e.g., Khalid ibn al-Walid, Quaid-e-Azam, Rashid Minhas Shaheed)." },
    { q: "Describe a significant personal failure or setbacks you faced in your life. How did you emotionally bounce back?", focus: "Resilience, emotional composure, ownership of responsibility without blaming others." }
  ],
  militaryAndDefenseGK: [
    { q: "Name all eleven recipients of Nishan-e-Haider in Pakistan's military history in chronological sequence of their martyrdom.", focus: "Core military heritage and respect for supreme valor." },
    { q: "What is the difference between ballistic ballistic missiles (e.g., Shaheen, Ghauri) and cruise missiles (e.g., Babur)?", focus: "Basic technical awareness of strategic defense aerospace propulsion." },
    { q: "What are the primary air superiority fighter aircraft deployed by Pakistan Air Force (e.g., JF-17 Thunder Block-III, J-10C Vigilant Dragon)?", focus: "Modern tactical aerospace defense modernization." },
    { q: "Detail the organizational commissioning structure of an Army Infantry Division from Platoon up to Corps level.", focus: "Command hierarchy orientation and leadership scope." },
    { q: "Discuss the strategic maritime security role of Pakistan Navy in guarding Gwadar Port and international Indian Ocean trade lanes.", focus: "Geopolitical maritime awareness and coastal defense." }
  ],
  currentAffairsAndGeoStrategy: [
    { q: "What is the total length of Pakistan's international land boundaries with Afghanistan (Durand Line), China, India, and Iran?", focus: "Exact border metrics (Durand Line ~2,670 km, India ~3,323 km, Iran ~909 km, China ~599 km)." },
    { q: "How does the China-Pakistan Economic Corridor (CPEC) enhance regional transit integration and national socioeconomic stability?", focus: "Balanced understanding of economic geo-strategy, energy connectivity, and trade logistics." },
    { q: "What are the primary functions of global and regional diplomatic organizations like United Nations, Shanghai Cooperation Organisation (SCO), and OIC?", focus: "International multilateral diplomacy and collective peace resolution." },
    { q: "What are the major ecological and water resource conservation challenges currently confronting the Indus Basin Irrigation System?", focus: "National resource sustainability, dam reservoir projects, and climate resilience." }
  ],
  stressAndRapidFireMath: [
    { q: "If we reject your application today due to high competition in this batch, what is your alternate future action plan?", focus: "Unshakeable emotional optimism, composure under direct pressure, continued civic contribution." },
    { q: "Rapid Math: What is 25% of 640? Calculate 15 multiplied by 16 in your head immediately.", focus: "Mental calculations under interview pressure (Answers: 160 and 240)." },
    { q: "Why did you obtain relatively lower marks in a specific subject during your Intermediate or College examination?", focus: "Accepting personal accountability without inventing superficial excuses; explaining corrective efforts." },
    { q: "In a team command task, if your senior supervisor gives an order that conflicts with field safety guidelines, how do you handle it?", focus: "Respectful assertive communication, military chain-of-command discipline, tactical caution." }
  ]
}

// Original independent practice prompts. Use genuine personal examples, not memorized claims.
pointerStoryPrompts.push(...[
  "On the morning of the science exhibition, Ayesha found that the model she had spent six weeks preparing no longer responded to its controls...",
  "During a community health information session, Hamza discovered that many visitors could not read the printed instructions...",
  "While returning from a college competition, the team's vehicle stopped on an unfamiliar road and the group had only one charged phone...",
  "With twenty minutes left before a group presentation, Zain realized two teammates had prepared contradictory conclusions...",
  "At the local library, Sara noticed that a younger student was returning books without understanding the material...",
  "On the first day of his internship, Bilal found an inconsistency in a report his supervisor was about to submit...",
  "After several days of heavy rain, a youth club arrived at its planned venue to find the ground unsuitable...",
  "During a university debate, Fatima heard a convincing argument that challenged the position she had prepared...",
  "An hour before distributing donated supplies, Hassan discovered that the inventory did not match the registration list...",
  "While organizing a neighbourhood sports day, Mariam learned that one participant could not use the planned route...",
  "The morning of his interview, Ali received two important messages requiring his attention at the same time...",
  "At the end of a difficult team project, Nida noticed that a member who had contributed quietly was missing from the credits..."
])
selfDescriptionTemplates.push(...[
  {
    "category": "Parents — reliability",
    "sample": "Recall a recent family responsibility. What did you do consistently, what feedback did you receive, and what would you improve?"
  },
  {
    "category": "Parents — expectations",
    "sample": "Describe a realistic expectation your family has of you, one point of disagreement, and how you discuss it respectfully."
  },
  {
    "category": "Parents — independence",
    "sample": "Give an example of an independent decision and how you balanced it with advice from home."
  },
  {
    "category": "Teachers — feedback",
    "sample": "Choose a specific teacher's feedback. Explain what prompted it, how you responded, and what changed."
  },
  {
    "category": "Teachers — learning",
    "sample": "Identify a subject that challenged you. Describe your study method, evidence of progress, and one remaining weakness."
  },
  {
    "category": "Teachers — teamwork",
    "sample": "Recall a class assignment where your role changed. How might the teacher describe your contribution and areas to improve?"
  },
  {
    "category": "Friends — trust",
    "sample": "Describe a time a friend depended on you. What did you deliver, and what could you handle better next time?"
  },
  {
    "category": "Friends — disagreement",
    "sample": "Recall a genuine disagreement. How did you listen, express your view, and repair the relationship if needed?"
  },
  {
    "category": "Friends — inclusion",
    "sample": "How do your friends describe your behavior with quieter group members? Provide a concrete example."
  },
  {
    "category": "Rivals — fair competition",
    "sample": "Describe a competitor's perspective on your conduct. What would they respect and what might they criticize?"
  },
  {
    "category": "Rivals — setbacks",
    "sample": "Recall losing fairly. What did you learn, and how did you treat the winner afterward?"
  },
  {
    "category": "Rivals — pressure",
    "sample": "How might someone with an opposing opinion describe your behavior under pressure? Use an actual interaction."
  },
  {
    "category": "Self — strengths and evidence",
    "sample": "Choose two strengths supported by real examples. Identify where each strength can become a limitation."
  },
  {
    "category": "Self — improvement plan",
    "sample": "Identify a genuine weakness, describe its impact, and state a measurable step you can take over the next month."
  },
  {
    "category": "Self — future direction",
    "sample": "Explain your current aspiration, an alternative path, and the specific skills you still need to develop."
  }
])
dpInterviewQuestions.personalAndFamily.push(...[
  {
    "q": "Describe a responsibility you accepted before you felt ready.",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Tell us about an occasion when you disagreed with a family decision respectfully.",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What habit has improved your academic performance, and how do you measure it?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What do your friends criticize about you?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Describe a time you asked for help instead of acting alone.",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What is one achievement that mattered more than its certificate?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "How do you organize a week when study and family duties overlap?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Which aspect of service life may challenge you most, and why?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What have you learned from a person whose views differ from yours?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Give an example of an unsuccessful plan and the adjustment you made.",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "How did you handle a responsibility when nobody was supervising?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Describe a moment when you admitted an error to a senior.",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What would your teachers say about your consistency?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "What alternatives have you considered if your preferred entry course is unavailable?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  },
  {
    "q": "Which of your interests has taught you patience or cooperation?",
    "focus": "Use a specific truthful example, explain your role and what you learned."
  }
])
dpInterviewQuestions.militaryAndDefenseGK.push(...[
  {
    "q": "Explain the broad difference between commissioned and non-commissioned responsibilities.",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Why do military organizations emphasize a clear chain of accountability?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What are the civilian disaster-relief roles that armed forces may support?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Distinguish leadership at a small-team level from leadership in a large organization.",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What does interoperability mean in a joint-service context?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Why are logistics and maintenance important in organizational readiness?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Explain why lawful orders and ethical judgment both matter.",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What are the general roles of the Army, Navy and Air Force?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "How does a professional organization learn from near misses?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What is the difference between a rank and an appointment?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Why is accurate communication especially important in a hierarchical organization?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What is the purpose of professional training after commissioning?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "How can discipline and initiative complement one another?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "What broad responsibilities does maritime safety involve?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  },
  {
    "q": "Why is physical fitness only one part of professional readiness?",
    "focus": "Explain the principle clearly; distinguish verified knowledge from assumptions."
  }
])
dpInterviewQuestions.currentAffairsAndGeoStrategy.push(...[
  {
    "q": "Explain a major national issue you have followed recently, separating facts from opinion.",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "What are the trade-offs of investing in urban transport rather than roads?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "How can Pakistan improve resilience to drought and floods?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "Explain how inflation affects households and small businesses differently.",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "What role do provincial and local institutions play in public services?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "Why do countries diversify their sources of energy?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "What are the benefits and risks of relying on a narrow export base?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "How can regional trade support economic stability?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "Explain why climate adaptation requires both infrastructure and community planning.",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "How can an individual evaluate conflicting news reports?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "What does accountability mean in the context of public procurement?",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  },
  {
    "q": "Describe the importance of maritime trade routes without discussing operational security details.",
    "focus": "Present a balanced argument, distinguish facts from opinions and acknowledge trade-offs."
  }
])
dpInterviewQuestions.stressAndRapidFireMath.push(...[
  {
    "q": "A bus covers 96 km in 1 hour 36 minutes. What is its average speed?",
    "focus": "60 km/h (1 h 36 min = 1.6 h)."
  },
  {
    "q": "A class of 48 has 37.5% girls. How many girls are there?",
    "focus": "18 (48 × 3/8)."
  },
  {
    "q": "A price rises from 800 to 920. What is the percentage increase?",
    "focus": "15% (120 ÷ 800 × 100)."
  },
  {
    "q": "A 1200-rupee bill is split in the ratio 2:3:5. What is the largest share?",
    "focus": "600 rupees (5/10 × 1200)."
  },
  {
    "q": "A machine completes 18 items in 12 minutes. At the same rate, how many in 50 minutes?",
    "focus": "75 items (18 ÷ 12 × 50)."
  },
  {
    "q": "Two people complete a task in 30 and 60 minutes respectively. How long together at constant rates?",
    "focus": "20 minutes (combined rate 1/30 + 1/60)."
  },
  {
    "q": "You have 900 rupees and spend 35%. How much remains?",
    "focus": "585 rupees (900 × 0.65)."
  },
  {
    "q": "A meeting starts at 14:35 and lasts 1 hour 48 minutes. When does it end?",
    "focus": "16:23."
  },
  {
    "q": "A supervisor challenges your conclusion in front of your team. How do you respond?",
    "focus": "Stay calm and show concise reasoning."
  },
  {
    "q": "You are asked a factual question whose answer you do not know. What do you say?",
    "focus": "Stay calm and show concise reasoning."
  },
  {
    "q": "Your first explanation is rejected as incomplete. How would you improve it?",
    "focus": "Stay calm and show concise reasoning."
  },
  {
    "q": "If two urgent tasks conflict and you cannot complete both, explain how you would choose and communicate.",
    "focus": "Stay calm and show concise reasoning."
  }
])

tatScenarios.push(...[
  {
    "id": 10,
    "title": "A student with an unopened envelope",
    "theme": "Open-ended original practice",
    "description": "A student with an unopened envelope. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-10.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 11,
    "title": "Two people inspecting a damaged bicycle",
    "theme": "Open-ended original practice",
    "description": "Two people inspecting a damaged bicycle. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-11.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 12,
    "title": "A clinic reception conversation",
    "theme": "Open-ended original practice",
    "description": "A clinic reception conversation. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-12.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 13,
    "title": "Students beside a damaged garden",
    "theme": "Open-ended original practice",
    "description": "Students beside a damaged garden. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-13.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 14,
    "title": "A technician and farmer at a water pump",
    "theme": "Open-ended original practice",
    "description": "A technician and farmer at a water pump. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-14.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 15,
    "title": "Family discussing papers and expenses",
    "theme": "Open-ended original practice",
    "description": "Family discussing papers and expenses. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-15.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 16,
    "title": "Two travellers beside a stopped bus",
    "theme": "Open-ended original practice",
    "description": "Two travellers beside a stopped bus. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-16.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 17,
    "title": "A student looking into an empty classroom",
    "theme": "Open-ended original practice",
    "description": "A student looking into an empty classroom. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-17.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 18,
    "title": "A runner observing teammates",
    "theme": "Open-ended original practice",
    "description": "A runner observing teammates. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-18.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 19,
    "title": "Students around a lab prototype",
    "theme": "Open-ended original practice",
    "description": "Students around a lab prototype. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-19.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 20,
    "title": "Neighbours gathered beside a well",
    "theme": "Open-ended original practice",
    "description": "Neighbours gathered beside a well. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-20.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 21,
    "title": "A woman waiting at a closed office",
    "theme": "Open-ended original practice",
    "description": "A woman waiting at a closed office. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-21.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 22,
    "title": "Two students sharing a library book",
    "theme": "Open-ended original practice",
    "description": "Two students sharing a library book. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-22.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 23,
    "title": "Construction workers examining an obstructed path",
    "theme": "Open-ended original practice",
    "description": "Construction workers examining an obstructed path. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-23.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 24,
    "title": "A traveller looking at a phone",
    "theme": "Open-ended original practice",
    "description": "A traveller looking at a phone. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-24.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 25,
    "title": "A volunteer and a child in a classroom",
    "theme": "Open-ended original practice",
    "description": "A volunteer and a child in a classroom. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-25.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 26,
    "title": "Volunteers arranging boxes",
    "theme": "Open-ended original practice",
    "description": "Volunteers arranging boxes. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-26.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 27,
    "title": "A teacher speaking to a student near a noticeboard",
    "theme": "Open-ended original practice",
    "description": "A teacher speaking to a student near a noticeboard. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-27.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 28,
    "title": "Friends beside a damaged footbridge",
    "theme": "Open-ended original practice",
    "description": "Friends beside a damaged footbridge. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-28.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 29,
    "title": "A student studying by lamplight",
    "theme": "Open-ended original practice",
    "description": "A student studying by lamplight. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-29.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 30,
    "title": "An athlete and a coach talking",
    "theme": "Open-ended original practice",
    "description": "An athlete and a coach talking. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-30.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 31,
    "title": "Friends studying a map in a park",
    "theme": "Open-ended original practice",
    "description": "Friends studying a map in a park. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-31.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 32,
    "title": "A customer holding a damaged package",
    "theme": "Open-ended original practice",
    "description": "A customer holding a damaged package. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-32.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 33,
    "title": "A presenter showing a chart to colleagues",
    "theme": "Open-ended original practice",
    "description": "A presenter showing a chart to colleagues. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-33.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 34,
    "title": "Passengers beside a vehicle in the rain",
    "theme": "Open-ended original practice",
    "description": "Passengers beside a vehicle in the rain. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-34.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 35,
    "title": "Two neighbours beside a leaking water pipe",
    "theme": "Open-ended original practice",
    "description": "Two neighbours beside a leaking water pipe. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-35.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  },
  {
    "id": 36,
    "title": "Two students outside an examination hall",
    "theme": "Open-ended original practice",
    "description": "Two students outside an examination hall. Interpret only the visible situation and write a plausible story.",
    "imageUrl": "/images/tat/scene-36.jpg",
    "idealOfficerQualities": [],
    "sampleStory": {
      "background": "What believable circumstances led to the scene?",
      "currentAction": "What does a character reasonably do, and why?",
      "positiveOutcome": "What plausible outcome follows from the actions?"
    }
  }
])
