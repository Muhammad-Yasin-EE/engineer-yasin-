// Complete Official ISSB Testing Repository Data (SCT English, SCT Urdu, SRT, GD & Lecturating Topics, and Military Ranks)
// Compiled from Engineer Yasin's authentic past papers and preparation guides.

export interface SctSet {
  id: string
  title: string
  timeLimitMinutes: number
  sentences: string[]
}

export interface SrtItem {
  id: number
  situation: string
  solvedAnswer?: string
  category: 'solved' | 'past-experience' | 'female' | 'practice'
}

export interface GdTopic {
  id: number
  topic: string
  category: 'National / Political' | 'Social / General' | 'International / Strategic' | 'Abstract / Philosophical'
}

export interface RankComparison {
  navy: string
  army: string
  airForce: string
  stars?: string
}

// ── 1. ENGLISH SENTENCE COMPLETION TEST (SCT) ──────────────────────────────
export const sctEnglishSets: SctSet[] = [
  {
    id: "sct-eng-01",
    title: "SCT English Set 01 (Official Practice)",
    timeLimitMinutes: 6,
    sentences: [
      "I always feel _______",
      "He is about to _______",
      "It is always good to _______",
      "When he was in school _______",
      "My mother is mostly _______",
      "The best time of my life _______",
      "He is struggling to _______",
      "His father wants that he _______",
      "When he was young _______",
      "I am interested in _______",
      "His friends are _______",
      "On his failure _______",
      "During the war _______",
      "Because he is weak _______",
      "By nature he is _______",
      "In case of war _______",
      "By chance he _______",
      "The question is _______",
      "He realized that he must _______",
      "When he failed he tried to _______",
      "For the time being he is _______",
      "His success made him _______",
      "He is sick because _______",
      "In my view he _______",
      "The only trouble is _______",
      "The result proved that he was _______"
    ]
  },
  {
    id: "sct-eng-02",
    title: "SCT English Set 02 (Psychology Assessment)",
    timeLimitMinutes: 6,
    sentences: [
      "In this hospital _______",
      "On seeing the blood he _______",
      "He came to know that _______",
      "If I was in his place _______",
      "I think I can _______",
      "He is able to _______",
      "To achieve his purpose he _______",
      "Under the most trying circumstances _______",
      "He dislikes to _______",
      "In the end he _______",
      "The difference between _______",
      "To become a leader _______",
      "He indicated that _______",
      "In a fit of rage he _______",
      "In his opinion _______",
      "He always hated to _______",
      "There is a risk of _______",
      "To look smart she _______",
      "Rejection made him _______",
      "The reason of his success _______",
      "The guard hesitated to _______",
      "He was under pressure _______",
      "The fact is _______",
      "To avoid failure he _______",
      "His memory is _______",
      "When I met her first time _______"
    ]
  },
  {
    id: "sct-eng-03",
    title: "SCT English Set 03 (Past Experiences)",
    timeLimitMinutes: 6,
    sentences: [
      "I am not afraid of _______",
      "I am surprised _______",
      "To become rich _______",
      "Hardship _______",
      "He is upset _______",
      "He tried _______",
      "Our press _______",
      "He needs _______",
      "My ambition _______",
      "My father _______",
      "A brother _______",
      "After great effort _______",
      "In simple words _______",
      "In my house _______",
      "Most parents _______",
      "He does not dare _______",
      "During vacation _______",
      "If he fails _______",
      "My disappointment _______",
      "Pakistan needs _______",
      "Friend in difficulties _______",
      "On seeing this way _______",
      "If I had a gun _______",
      "It is very strange _______",
      "Television is _______",
      "When sitting alone _______"
    ]
  },
  {
    id: "sct-eng-04",
    title: "SCT English Set 04 (Advanced Reflex Test)",
    timeLimitMinutes: 6,
    sentences: [
      "I cannot _______",
      "I request _______",
      "Marriage brings _______",
      "My friends _______",
      "My homework _______",
      "She smiled _______",
      "My principle _______",
      "When she saw me _______",
      "Lead _______",
      "Myself _______",
      "The rich man _______",
      "Always _______",
      "On the road _______",
      "Leader is _______",
      "My hero _______",
      "Begging is _______",
      "Health and riches _______",
      "Pakistan Army is _______",
      "His health _______",
      "When he saw beautiful _______",
      "The new generation _______",
      "He finally _______",
      "When he was happy _______",
      "A large portion of his time _______",
      "Best time of his life _______",
      "On seeing the dead _______"
    ]
  }
];

// ── 2. URDU SENTENCE COMPLETION TEST (SCT URDU) ─────────────────────────────
export const sctUrduSets: SctSet[] = [
  {
    id: "sct-urdu-01",
    title: "SCT Urdu Set 01 (Officer Leadership & Positive Resilience)",
    timeLimitMinutes: 6,
    sentences: [
      "میں نے ایک پورا دن _______",
      "اس نے میرے _______",
      "وہ ابھی تک _______",
      "چاند نکلنے کے بعد _______",
      "ایک فوجی اکثر _______",
      "ان کے درمیان ہر روز _______",
      "اس تکرار سے تنگ آکر _______",
      "رشتہ داروں کے ساتھ _______",
      "میرے اسکول میں _______",
      "سیر کو جاتے جاتے _______",
      "کالج میں داخل ہوتے ہی _______",
      "صبح کے وقت _______",
      "تنہائی کے لمحات میں _______",
      "موجودہ دور میں _______",
      "ایسے حالات ہوں تو _______",
      "گھر بتائے _______",
      "زندگی کی دوڑ میں _______",
      "کاروبار جمانے کے بہانے _______",
      "راہ چلتے لوگوں پر _______",
      "جب ڈر لگے تو _______",
      "کام کرتے کرتے _______",
      "وہ اپنی امی سے _______",
      "اس نے پریشانی کی _______",
      "جب وہ اداس _______",
      "میرے بس میں ہو تو _______",
      "وطن کی عظمت کے لیے _______"
    ]
  },
  {
    id: "sct-urdu-02",
    title: "SCT Urdu Set 02 (Decision Making & Steadfastness)",
    timeLimitMinutes: 6,
    sentences: [
      "جلدی میں اگر _______",
      "پوری کوشش کے باوجود _______",
      "موت کی سزا _______",
      "معافی مانگ کر _______",
      "ہزاروں خواہشات _______",
      "لیڈر بننے کے لیے _______",
      "روشن مستقبل کی خاطر _______",
      "ایٹم بم بنا کر _______",
      "زندگی کے علم _______",
      "دشمن کے ساتھ دوستی _______",
      "انتظار کرتے کرتے _______",
      "مشکل اوقات میں _______",
      "ملاقات کے لیے _______",
      "طاقت آزمانے کے لیے _______",
      "ڈاکٹر کو دیکھ کر _______",
      "کامیاب نہ ہونے پر _______",
      "بعض اوقات انسان _______",
      "خوشی کے لمحوں میں _______",
      "عورتوں کو چاہیے کہ _______",
      "اگر میں افسر ہوتا تو _______",
      "اس کی عادت ہے کہ _______",
      "بارش کے موسم میں _______",
      "ہر روز رات کے وقت _______",
      "مسلمان قوم _______",
      "نظر انداز کرنا _______",
      "اعتماد پیدا کرنے کے لیے _______"
    ]
  },
  {
    id: "sct-urdu-03",
    title: "SCT Urdu Set 03 (Moral Courage & Emotional Control)",
    timeLimitMinutes: 6,
    sentences: [
      "دھوکہ دینے کے لیے _______",
      "تعاون کی خاطر _______",
      "آج کل کے لڑکے _______",
      "معاشی حالت _______",
      "گیڈر کی زندگی _______",
      "تنہا رہ کر _______",
      "بہادر قومیں _______",
      "آسان کام کو _______",
      "موقع کو غنیمت جان کر _______",
      "زیادہ نرم رویہ _______",
      "اس کے استاد نے _______",
      "تنہائی سے تنگ آکر _______",
      "اس کی نرم دلی سے فائدہ اٹھا کر _______",
      "سچ بولتے بولتے _______",
      "آج کل بچے _______",
      "رحم حاصل _______",
      "باپ کے رویہ _______",
      "اس نے بڑے _______",
      "میری مشکل کا _______",
      "وہ چاہتا ہے کہ _______",
      "اپنی عزت بچانے کی خاطر _______",
      "وہ روزہ دار ہے لیکن کبھی _______",
      "لڑکوں کو استاد نے _______",
      "خوشی کے مارے اس نے _______",
      "میری ناکامی کی وجہ _______",
      "راستے میں چلتے ہوئے _______"
    ]
  },
  {
    id: "sct-urdu-04",
    title: "SCT Urdu Set 04 (National Responsibility & Dedication)",
    timeLimitMinutes: 6,
    sentences: [
      "شرم کے مارے _______",
      "اپنے جرم کا خیال آتے ہی _______",
      "کام کرتے وقت _______",
      "صفائی کی خاطر _______",
      "میری ماں نے _______",
      "بچپن میں اس نے _______",
      "اپنی بات منوانے کے لیے _______",
      "جونہی بارش شروع ہوئی _______",
      "رات کی تاریکی میں _______",
      "زندگی بھر اس نے _______",
      "میرے گھر والے _______",
      "اس کا جواب سن کر _______",
      "ناکامی کے بعد _______",
      "دشمن کو دیکھ کر _______",
      "اپنے دوست کے ساتھ _______",
      "افسر بننے کے لیے _______",
      "وہ بوڑھا ہو گیا لیکن _______",
      "غصے کے مارے _______",
      "ایسے حالات میں _______",
      "اس کی امید کے خلاف _______",
      "تنگدستی غالب آئی تو _______",
      "اس نے گھبرا کر _______",
      "مکان بنانے کے لیے اس نے _______",
      "ایک دن اس نے غلطی سے _______",
      "جب زور نہ چلا تو _______",
      "شام کے وقت _______"
    ]
  }
];

// ── 3. SITUATIONAL REACTION TEST (SRT) ──────────────────────────────────────
export const srtGuidelines = {
  title: "Important Points for Situation Reaction Test (SRT) at ISSB",
  points: [
    "Be brief and to the point. Give wholesome responses which cover all necessary aspects in concise language.",
    "Think as if it is actually happening in your daily life. Do not give artificial or purely bookish responses.",
    "Think of simple and obvious actions. Do not complicate the scenario for nothing.",
    "Do NOT be heroic / Tarzan / Batman / Rambo / Sultan Rahi. Be realistic and sensible as a modern military officer.",
    "Do not show wishful behavior. Be sharp, quick, show presence of mind, and utilize available ground resources.",
    "Respond directly to the situation; NEVER change the plot of the story.",
    "Act, don't react. E.g., instead of merely saying 'I will call the police and leave it to them', steer the situation to its logical conclusion.",
    "Avoid skipping questions! Skipping situations shows a lack of mental stamina and inability to handle stressful workloads.",
    "Avoid vague expressions like 'I will solve the problem' or 'I will inquire about the issue'—state the specific practical action you will take."
  ]
};

export const srtSituations: SrtItem[] = [
  // Solved Examples from Official Notes
  {
    id: 1,
    category: 'solved',
    situation: "While travelling in a train, he came to know that someone has picked his pocket. He...",
    solvedAnswer: "Alerts fellow passengers, carries out a quick coordinated check, and lodges an official report with railway railway security upon reaching the station."
  },
  {
    id: 2,
    category: 'solved',
    situation: "Due to financial difficulties, his parents find it difficult to give him further education. He...",
    solvedAnswer: "Takes up a respectful part-time job or tutoring during evenings, provides financial relief to his parents, and diligently maintains excellent academic competence."
  },
  {
    id: 3,
    category: 'solved',
    situation: "While he is waiting for a bus, a serious accident took place immediately in front of him. He...",
    solvedAnswer: "Quickly notes vehicle numbers, dials emergency services, renders first aid to injured victims, aids hospitalization, and informs their family relatives."
  },
  {
    id: 4,
    category: 'solved',
    situation: "He went on a mountain expedition which was a failure and one of his companions was seriously hurt in the attempt. He...",
    solvedAnswer: "Administers proper emergency care, analyzes logistical flaws, undergoes sustained tactical mountain climbing training, and successfully triumphs in the subsequent expedition."
  },
  {
    id: 5,
    category: 'solved',
    situation: "While travelling in a train, he found that his train ticket is lost. He...",
    solvedAnswer: "Thoroughly checks his pockets and luggage once more; upon not finding it, honestly informs the ticket examiner, explains the genuine facts, and complies with standard protocol."
  },
  {
    id: 6,
    category: 'solved',
    situation: "He is passing by a lake and notices a young boy drowning in deep water who does not know swimming. He...",
    solvedAnswer: "Immediately jumps into the water with a floating aid, raises an alarm, rescues the boy to the shore, performs CPR first aid, and arranges safe medical attention."
  },
  {
    id: 7,
    category: 'solved',
    situation: "He is passing by a railway line and notices that the iron fish plates have been removed. Only 15 minutes are left for the train to reach and the station is 1.5 km away. He...",
    solvedAnswer: "Runs immediately toward the approaching train direction waving a red cloth/signal to halt the driver safely, alerts the station master via mobile or staff, and prevents the catastrophe."
  },
  {
    id: 8,
    category: 'solved',
    situation: "He wants to join the Pakistan Army whereas his respectable father wants him to become a software engineer. He...",
    solvedAnswer: "Respectfully sits with his father, explains his patriotic passion and career honors in the Armed Forces, addresses all parental concerns with maturity, and happily earns their blessing."
  },
  {
    id: 9,
    category: 'solved',
    situation: "He is going to attend a critical official meeting and is already running late. Suddenly the road is blocked due to a major traffic jam. He...",
    solvedAnswer: "Inform his superior via quick phone call about the unforeseen bottleneck, secures his transport, takes an alternative fastest transit route, and successfully reaches the meeting."
  },
  {
    id: 10,
    category: 'solved',
    situation: "In a train journey at mid-night, suspicious sounds disturb your sleep. On waking up, you find someone trying to steal luggage through the open window. He...",
    solvedAnswer: "Immediately wakes up without panic, seizes the intruder firmly, raises an alarm to alert passengers, pulls the emergency brake cord, and hands the offender over to police."
  },
  // Past ISSB Experiences & High-Frequency SRTs
  { id: 11, category: 'past-experience', situation: "Your elder brother is unfortunately falling into immoral activities and bad company. What will you do?" },
  { id: 12, category: 'past-experience', situation: "You are going for a decisive career job interview; on your way you encounter an injured citizen lying bleeding on the roadside. What will you do?" },
  { id: 13, category: 'past-experience', situation: "You are working in an organization and a senior colleague persistently irritates and taunts you. Later you become a higher manager in another company and he is posted directly under you. How will you treat him?" },
  { id: 14, category: 'past-experience', situation: "You study with your friend in a university library where free stationery is provided. While leaving every day, your friend quietly steals two official pens in his pocket. What will you do?" },
  { id: 15, category: 'past-experience', situation: "You planned an excursion picnic with lifetime friends after years. Your father strictly refuses permission. Your friends suggest lying to your father that you are going for group study at a friend's house. What will you do?" },
  { id: 16, category: 'past-experience', situation: "A poor working woman has a critical medical emergency requiring 10 lac rupees. Her hard-working husband only possesses 4 lac rupees and is your close neighbor. What should be done?" },
  { id: 17, category: 'past-experience', situation: "You have been preparing in an ISSB coaching academy, knowingly that ISSB does not encourage tutoring. During indoor tests, the GTO specifically asks you in public if you attended an academy. What will be your exact answer?" },
  { id: 18, category: 'past-experience', situation: "You are a college cricket team member and have consistently gotten out at zero for 7 matches in a stretch. It is highly likely you will lose your team selection. What will you do?" },
  { id: 19, category: 'past-experience', situation: "In a gathering of lifetime intimate friends, they insist that you consume illicit drinks with them. You politely refuse, but they get angry and say if you refuse this comradeship test, they will break friendship forever. What will you do?" },
  { id: 20, category: 'past-experience', situation: "You have to go for vital operational patrolling duty in the field. Your designated driver develops high fever. You are not officially permitted to drive the security vehicle yourself and no backup driver is instantly available." },
  { id: 21, category: 'past-experience', situation: "You have to accomplish a high-priority operational task for Headquarters within two days. Suddenly you suffer a painful leg injury in an accident, yet your commander expects task fulfillment. What will you do?" },
  { id: 22, category: 'past-experience', situation: "Your younger brother is highly addicted to online gaming (PUBG) and fails to perform in school. When someone tells him to stop, he becomes deeply aggressive and angry. How will you reform him?" },
  { id: 23, category: 'past-experience', situation: "During annual exams, your supervisor teacher asks you to let another favored student copy your paper, threatening to grade you poorly if you refuse. What will be your stance?" },
  { id: 24, category: 'past-experience', situation: "While studying late night for final term exams, you observe four masked armed intruders entering your neighbor's house whispering 'let's finish in 15 minutes'. What is your immediate action?" },
  { id: 25, category: 'past-experience', situation: "You are driving your vehicle on a remote high-speed provincial motorway when suddenly your mechanical brakes fail completely. What steps will you execute instantly?" },
  { id: 26, category: 'past-experience', situation: "A capable student always stands first in class, but during midterms fell sick and cheated to secure top marks. You as a class prefect discover authentic evidence. What should be done?" },
  { id: 27, category: 'past-experience', situation: "You are praying Friday prayers in a random grand mosque where the speaker commences an intense provocative speech against another religious sect. What will be your conduct?" },
  { id: 28, category: 'past-experience', situation: "Your neighbors shouted for help during a late-night house robbery. You ran fiercely to rescue them and trapped the fleeing robber, only to discover under the mask that he is your own cousin/brother. What will you do?" },
  // Female Candidate Specific Situations & Guidelines
  { id: 29, category: 'female', situation: "It is the last wish of your deceased father that your sister's marriage takes place on the fixed date. However, the family faces severe unforeseen financial deficits. You will..." },
  { id: 30, category: 'female', situation: "While returning from late evening university laboratory work, you notice four suspicious roadside loafers attempting to harass a lonely girl walking ahead of you. You will..." },
  { id: 31, category: 'female', situation: "While travelling solo in your car on an intercity highway, armed bandits block the track and demand your valuables and vehicle keys at gunpoint. What is your reaction?" },
  { id: 32, category: 'female', situation: "You are actively serving in an Armed Forces commissioned role while your husband holds a bank managerial job in another city. Your frequent operational transfers cause family friction and he insists you resign your uniform. What will you do?" },
  { id: 33, category: 'female', situation: "Your superior officers at workplace are repeatedly issuing contradicting operational directives, causing staff confusion and unfair blame falling on your department. How will you resolve this?" },
  { id: 34, category: 'female', situation: "You achieved a highly competitive, prestigious job after immense struggles. However, your senior boss lacks ethical boundaries and repeatedly makes you uncomfortable during closed-door briefings. What will be your decisive course of action?" }
];

// ── 4. GROUP DISCUSSION (GD) & LECTURATE TOPICS (92 TOPICS) ─────────────────
export const gdAndLecturateTopics: GdTopic[] = [
  { id: 1, topic: "Kya Muslim mumalik k masail ka hal sirf Jihad hai?", category: "International / Strategic" },
  { id: 2, topic: "Kya humara media sirf gham aur sensation ki baatain nashr krta hai?", category: "Social / General" },
  { id: 3, topic: "Pakistan ko IMF ki madad leni chahye ya khud-inhesari apnaani chahye?", category: "National / Political" },
  { id: 4, topic: "Social Media k Nojawan nasal pe asraat (Fawaid aur Nuqsanat).", category: "Social / General" },
  { id: 5, topic: "Kya humain terrorism aur khof ki waja se safar krna chor dena chahye?", category: "National / Political" },
  { id: 6, topic: "Pakistan atomic power hone k bawjud maashi taur pe kamzor kyun hai?", category: "National / Political" },
  { id: 7, topic: "CPEC (China Pakistan Economic Corridor) Project k fawaid aur nuqsanat.", category: "International / Strategic" },
  { id: 8, topic: "Afghan Taliban Mujahideen hain ya regional security ke liye challenge?", category: "International / Strategic" },
  { id: 9, topic: "Hamare mulk main Rishwat (Bribery) ki wajoohat aur unka puka hal.", category: "Social / General" },
  { id: 10, topic: "Hamare mulk main Corruption ki wajoohat aur unka institutional hal.", category: "National / Political" },
  { id: 11, topic: "Kya Pakistan ko India main rehne wale Sikhon aur minorities ki madad krni chahye?", category: "International / Strategic" },
  { id: 12, topic: "Jeet zaroori hai, chahe uski qeemat kuch bhi ho? (Winning at all costs)", category: "Abstract / Philosophical" },
  { id: 13, topic: "Universities main daakhle k liey FSc marks ko tarjeeh deni chahye ya entry test ko?", category: "Social / General" },
  { id: 14, topic: "Pakistan se firqawariyat (Sectarianism) ko kese khatm kia ja sakta hai?", category: "National / Political" },
  { id: 15, topic: "Jang se bachna chahte ho to jung ki tayari kro! (Si vis pacem, para bellum)", category: "International / Strategic" },
  { id: 16, topic: "Pakistan main wasail (Resources) ki kami hai ya honest leadership ki?", category: "National / Political" },
  { id: 17, topic: "Kalabagh Dam kyun mukamal nahi ho paa raha? National consensus vs politics.", category: "National / Political" },
  { id: 18, topic: "Police k mehkmy (Police Department) ko kese behtr banaya ja skta hai?", category: "National / Political" },
  { id: 19, topic: "Makhloot taleemi nizam (Co-Education) k fawaid aur nuqsanat.", category: "Social / General" },
  { id: 20, topic: "Curriculum me youth character building aur health education honi chahye ya nahi?", category: "Social / General" },
  { id: 21, topic: "Mobile phone aaj k daur me zaroorat hai ya majboori?", category: "Social / General" },
  { id: 22, topic: "Kya madaris e deenia ko mainstream academic board ke sath jorhna chahye?", category: "National / Political" },
  { id: 23, topic: "National security k liye kinetic military operations sahi hain ya dialogue?", category: "National / Political" },
  { id: 24, topic: "Jamhooriyat (Democracy) behtr hai ya shariyat ka qanoon?", category: "National / Political" },
  { id: 25, topic: "Kia media thrilling aur breaking news dene ki koshish me haqeeqat bhol jata hai?", category: "Social / General" },
  { id: 26, topic: "Co-education personality grooming ke liye behtr hai ya separate institutions?", category: "Social / General" },
  { id: 27, topic: "Kia Armed Forces k operations border defense k sath internal stability la rhe hain?", category: "National / Political" },
  { id: 28, topic: "Kia Pakistan taraki (Progress) ki rah par gamzan hai ya ruka hua hai?", category: "National / Political" },
  { id: 29, topic: "Governance ke liye system behtar hey ya leadership ka character?", category: "Abstract / Philosophical" },
  { id: 30, topic: "Pak-Afghan talukat kese permanent peace aur trade k liye behtr bnaye ja sakte hain?", category: "International / Strategic" },
  { id: 31, topic: "Regional conflicts me foreign intervention peace lati hai ya instability?", category: "International / Strategic" },
  { id: 32, topic: "Pakistan IMF k structural loan k baghair apna running expense chal sakta hai?", category: "National / Political" },
  { id: 33, topic: "Courts ghareebon ko timely insaaf (Justice) de rahe hain ya system sluggish hai?", category: "National / Political" },
  { id: 34, topic: "Jang ki halat main pre-emptive deterrence doctrine kitna zaroori hai?", category: "International / Strategic" },
  { id: 35, topic: "Kia hum bajaye iklaaqi baaton ke amali taur pe imandar qoum hain?", category: "Social / General" },
  { id: 36, topic: "State challenging elements k sath muzakiraat hone chahyen ya decisive operation?", category: "National / Political" },
  { id: 37, topic: "Bachon ko academy/tuition parhana lazmi ban chuka hai ya school kafi hai?", category: "Social / General" },
  { id: 38, topic: "Basant aur cultural festivals ko strict civic regulations ke sath hona chahye ya nahi?", category: "Social / General" },
  { id: 39, topic: "Pakistan ka adalti nizam (Judicial System) reforms chahta hai ya enforcement?", category: "National / Political" },
  { id: 40, topic: "Duniya bhar main Islamophobia aur extremism ka muqabla intelligent media se kese ho?", category: "International / Strategic" },
  { id: 41, topic: "Kya school aur colleges main cellphone completely allow hona chahye ya ban?", category: "Social / General" },
  { id: 42, topic: "Kya nai artificial intelligence aur technology se muashre main bigaar paida ho raha hai?", category: "Social / General" },
  { id: 43, topic: "Kya ghareeb banda aaj kal k inflation k dour main honest mahnat se uper ja sakta hai?", category: "Social / General" },
  { id: 44, topic: "Kya jamhooriat (Democracy) Pakistan k tamam institutional masail ka hal hai?", category: "National / Political" },
  { id: 45, topic: "Kya Islamic taleem k sath sath comparative global philosophy ko bhi parhna chahye?", category: "Abstract / Philosophical" },
  { id: 46, topic: "Kya Auraton ka professional fields me aala taleem hasil krna mulk ke liye faida-mand hai?", category: "Social / General" },
  { id: 47, topic: "Kya bijli aur energy crisis ki zimedar hukoomat hai ya awaami chori/wasting?", category: "National / Political" },
  { id: 48, topic: "Kya computer gaming outdoor sports se logon ko door kar ke physical stamina gira raha hai?", category: "Social / General" },
  { id: 49, topic: "Kya youth platforms nojwano ki creative salahiyaton ko ujagar karny k liye acha shola hain?", category: "Social / General" },
  { id: 50, topic: "Kya masla e Kashmir (Kashmir Dispute) ka hal UN diplomacy hai ya decisive jung?", category: "International / Strategic" },
  { id: 51, topic: "Kya mushkil k waqt jaan ya izzat bachane k liye jhoot ka sahara lia ja sakta hai?", category: "Abstract / Philosophical" },
  { id: 52, topic: "Kya humara muashra hamsayeon (Neighbors) k huqooq puray kr raha hai?", category: "Social / General" },
  { id: 53, topic: "Kya foreign dramas (like Turkish historical series) humare culture ki ikasi karty hain?", category: "Social / General" },
  { id: 54, topic: "Pakistan ka sab se bara masla kya hai? (Education, Economy, Justice, or Corruption)", category: "National / Political" },
  { id: 55, topic: "Achi aur sakoon wali zindagi guzarny k liye sab se zaroori cheez kya hai?", category: "Abstract / Philosophical" },
  { id: 56, topic: "Zindagi ka bharpoor maza lena chahye ya future k liye sacrifices krni chahye?", category: "Abstract / Philosophical" },
  { id: 57, topic: "Jang aur muhabat main kya waqaii sab kuch jaiz hai? (All is fair in love and war)", category: "Abstract / Philosophical" },
  { id: 58, topic: "Kya larkian academic consistency aur managerial roles me larkon se ziada behtar hoti hain?", category: "Social / General" },
  { id: 59, topic: "Kya chalaki aur hoshyari se har kam nikala ja sakta hai ya imandari jeet-ti hai?", category: "Abstract / Philosophical" },
  { id: 60, topic: "Zameen, zan aur daulat (Land, Women, Wealth): kya shuru se hi taqat ka sareshma rahe hain?", category: "Abstract / Philosophical" },
  { id: 61, topic: "Makhloot nizam-e-taleem faidamand academic competition hai ya sirf western fashion?", category: "Social / General" },
  { id: 62, topic: "Hostel ki self-reliant zindagi behtr hoti hai ya ghar ki comfort zone?", category: "Social / General" },
  { id: 63, topic: "Geo-strategic Importance of Pakistan's location in South & Central Asia.", category: "International / Strategic" },
  { id: 64, topic: "Mehngai (Inflation) kaise khatam ki ja sakti hai? Productivity vs Import controls.", category: "National / Political" },
  { id: 65, topic: "Kya astrology / stars humari real operational life par asar andaaz hoty hain?", category: "Abstract / Philosophical" },
  { id: 66, topic: "Traffic discipline aur public transport safety ko rigorous laws se kese nafiz kiya jaye?", category: "Social / General" },
  { id: 67, topic: "Auraton k liye national sports aur outdoor athletics participation kitni jaiz aur zaroori hai?", category: "Social / General" },
  { id: 68, topic: "Madrasay ka nisab (Syllabus) kia hona chahye taakhe modern professional graduate banay?", category: "National / Political" },
  { id: 69, topic: "Hijab aur cultural modest dressing se professional woman ka confidence barhta hai ya nahi?", category: "Social / General" },
  { id: 70, topic: "Kya humain aala taleem k liey mulk se bahir (Brain Drain) jana chahye ya watan me rehna chahye?", category: "National / Political" },
  { id: 71, topic: "Kya acha libas aur outwardly presentation achi shakhsiyat ki pehchan hai?", category: "Abstract / Philosophical" },
  { id: 72, topic: "Modern relationships vs Traditional family commitment in youth mental health.", category: "Social / General" },
  { id: 73, topic: "Kya shaadi (Marriage) aik muasharti jaal hai ya stabilizing social obligation?", category: "Abstract / Philosophical" },
  { id: 74, topic: "Pakistan main international sports aur domestic athletics ka golden era kese wapis aa sakta hai?", category: "Social / General" },
  { id: 75, topic: "Kya humare mulk main aala taleem aik profitable commercial business ban chuki hai?", category: "Social / General" },
  { id: 76, topic: "Kya Islamic banking humare mulk main genuine Riba-free financial model nafiz kar rahi hai?", category: "National / Political" },
  { id: 77, topic: "Kya mulazmat pasha (working) khwateen ko workplace me mard ki ajaara dari ka samna karna parta hai?", category: "Social / General" },
  { id: 78, topic: "Kya commercial muqabla e husn (Beauty Pageants) ka ineqaad aurat ki tazleel hai?", category: "Social / General" },
  { id: 79, topic: "National achievement symbols waqaii youth ke liye mashal-e-rah (beacons of hope) hote hain?", category: "Social / General" },
  { id: 80, topic: "Kya bachon par sakhti aur punishment unki creative zehni salahiyaton ko maand krti hai?", category: "Social / General" },
  { id: 81, topic: "Agar aap institution k principal / chief hote to kya fundamental islehaat nafiz karte?", category: "Abstract / Philosophical" },
  { id: 82, topic: "Kya taleem ka mayar buland krne k liey practical technological lab integration zaroori hai?", category: "Social / General" },
  { id: 83, topic: "Khwateen behtr financial organizers aur planners hain ya mard?", category: "Social / General" },
  { id: 84, topic: "Kya mobile phone aur internet ka be-ja istemaal ikhlaaqi buraiyon ka baais hai?", category: "Social / General" },
  { id: 85, topic: "Kya asool (Rules) torne k liey hi bnaye jate hain ya organizational integrity ke liye?", category: "Abstract / Philosophical" },
  { id: 86, topic: "Kya nojawano ko apna career khud muntakhib krna chahye ya waliden ki marzi se?", category: "Social / General" },
  { id: 87, topic: "Pakistan aur Saudi Arabia / Middle East k strategic taluqaat mazeed behtr kese ho sakte hain?", category: "International / Strategic" },
  { id: 88, topic: "Kya aadmi apni sohbat (company of friends) se pehchana jata hai? Discuss.", category: "Abstract / Philosophical" },
  { id: 89, topic: "Does hard work beat talent when talent doesn't work hard? Discuss with examples.", category: "Abstract / Philosophical" },
  { id: 90, topic: "Musalman angrezon aur developed nations k muqable science ijadaat main kyun peeche hain?", category: "International / Strategic" },
  { id: 91, topic: "Kya qatal ka badla qatal (Capital Punishment) strict deterence ke liye hona chahye?", category: "National / Political" },
  { id: 92, topic: "Kya ghairat k naam pe qatal (Honor Killing) kisi bhi qanooni ya religious standard me jaiz hai?", category: "Social / General" }
];

// ── 5. ARMED FORCES EQUIVALENT RANKS (ARMY, NAVY, AIR FORCE) ────────────────
export const militaryEquivalentRanks: RankComparison[] = [
  { navy: "Midshipman", army: "2nd Lieutenant (Gentleman Cadet)", airForce: "Pilot Officer", stars: "Commissioned Officer Entry" },
  { navy: "Sub Lieutenant", army: "Lieutenant", airForce: "Flying Officer", stars: "Two Stars / 1 Strip" },
  { navy: "Lieutenant (BN)", army: "Captain", airForce: "Flight Lieutenant", stars: "Three Stars / 2 Strips" },
  { navy: "Lieutenant Commander", army: "Major", airForce: "Squadron Leader", stars: "Crescent & Star" },
  { navy: "Commander", army: "Lieutenant Colonel", airForce: "Wing Commander", stars: "Crescent & Star with 1 Star" },
  { navy: "Captain (PN)", army: "Colonel", airForce: "Group Captain", stars: "Crescent & Star with 2 Stars" },
  { navy: "Commodore", army: "Brigadier", airForce: "Air Commodore", stars: "One Star Officer (Crescent, Star & 3 Stars)" },
  { navy: "Rear Admiral", army: "Major General", airForce: "Air Vice Marshal", stars: "Two Star Officer (★★)" },
  { navy: "Vice Admiral", army: "Lieutenant General", airForce: "Air Marshal", stars: "Three Star Officer (★★★)" },
  { navy: "Admiral (CN)", army: "General (COAS/CJCSC)", airForce: "Air Chief Marshal (CAS)", stars: "Four Star Officer (★★★★)" }
];

// Original independent practice expansion — not official or leaked papers.
sctEnglishSets.push(...[
  {
    "id": "sct-eng-05",
    "title": "SCT English Set 05 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When my plan failed _______",
      "An unexpected visitor _______",
      "The promise I made _______",
      "At a difficult meeting _______",
      "My greatest concern _______",
      "A person I admire _______",
      "When two friends disagreed _______",
      "Before accepting advice _______",
      "A mistake at work _______",
      "People often misunderstand _______",
      "I find it difficult to _______",
      "The best use of time _______",
      "When nobody volunteers _______",
      "A useful lesson from school _______",
      "If I cannot finish _______",
      "An unfair decision _______",
      "My reaction to criticism _______",
      "At the end of a tiring day _______",
      "I respect people who _______",
      "An opportunity I missed _______",
      "When a younger person asks _______",
      "My first responsibility _______",
      "When things become uncertain _______",
      "I feel confident when _______",
      "A decision I regret _______",
      "The next step in my life _______"
    ]
  },
  {
    "id": "sct-eng-06",
    "title": "SCT English Set 06 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "My neighbour needed _______",
      "When I lost an argument _______",
      "The pressure of expectations _______",
      "A friend who changed _______",
      "When I am alone _______",
      "The value of patience _______",
      "If the rules are unclear _______",
      "At a new workplace _______",
      "The first sign of trouble _______",
      "I have learned to accept _______",
      "When I hear a rumour _______",
      "My response to delay _______",
      "If the team is divided _______",
      "During a shortage _______",
      "A useful habit _______",
      "What worries me most _______",
      "After receiving praise _______",
      "When a person is excluded _______",
      "An error I noticed _______",
      "If I have limited money _______",
      "A challenge I welcomed _______",
      "When someone disagrees politely _______",
      "I usually avoid _______",
      "At an important interview _______",
      "My family expects _______",
      "A responsibility I enjoy _______"
    ]
  },
  {
    "id": "sct-eng-07",
    "title": "SCT English Set 07 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When a senior corrects me _______",
      "I was surprised by _______",
      "A disagreement at home _______",
      "My reaction when ignored _______",
      "The hardest thing to admit _______",
      "A day without technology _______",
      "I would improve _______",
      "When the result is delayed _______",
      "After making a promise _______",
      "Someone who needs encouragement _______",
      "A time I felt proud _______",
      "An unfamiliar assignment _______",
      "When an angry person approaches _______",
      "The benefit of a routine _______",
      "When I receive bad news _______",
      "A decision under pressure _______",
      "If a classmate cheats _______",
      "My opinion about competition _______",
      "I feel uncomfortable when _______",
      "If a deadline changes _______",
      "A useful skill I lack _______",
      "When I must ask for help _______",
      "The effort nobody sees _______",
      "When my opinion is wrong _______",
      "An honest conversation _______",
      "What I want to learn _______"
    ]
  },
  {
    "id": "sct-eng-08",
    "title": "SCT English Set 08 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "At a crowded station _______",
      "When the lights went out _______",
      "A person who kept waiting _______",
      "The project was rejected because _______",
      "If a friend breaks a promise _______",
      "My reaction to silence _______",
      "When I face a new rule _______",
      "I sometimes forget _______",
      "When a team wins _______",
      "An important lesson from failure _______",
      "A difficult choice between _______",
      "When plans change suddenly _______",
      "The quality I lack _______",
      "I trust myself when _______",
      "A sudden expense _______",
      "When younger students struggle _______",
      "Before judging someone _______",
      "I would apologize if _______",
      "An old habit I changed _______",
      "The reason I study _______",
      "When a stranger asks for directions _______",
      "The fear of being wrong _______",
      "A goal I have postponed _______",
      "If my efforts are unnoticed _______",
      "At the first sign of conflict _______",
      "The kind of leader I respect _______"
    ]
  },
  {
    "id": "sct-eng-09",
    "title": "SCT English Set 09 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When my idea is rejected _______",
      "An uncomfortable truth _______",
      "I wish I had _______",
      "A responsibility shared by _______",
      "When I see someone isolated _______",
      "If I have no clear answer _______",
      "Before borrowing something _______",
      "In a difficult conversation _______",
      "My approach to an unknown task _______",
      "A deadline that I missed _______",
      "When I am misunderstood _______",
      "The value of an honest mistake _______",
      "After losing something important _______",
      "At a family gathering _______",
      "A friend with a different opinion _______",
      "If I am given more authority _______",
      "When the queue is long _______",
      "A subject I disliked _______",
      "My response to jealousy _______",
      "When I forget instructions _______",
      "I believe friendship requires _______",
      "The hardest part of change _______",
      "When a person needs space _______",
      "A recent improvement in myself _______",
      "If a plan seems unsafe _______",
      "I often think about _______"
    ]
  },
  {
    "id": "sct-eng-10",
    "title": "SCT English Set 10 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "During a group activity _______",
      "When my effort is questioned _______",
      "A helpful stranger _______",
      "The reason I feel anxious _______",
      "A task nobody wants _______",
      "If my mentor is unavailable _______",
      "When money becomes tight _______",
      "An awkward apology _______",
      "A person who listens _______",
      "I once changed my mind about _______",
      "When I need to rest _______",
      "The consequences of haste _______",
      "I feel responsible for _______",
      "A conversation I would like to have _______",
      "If someone mocks my work _______",
      "When I cannot control a situation _______",
      "What I dislike in myself _______",
      "A goal worth working for _______",
      "When a rule seems unfair _______",
      "I value independence because _______",
      "A small act of courage _______",
      "Before a long journey _______",
      "When a teammate gets credit _______",
      "I am willing to reconsider _______",
      "The most useful feedback _______",
      "An example of kindness _______"
    ]
  },
  {
    "id": "sct-eng-11",
    "title": "SCT English Set 11 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When a friend is disappointed _______",
      "A disagreement about money _______",
      "Before I take a risk _______",
      "My plans for the future _______",
      "A time I felt uncertain _______",
      "When a class is cancelled _______",
      "A person who challenges me _______",
      "My reaction to unexpected praise _______",
      "If I have only one chance _______",
      "The most difficult request _______",
      "I would like others to know _______",
      "When I am responsible for a group _______",
      "If someone forgets their duty _______",
      "The meaning of loyalty _______",
      "A change I did not welcome _______",
      "When I have to wait _______",
      "My reaction to a broken plan _______",
      "When my family disagrees _______",
      "A moment of embarrassment _______",
      "I prefer to work with _______",
      "A problem I cannot solve alone _______",
      "I am motivated by _______",
      "When a decision affects others _______",
      "If I receive contradictory advice _______",
      "The value of asking questions _______",
      "A lesson I learned recently _______"
    ]
  },
  {
    "id": "sct-eng-12",
    "title": "SCT English Set 12 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "At a new training centre _______",
      "A friend's secret _______",
      "When a stranger is rude _______",
      "My most difficult subject _______",
      "If an important item is lost _______",
      "When I cannot sleep before an exam _______",
      "An example of fairness _______",
      "I was disappointed when _______",
      "An invitation I refused _______",
      "If my team has insufficient resources _______",
      "When others work faster _______",
      "A warning I should have noticed _______",
      "When I need to say no _______",
      "I value my parents' advice when _______",
      "A time I helped without being asked _______",
      "What makes me impatient _______",
      "A disagreement with a teacher _______",
      "I find it rewarding to _______",
      "When the situation is unclear _______",
      "A decision I made too quickly _______",
      "If my friend succeeds before me _______",
      "The effect of a careless word _______",
      "When I am responsible for money _______",
      "My approach to feedback _______",
      "A place I would like to visit _______",
      "What I could do differently _______"
    ]
  },
  {
    "id": "sct-eng-13",
    "title": "SCT English Set 13 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "A problem in my community _______",
      "I find it easy to _______",
      "When I make a new friend _______",
      "A time I needed courage _______",
      "The work I enjoy most _______",
      "If I am asked to compromise _______",
      "An unexpected responsibility _______",
      "When I cannot meet a target _______",
      "My feelings about rejection _______",
      "When I see someone struggling _______",
      "The pressure of a public speech _______",
      "A rule I would question _______",
      "When an older person needs assistance _______",
      "My reaction to a sudden change _______",
      "If my friend borrows money _______",
      "A person I would like to thank _______",
      "A habit that holds me back _______",
      "When I hear an unfair accusation _______",
      "I consider myself reliable when _______",
      "An important skill for teamwork _______",
      "If I need to correct a mistake _______",
      "What I learned from a rival _______",
      "My response to a lack of recognition _______",
      "When I have too many commitments _______",
      "The difference between courage and haste _______",
      "A challenge in my daily life _______"
    ]
  },
  {
    "id": "sct-eng-14",
    "title": "SCT English Set 14 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When my confidence decreases _______",
      "A difficult truth about myself _______",
      "What makes a promise meaningful _______",
      "A time I felt left out _______",
      "If a younger sibling disagrees _______",
      "A decision that affected my friends _______",
      "When I must share limited resources _______",
      "A morning when I was late _______",
      "A useful way to manage worry _______",
      "If I notice a safety hazard _______",
      "The kind of criticism I find helpful _______",
      "When a person takes credit _______",
      "I feel hopeful because _______",
      "My reaction to an apology _______",
      "If I have to give bad news _______",
      "A challenge that requires patience _______",
      "The reason I respect discipline _______",
      "When my work is incomplete _______",
      "I feel frustrated when _______",
      "A hobby that teaches me _______",
      "An experience I would repeat _______",
      "When I cannot find the right words _______",
      "A decision I am afraid to make _______",
      "My response to a disappointed parent _______",
      "The best way to settle disagreement _______",
      "What I would change about my routine _______"
    ]
  },
  {
    "id": "sct-eng-15",
    "title": "SCT English Set 15 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "If I must choose between two duties _______",
      "The first thing I notice in a group _______",
      "When someone refuses my help _______",
      "The most surprising thing about learning _______",
      "A task that requires concentration _______",
      "My relationship with competition _______",
      "A disagreement that taught me _______",
      "If I discover a forgotten deadline _______",
      "A moment I wished to be alone _______",
      "When my opinion is unpopular _______",
      "Before blaming someone _______",
      "A person who inspires trust _______",
      "When a team loses its direction _______",
      "The consequences of an empty promise _______",
      "I sometimes struggle with _______",
      "What I would do with extra time _______",
      "An unexpected compliment _______",
      "A time I had to be patient _______",
      "When friends depend on me _______",
      "The meaning of personal progress _______",
      "If I am offered an unfair advantage _______",
      "My reaction to a long wait _______",
      "A fear I have gradually overcome _______",
      "When I need to balance rest and duty _______",
      "The most important thing in a difficult choice _______",
      "A new responsibility I would accept _______"
    ]
  },
  {
    "id": "sct-eng-16",
    "title": "SCT English Set 16 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "When an old plan no longer works _______",
      "I am proud of _______",
      "If a stranger criticizes me _______",
      "A time my assumptions changed _______",
      "When a task has no clear leader _______",
      "The most difficult lesson at school _______",
      "My feeling when someone is disappointed _______",
      "If I am given a second chance _______",
      "A responsibility that surprised me _______",
      "The way I respond to pressure _______",
      "When I cannot keep a promise _______",
      "A good example of cooperation _______",
      "The weakness I want to improve _______",
      "Before entering an unfamiliar place _______",
      "A problem that needs imagination _______",
      "When a friend asks for honest advice _______",
      "An opportunity to make amends _______",
      "If people misunderstand my intention _______",
      "The difference between authority and respect _______",
      "A time I felt uncertain about the future _______",
      "My responsibility towards the community _______",
      "When an effort is not successful _______",
      "A skill I would practice daily _______",
      "When someone disagrees with my values _______",
      "An experience that changed my priorities _______",
      "I would like to be remembered for _______"
    ]
  }
])
sctUrduSets.push(...[
  {
    "id": "sct-urdu-05",
    "title": "SCT Urdu Set 05 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "جب میری منصوبہ بندی ناکام ہو _______",
      "ایک اجنبی کی مدد _______",
      "میرا سب سے بڑا خدشہ _______",
      "دو دوستوں کے اختلاف پر _______",
      "اپنی غلطی ماننے کے بعد _______",
      "مشکل گفتگو کے دوران _______",
      "وقت کی قدر _______",
      "جب کوئی میری بات نہ سنے _______",
      "ایک نیا کام سیکھتے ہوئے _______",
      "میں تنقید کو _______",
      "اگر وعدہ پورا نہ ہو _______",
      "گھر کے مشکل حالات میں _______",
      "کامیابی ملنے پر _______",
      "کسی کی پریشانی دیکھ کر _______",
      "میرے استاد کی نصیحت _______",
      "ناانصافی کے سامنے _______",
      "اگر وقت کم ہو _______",
      "جب ٹیم میں اختلاف ہو _______",
      "میں اپنی کمزوری _______",
      "میری پسندیدہ عادت _______",
      "غیر متوقع خبر پر _______",
      "کسی کی رائے سے اختلاف _______",
      "میرا اگلا مقصد _______",
      "جب کوئی مدد مانگے _______",
      "مشکل فیصلے سے پہلے _______",
      "اپنے مستقبل کے بارے میں _______"
    ]
  },
  {
    "id": "sct-urdu-06",
    "title": "SCT Urdu Set 06 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "جب دوست وعدہ بھول جائے _______",
      "خاندان کی توقعات _______",
      "میرے لیے انتظار _______",
      "اپنی رائے بدلنے پر _______",
      "غصے کے دوران _______",
      "اگر پیسے کم پڑ جائیں _______",
      "نئی جگہ پہ پہنچ کر _______",
      "کسی کی کامیابی دیکھ کر _______",
      "میں کبھی کبھی _______",
      "غلط فہمی دور کرنے کے لیے _______",
      "شکست کے بعد _______",
      "ایک مشکل سوال _______",
      "کسی کا اعتماد ٹوٹنے پر _______",
      "جب کوئی خاموش ہو جائے _______",
      "تنہائی میں مجھے _______",
      "میں اپنی ناکامی سے _______",
      "کم وسائل کے باوجود _______",
      "جب کسی کو موقع نہ ملے _______",
      "میری سب سے بڑی طاقت _______",
      "اگر ہدایت واضح نہ ہو _______",
      "مجھے شرمندگی تب ہوتی ہے _______",
      "اپنے وقت کو بہتر بنانے کے لیے _______",
      "کسی کی ناراضی پر _______",
      "نئے ماحول میں _______",
      "میرے نزدیک احترام _______",
      "ایک ایسا کام جس سے میں _______"
    ]
  },
  {
    "id": "sct-urdu-07",
    "title": "SCT Urdu Set 07 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "استاد کی سرزنش پر _______",
      "غیر متوقع کامیابی _______",
      "اگر گھر میں اختلاف ہو _______",
      "جب میری بات غلط نکلے _______",
      "ایمانداری کا تقاضا _______",
      "اگر امتحان ملتوی ہو جائے _______",
      "اپنے دوست کو سمجھانے کے لیے _______",
      "مجھے تشویش تب ہوتی ہے _______",
      "کسی کی غلطی معلوم ہو _______",
      "میری پسندیدہ ذمہ داری _______",
      "دوسروں کی تعریف سن کر _______",
      "اگر کوئی مجھے نظر انداز کرے _______",
      "کسی پریشان بچے کو دیکھ کر _______",
      "جب کام ادھورا رہ جائے _______",
      "میری رائے میں مقابلہ _______",
      "تنقید سننے کے بعد _______",
      "کسی سے معافی مانگ کر _______",
      "میری زندگی کا اہم سبق _______",
      "جب دوست مدد نہ کر سکے _______",
      "محدود وقت میں _______",
      "ایک ایسا خوف جس پر _______",
      "اگر میری تجویز مسترد ہو _______",
      "اپنے معمول میں تبدیلی _______",
      "جب لوگ مجھ پر بھروسا کریں _______",
      "نئی ذمہ داری ملنے پر _______",
      "غیر یقینی حالات میں _______"
    ]
  },
  {
    "id": "sct-urdu-08",
    "title": "SCT Urdu Set 08 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "ایک ضروری چیز کھو جائے تو _______",
      "جب بجلی چلی جائے _______",
      "بچپن کی ایک یاد _______",
      "میرے نزدیک صبر _______",
      "اگر کوئی وعدہ توڑ دے _______",
      "خاموشی کے وقت _______",
      "جب اصول سمجھ نہ آئے _______",
      "میں اکثر بھول جاتا ہوں _______",
      "ٹیم کی جیت پر _______",
      "ناکامی کا فائدہ _______",
      "دو مشکل راستوں میں _______",
      "جب منصوبہ بدل جائے _______",
      "اپنی شخصیت میں _______",
      "مجھے خود پر بھروسا تب _______",
      "اچانک خرچ بڑھ جائے تو _______",
      "کسی طالب علم کی مشکل _______",
      "رائے قائم کرنے سے پہلے _______",
      "معافی کی ضرورت تب _______",
      "میری ایک پرانی عادت _______",
      "تعلیم کا مقصد _______",
      "راستہ پوچھنے والے کو _______",
      "غلطی کے خوف سے _______",
      "ایک ادھورا خواب _______",
      "اگر میری محنت نظر نہ آئے _______",
      "جھگڑے کی ابتدا میں _______",
      "اچھا رہنما وہ _______"
    ]
  },
  {
    "id": "sct-urdu-09",
    "title": "SCT Urdu Set 09 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "میری تجویز رد ہونے پر _______",
      "ایک تلخ حقیقت _______",
      "مجھے افسوس ہے کہ _______",
      "مشترکہ ذمہ داری _______",
      "تنہا شخص کو دیکھ کر _______",
      "اگر جواب معلوم نہ ہو _______",
      "چیز ادھار لینے سے پہلے _______",
      "مشکل بات کرتے ہوئے _______",
      "انجان کام کے آغاز پر _______",
      "وقت پر نہ پہنچنے کی صورت میں _______",
      "جب مجھے غلط سمجھا جائے _______",
      "سچی غلطی سے _______",
      "ایک اہم نقصان کے بعد _______",
      "خاندانی محفل میں _______",
      "مختلف رائے والا دوست _______",
      "زیادہ اختیار ملنے پر _______",
      "لمبی قطار میں _______",
      "ایک ناپسندیدہ مضمون _______",
      "حسد محسوس ہونے پر _______",
      "ہدایت بھول جانے پر _______",
      "دوستی کی بنیاد _______",
      "تبدیلی کا مشکل پہلو _______",
      "جب کسی کو تنہائی چاہیے _______",
      "میری حالیہ بہتری _______",
      "غیر محفوظ کام دیکھ کر _______",
      "میں اکثر سوچتا ہوں _______"
    ]
  },
  {
    "id": "sct-urdu-10",
    "title": "SCT Urdu Set 10 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "گروہی سرگرمی میں _______",
      "جب میری محنت پر سوال اٹھے _______",
      "ایک مددگار اجنبی _______",
      "پریشانی کی وجہ _______",
      "وہ کام جسے کوئی نہ چاہے _______",
      "رہنمائی نہ ملنے پر _______",
      "خرچ بڑھنے کی صورت میں _______",
      "معذرت کرتے وقت _______",
      "غور سے سننے والا شخص _______",
      "میں نے اپنی رائے بدلی جب _______",
      "آرام کی ضرورت پر _______",
      "جلد بازی کا نتیجہ _______",
      "میں خود کو ذمہ دار سمجھتا ہوں _______",
      "ایک ضروری گفتگو _______",
      "اگر مذاق اڑایا جائے _______",
      "جب حالات میرے قابو میں نہ ہوں _______",
      "مجھے اپنی یہ بات پسند نہیں _______",
      "ایک قابل قدر مقصد _______",
      "جب اصول غیر منصفانہ لگے _______",
      "خود مختاری کی اہمیت _______",
      "حوصلے کی ایک مثال _______",
      "لمبے سفر سے پہلے _______",
      "ساتھی کو تعریف ملنے پر _______",
      "دوبارہ غور کرنے کی وجہ _______",
      "مفید مشورہ _______",
      "مہربانی کی مثال _______"
    ]
  },
  {
    "id": "sct-urdu-11",
    "title": "SCT Urdu Set 11 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "دوست کی مایوسی پر _______",
      "رقم کے معاملے میں اختلاف _______",
      "خطرہ مول لینے سے پہلے _______",
      "مستقبل کے منصوبے _______",
      "جب مجھے یقین نہ ہو _______",
      "کلاس منسوخ ہونے پر _______",
      "میری سوچ کو چیلنج کرنے والا _______",
      "اچانک تعریف پر _______",
      "اگر صرف ایک موقع ہو _______",
      "ایک مشکل درخواست _______",
      "میں چاہتا ہوں کہ لوگ _______",
      "گروہ کی ذمہ داری ملے تو _______",
      "اگر کوئی اپنا فرض بھول جائے _______",
      "وفاداری کا مطلب _______",
      "ایک ناپسندیدہ تبدیلی _______",
      "لمبا انتظار کرتے ہوئے _______",
      "منصوبہ ٹوٹنے پر _______",
      "گھر والوں کی مختلف رائے _______",
      "شرمندگی کا لمحہ _______",
      "مجھے تعاون پسند ہے جب _______",
      "اکیلے حل نہ ہونے والا مسئلہ _______",
      "میری حوصلہ افزائی _______",
      "دوسروں پر اثر انداز فیصلہ _______",
      "متضاد مشوروں کے بعد _______",
      "سوال پوچھنے کا فائدہ _______",
      "حالیہ سبق _______"
    ]
  },
  {
    "id": "sct-urdu-12",
    "title": "SCT Urdu Set 12 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "نئے تربیتی مرکز میں _______",
      "دوست کی راز داری _______",
      "اجنبی کی بدتمیزی پر _______",
      "میرا مشکل ترین مضمون _______",
      "ضروری سامان گم ہونے پر _______",
      "امتحان سے پہلے بے چینی _______",
      "انصاف کی مثال _______",
      "میں مایوس ہوا جب _______",
      "دعوت مسترد کرنے پر _______",
      "وسائل کم ہوں تو _______",
      "دوسروں کی تیز رفتاری دیکھ کر _______",
      "وہ تنبیہ جسے میں _______",
      "انکار کرنے کی ضرورت _______",
      "والدین کے مشورے کی اہمیت _______",
      "بغیر کہے مدد کرنے پر _______",
      "میری بے صبری کی وجہ _______",
      "استاد کی مختلف رائے _______",
      "مجھے خوشی ہوتی ہے جب _______",
      "حالات واضح نہ ہوں تو _______",
      "جلدی میں فیصلہ کرنے پر _______",
      "دوست پہلے کامیاب ہو تو _______",
      "لاپرواہ لفظ کا اثر _______",
      "رقم کی ذمہ داری ملے تو _______",
      "رائے سن کر _______",
      "ایک جگہ جہاں میں جانا چاہوں _______",
      "میں آئندہ مختلف طریقے سے _______"
    ]
  },
  {
    "id": "sct-urdu-13",
    "title": "SCT Urdu Set 13 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "میرے محلے کا ایک مسئلہ _______",
      "میرے لیے آسان کام _______",
      "نئی دوستی میں _______",
      "حوصلے کی ضرورت تب _______",
      "مجھے سب سے پسندیدہ کام _______",
      "سمجھوتہ کرنے کی صورت میں _______",
      "اچانک ذمہ داری ملے تو _______",
      "مقررہ ہدف پورا نہ ہونے پر _______",
      "مسترد ہونے کا احساس _______",
      "کسی کو مشکل میں دیکھ کر _______",
      "تقریر سے پہلے _______",
      "ایک اصول جس پر میں سوال _______",
      "بزرگ کی مدد کرتے وقت _______",
      "اچانک تبدیلی _______",
      "دوست قرض مانگے تو _______",
      "جس شخص کا شکر گزار ہوں _______",
      "ایک رکاوٹ بننے والی عادت _______",
      "غلط الزام سن کر _______",
      "میری قابل اعتماد ہونے کی وجہ _______",
      "ٹیم کے لیے مفید صلاحیت _______",
      "غلطی درست کرنے کے لیے _______",
      "مخالف سے سیکھا ہوا سبق _______",
      "جب تعریف نہ ملے _______",
      "زیادہ ذمہ داریوں میں _______",
      "جرأت اور جلد بازی میں فرق _______",
      "میرے روزمرہ کا ایک چیلنج _______"
    ]
  },
  {
    "id": "sct-urdu-14",
    "title": "SCT Urdu Set 14 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "اعتماد کم ہونے پر _______",
      "اپنے بارے میں ایک حقیقت _______",
      "وعدے کی اہمیت _______",
      "جب میں خود کو الگ محسوس کروں _______",
      "چھوٹا بہن بھائی اختلاف کرے تو _______",
      "دوستوں پر اثر ڈالنے والا فیصلہ _______",
      "محدود وسائل بانٹنے میں _______",
      "صبح دیر ہو جائے تو _______",
      "فکر کم کرنے کا طریقہ _______",
      "خطرے کی نشاندہی پر _______",
      "مفید تنقید _______",
      "دوسرا میرا کریڈٹ لے تو _______",
      "امید کی وجہ _______",
      "معافی قبول کرتے وقت _______",
      "بری خبر بتانے سے پہلے _______",
      "صبر طلب کام _______",
      "نظم و ضبط کی وجہ _______",
      "کام نامکمل ہونے پر _______",
      "مجھے جھنجھلاہٹ تب _______",
      "ایک سکھانے والا مشغلہ _______",
      "ایک تجربہ جسے دہرانا چاہوں _______",
      "مناسب الفاظ نہ ملیں تو _______",
      "وہ فیصلہ جس سے ڈر لگے _______",
      "والدین کی مایوسی پر _______",
      "اختلاف حل کرنے کا طریقہ _______",
      "روزمرہ میں بدلنے والی بات _______"
    ]
  },
  {
    "id": "sct-urdu-15",
    "title": "SCT Urdu Set 15 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "دو فرائض میں انتخاب _______",
      "گروہ میں پہلی چیز جو دیکھوں _______",
      "اگر کوئی میری مدد نہ چاہے _______",
      "سیکھنے کی حیرت انگیز بات _______",
      "توجہ طلب کام _______",
      "مقابلے کے بارے میں میرا خیال _______",
      "ایک اختلاف جس نے سکھایا _______",
      "آخری تاریخ بھول جانے پر _______",
      "تنہائی چاہنے کا لمحہ _______",
      "غیر مقبول رائے پر _______",
      "الزام دینے سے پہلے _______",
      "بھروسا دلانے والا شخص _______",
      "ٹیم سمت کھو دے تو _______",
      "خالی وعدے کا نتیجہ _______",
      "مجھے کبھی دشواری ہوتی ہے _______",
      "اضافی وقت ملنے پر _______",
      "غیر متوقع تعریف _______",
      "صبر کی ضرورت کا لمحہ _______",
      "دوست مجھ پر منحصر ہوں تو _______",
      "ذاتی ترقی کا مطلب _______",
      "غیر منصفانہ فائدہ ملنے پر _______",
      "طویل انتظار میں _______",
      "ایک خوف جسے کم کیا _______",
      "آرام اور فرض میں توازن _______",
      "مشکل انتخاب کی اہم بات _______",
      "نئی ذمہ داری قبول کرنے پر _______"
    ]
  },
  {
    "id": "sct-urdu-16",
    "title": "SCT Urdu Set 16 (Original Practice)",
    "timeLimitMinutes": 6,
    "sentences": [
      "پرانی منصوبہ بندی ناکام ہو تو _______",
      "مجھے فخر ہے _______",
      "اجنبی کی تنقید پر _______",
      "میرے اندازے غلط نکلے جب _______",
      "جب گروہ کا کوئی رہنما نہ ہو _______",
      "اسکول کا مشکل سبق _______",
      "کسی کی مایوسی دیکھ کر _______",
      "دوسرا موقع ملنے پر _______",
      "حیران کرنے والی ذمہ داری _______",
      "دباؤ میں میری کیفیت _______",
      "اگر وعدہ نبھانا ممکن نہ ہو _______",
      "تعاون کی اچھی مثال _______",
      "کمزوری جسے بہتر کرنا چاہوں _______",
      "انجان جگہ میں جانے سے پہلے _______",
      "تصور کی ضرورت والا مسئلہ _______",
      "دوست سچا مشورہ مانگے تو _______",
      "ازالے کا موقع _______",
      "اگر میری نیت غلط سمجھی جائے _______",
      "اختیار اور احترام کا فرق _______",
      "مستقبل پر غیر یقینی لمحہ _______",
      "معاشرے کے لیے میری ذمہ داری _______",
      "کوشش کامیاب نہ ہو تو _______",
      "روز مشق کرنے والی مہارت _______",
      "میرے نظریات سے اختلاف پر _______",
      "ترجیحات بدلنے والا تجربہ _______",
      "میں چاہتا ہوں کہ مجھے یاد رکھا جائے _______"
    ]
  }
])
srtSituations.push(...[
  {
    "id": 35,
    "category": "practice",
    "situation": "A teammate sends you a draft that contains copied paragraphs the night before submission. What would you do?"
  },
  {
    "id": 36,
    "category": "practice",
    "situation": "Your class representative asks you to sign a complaint you have not read. What would you do?"
  },
  {
    "id": 37,
    "category": "practice",
    "situation": "At a flood relief camp, two families claim the last available blanket. What would you do?"
  },
  {
    "id": 38,
    "category": "practice",
    "situation": "You find a wallet near a bus stop, but no owner is visible. What would you do?"
  },
  {
    "id": 39,
    "category": "practice",
    "situation": "A teammate has missed two meetings because of a family emergency. What would you do?"
  },
  {
    "id": 40,
    "category": "practice",
    "situation": "During a cricket match, the umpire gives your side an incorrect benefit. What would you do?"
  },
  {
    "id": 41,
    "category": "practice",
    "situation": "You receive a scholarship notice containing a deadline that has already passed. What would you do?"
  },
  {
    "id": 42,
    "category": "practice",
    "situation": "A lecturer mistakenly awards you marks meant for another student. What would you do?"
  },
  {
    "id": 43,
    "category": "practice",
    "situation": "A colleague suggests skipping a safety check to meet the deadline. What would you do?"
  },
  {
    "id": 44,
    "category": "practice",
    "situation": "Your younger sibling is being excluded from a group activity. What would you do?"
  },
  {
    "id": 45,
    "category": "practice",
    "situation": "You have promised to accompany a parent to an appointment when a test is rescheduled. What would you do?"
  },
  {
    "id": 46,
    "category": "practice",
    "situation": "Someone shares an embarrassing photo of a classmate without permission. What would you do?"
  },
  {
    "id": 47,
    "category": "practice",
    "situation": "A community event has half the volunteers expected. What would you do?"
  },
  {
    "id": 48,
    "category": "practice",
    "situation": "Your mobile phone fails just before an important online application. What would you do?"
  },
  {
    "id": 49,
    "category": "practice",
    "situation": "Two team members submit conflicting versions of the same report. What would you do?"
  },
  {
    "id": 50,
    "category": "practice",
    "situation": "A visitor at a public office cannot understand the form. What would you do?"
  },
  {
    "id": 51,
    "category": "practice",
    "situation": "You are asked to lead a group whose members have more experience than you. What would you do?"
  },
  {
    "id": 52,
    "category": "practice",
    "situation": "A friend wants you to conceal their absence from a compulsory class. What would you do?"
  },
  {
    "id": 53,
    "category": "practice",
    "situation": "The bus you are travelling on breaks down in a remote area, and passengers are anxious. What would you do?"
  },
  {
    "id": 54,
    "category": "practice",
    "situation": "A laboratory partner accidentally damages equipment and fears reporting it. What would you do?"
  },
  {
    "id": 55,
    "category": "practice",
    "situation": "An elderly neighbour has trouble reading medicine labels. What would you do?"
  },
  {
    "id": 56,
    "category": "practice",
    "situation": "Your team has a fixed budget but one proposed purchase is unnecessarily expensive. What would you do?"
  },
  {
    "id": 57,
    "category": "practice",
    "situation": "During a debate, an opponent interrupts you repeatedly. What would you do?"
  },
  {
    "id": 58,
    "category": "practice",
    "situation": "A close friend criticizes your behaviour in front of others. What would you do?"
  },
  {
    "id": 59,
    "category": "practice",
    "situation": "You notice an error in the timetable while candidates are already travelling. What would you do?"
  },
  {
    "id": 60,
    "category": "practice",
    "situation": "An unfamiliar student asks you for help understanding a topic before a deadline. What would you do?"
  },
  {
    "id": 61,
    "category": "practice",
    "situation": "A motivated teammate has become quiet and is missing commitments. What would you do?"
  },
  {
    "id": 62,
    "category": "practice",
    "situation": "Your assigned room for a group meeting is unexpectedly unavailable. What would you do?"
  },
  {
    "id": 63,
    "category": "practice",
    "situation": "A person in a queue claims an urgent medical need and asks to go first. What would you do?"
  },
  {
    "id": 64,
    "category": "practice",
    "situation": "A power outage interrupts your presentation with no backup slides. What would you do?"
  },
  {
    "id": 65,
    "category": "practice",
    "situation": "You discover a lost identity card in the campus courtyard. What would you do?"
  },
  {
    "id": 66,
    "category": "practice",
    "situation": "Your team leader assigns all visible tasks to friends and leaves others idle. What would you do?"
  },
  {
    "id": 67,
    "category": "practice",
    "situation": "A colleague insists on a method that has failed twice. What would you do?"
  },
  {
    "id": 68,
    "category": "practice",
    "situation": "You are given two conflicting instructions by different supervisors. What would you do?"
  },
  {
    "id": 69,
    "category": "practice",
    "situation": "A younger student is mocked for struggling in English. What would you do?"
  },
  {
    "id": 70,
    "category": "practice",
    "situation": "You have spent your savings preparing for an exam and do not qualify. What would you do?"
  },
  {
    "id": 71,
    "category": "practice",
    "situation": "During an outdoor activity, the weather becomes unsafe and a teammate insists on continuing. What would you do?"
  },
  {
    "id": 72,
    "category": "practice",
    "situation": "A stranger offers a ride after your transport is cancelled. What would you do?"
  },
  {
    "id": 73,
    "category": "practice",
    "situation": "You receive a message promising a job if you pay an advance fee. What would you do?"
  },
  {
    "id": 74,
    "category": "practice",
    "situation": "A friend asks to borrow your notes and does not return them before your exam. What would you do?"
  },
  {
    "id": 75,
    "category": "practice",
    "situation": "Your project group has one member who refuses to accept criticism. What would you do?"
  },
  {
    "id": 76,
    "category": "practice",
    "situation": "A relative asks you to miss a class for a non-urgent errand. What would you do?"
  },
  {
    "id": 77,
    "category": "practice",
    "situation": "Your team discovers a critical error after handing in an assignment. What would you do?"
  },
  {
    "id": 78,
    "category": "practice",
    "situation": "A group member becomes angry when their suggestion is rejected. What would you do?"
  },
  {
    "id": 79,
    "category": "practice",
    "situation": "A community fund collection has a discrepancy in its receipts. What would you do?"
  },
  {
    "id": 80,
    "category": "practice",
    "situation": "You arrive at a training venue and discover you brought the wrong documents. What would you do?"
  },
  {
    "id": 81,
    "category": "practice",
    "situation": "Your family disagrees with your career choice and asks for a discussion. What would you do?"
  },
  {
    "id": 82,
    "category": "practice",
    "situation": "A water pipe bursts near a crowded walkway. What would you do?"
  },
  {
    "id": 83,
    "category": "practice",
    "situation": "A visitor appears confused and cannot locate their companion in a market. What would you do?"
  },
  {
    "id": 84,
    "category": "practice",
    "situation": "A classmate asks you for a password to access a shared account. What would you do?"
  },
  {
    "id": 85,
    "category": "practice",
    "situation": "Your group has to decide how to allocate one working computer before a submission. What would you do?"
  },
  {
    "id": 86,
    "category": "practice",
    "situation": "You overhear a rumour that could damage a friend's reputation. What would you do?"
  },
  {
    "id": 87,
    "category": "practice",
    "situation": "You are invited to a competition while recovering from illness. What would you do?"
  },
  {
    "id": 88,
    "category": "practice",
    "situation": "A coworker instructs you to record work you have not completed. What would you do?"
  },
  {
    "id": 89,
    "category": "practice",
    "situation": "You must explain a delay to someone whose own deadline depends on your work. What would you do?"
  },
  {
    "id": 90,
    "category": "practice",
    "situation": "A teammate notices a hazard just as your event is about to start. What would you do?"
  },
  {
    "id": 91,
    "category": "practice",
    "situation": "A friend becomes upset after receiving a disappointing result. What would you do?"
  },
  {
    "id": 92,
    "category": "practice",
    "situation": "Your neighbour's water supply is interrupted during a hot day. What would you do?"
  },
  {
    "id": 93,
    "category": "practice",
    "situation": "A candidate at your centre forgets a pen and has no money to buy one. What would you do?"
  },
  {
    "id": 94,
    "category": "practice",
    "situation": "Your supervisor praises the group but overlooks the contribution of a quiet member. What would you do?"
  },
  {
    "id": 95,
    "category": "practice",
    "situation": "You have a disagreement with a teammate about how to distribute duties. What would you do?"
  },
  {
    "id": 96,
    "category": "practice",
    "situation": "A group discussion turns into personal remarks. What would you do?"
  },
  {
    "id": 97,
    "category": "practice",
    "situation": "A child at a station appears separated from their guardian. What would you do?"
  },
  {
    "id": 98,
    "category": "practice",
    "situation": "An online classmate requests your completed assignment to submit as their own. What would you do?"
  },
  {
    "id": 99,
    "category": "practice",
    "situation": "A colleague is struggling with a task you already know well but you also have a deadline. What would you do?"
  },
  {
    "id": 100,
    "category": "practice",
    "situation": "A venue cancels your booking on the morning of a community programme. What would you do?"
  },
  {
    "id": 101,
    "category": "practice",
    "situation": "You witness a minor road collision and both drivers begin arguing. What would you do?"
  },
  {
    "id": 102,
    "category": "practice",
    "situation": "A friend asks you to lend money you have reserved for necessary expenses. What would you do?"
  },
  {
    "id": 103,
    "category": "practice",
    "situation": "You are given an expensive borrowed item that later becomes damaged. What would you do?"
  },
  {
    "id": 104,
    "category": "practice",
    "situation": "Your team has one member with limited mobility and a route changes unexpectedly. What would you do?"
  },
  {
    "id": 105,
    "category": "practice",
    "situation": "You receive a disappointing performance review that contains both fair and unfair points. What would you do?"
  },
  {
    "id": 106,
    "category": "practice",
    "situation": "Your group is offered extra time that other candidates did not receive. What would you do?"
  },
  {
    "id": 107,
    "category": "practice",
    "situation": "A student reports being harassed but asks you not to tell anyone. What would you do?"
  },
  {
    "id": 108,
    "category": "practice",
    "situation": "You find a notice containing personal information left in a public area. What would you do?"
  },
  {
    "id": 109,
    "category": "practice",
    "situation": "A teacher asks you to manage a class discussion on a controversial subject. What would you do?"
  },
  {
    "id": 110,
    "category": "practice",
    "situation": "A public transport driver seems dangerously tired. What would you do?"
  },
  {
    "id": 111,
    "category": "practice",
    "situation": "A senior participant insists on making every decision without listening. What would you do?"
  },
  {
    "id": 112,
    "category": "practice",
    "situation": "A teammate reports a mistake you made earlier, and the group hears about it. What would you do?"
  },
  {
    "id": 113,
    "category": "practice",
    "situation": "You are asked to volunteer during the same period as a mandatory examination. What would you do?"
  },
  {
    "id": 114,
    "category": "practice",
    "situation": "A local shopkeeper gives you more change than you are owed. What would you do?"
  },
  {
    "id": 115,
    "category": "practice",
    "situation": "A water distribution point has insufficient drinking water for everyone. What would you do?"
  },
  {
    "id": 116,
    "category": "practice",
    "situation": "Your attendance record has been entered incorrectly. What would you do?"
  },
  {
    "id": 117,
    "category": "practice",
    "situation": "You learn that a team member has misunderstood a crucial instruction. What would you do?"
  },
  {
    "id": 118,
    "category": "practice",
    "situation": "A parent is worried about the costs of your proposed career path. What would you do?"
  },
  {
    "id": 119,
    "category": "practice",
    "situation": "A volunteer makes a promise to beneficiaries that the team cannot fulfil. What would you do?"
  },
  {
    "id": 120,
    "category": "practice",
    "situation": "You receive harsh feedback on your first attempt at a new skill. What would you do?"
  },
  {
    "id": 121,
    "category": "practice",
    "situation": "You notice a classmate has become withdrawn after repeated failures. What would you do?"
  },
  {
    "id": 122,
    "category": "practice",
    "situation": "Someone requests your endorsement of a claim you cannot verify. What would you do?"
  },
  {
    "id": 123,
    "category": "practice",
    "situation": "Your team must present without its designated speaker. What would you do?"
  },
  {
    "id": 124,
    "category": "practice",
    "situation": "A community elder and a young volunteer disagree about priorities. What would you do?"
  },
  {
    "id": 125,
    "category": "practice",
    "situation": "You discover a friend's message has been shared with you accidentally. What would you do?"
  },
  {
    "id": 126,
    "category": "practice",
    "situation": "An official document has an incorrect spelling of your name close to a deadline. What would you do?"
  },
  {
    "id": 127,
    "category": "practice",
    "situation": "You are responsible for returning borrowed sports equipment and one item is missing. What would you do?"
  },
  {
    "id": 128,
    "category": "practice",
    "situation": "A teammate requests a break during a demanding activity but the group is in a hurry. What would you do?"
  },
  {
    "id": 129,
    "category": "practice",
    "situation": "You are asked to organize an event for people with different language needs. What would you do?"
  },
  {
    "id": 130,
    "category": "practice",
    "situation": "A neighbour complains that your group's activity is too noisy. What would you do?"
  },
  {
    "id": 131,
    "category": "practice",
    "situation": "A project succeeds, but the results are not as reliable as expected. What would you do?"
  },
  {
    "id": 132,
    "category": "practice",
    "situation": "A group member asks you to change a factual report so it looks better. What would you do?"
  },
  {
    "id": 133,
    "category": "practice",
    "situation": "You arrive late due to your own poor planning and someone else is blamed. What would you do?"
  },
  {
    "id": 134,
    "category": "practice",
    "situation": "You have to decide whether to accept a responsibility that exceeds your present skills. What would you do?"
  },
  {
    "id": 135,
    "category": "practice",
    "situation": "A colleague offers to cover a mistake without documenting it. What would you do?"
  },
  {
    "id": 136,
    "category": "practice",
    "situation": "Your team must choose between a quick temporary solution and a slower reliable one. What would you do?"
  }
] as SrtItem[])
gdAndLecturateTopics.push(...[
  {
    "id": 93,
    "topic": "Should provinces prioritize public transport before road expansion?",
    "category": "National / Political"
  },
  {
    "id": 94,
    "topic": "How can Pakistan improve municipal waste collection?",
    "category": "National / Political"
  },
  {
    "id": 95,
    "topic": "Is digitizing land records enough to reduce disputes?",
    "category": "National / Political"
  },
  {
    "id": 96,
    "topic": "How should cities balance affordable housing and flood risk?",
    "category": "National / Political"
  },
  {
    "id": 97,
    "topic": "Should vocational training receive more public funding?",
    "category": "National / Political"
  },
  {
    "id": 98,
    "topic": "What makes local government effective?",
    "category": "National / Political"
  },
  {
    "id": 99,
    "topic": "How can public hospitals reduce waiting times fairly?",
    "category": "National / Political"
  },
  {
    "id": 100,
    "topic": "Should school funding depend on student outcomes?",
    "category": "National / Political"
  },
  {
    "id": 101,
    "topic": "Is water pricing a fair way to discourage wastage?",
    "category": "National / Political"
  },
  {
    "id": 102,
    "topic": "How can Pakistan make tax compliance easier?",
    "category": "National / Political"
  },
  {
    "id": 103,
    "topic": "Should public procurement contracts be published online?",
    "category": "National / Political"
  },
  {
    "id": 104,
    "topic": "How can electricity distribution losses be reduced?",
    "category": "National / Political"
  },
  {
    "id": 105,
    "topic": "Should rural broadband be treated as basic infrastructure?",
    "category": "National / Political"
  },
  {
    "id": 106,
    "topic": "How should governments prepare for heatwaves?",
    "category": "National / Political"
  },
  {
    "id": 107,
    "topic": "Should public service recruitment use more practical assessments?",
    "category": "National / Political"
  },
  {
    "id": 108,
    "topic": "How can courts reduce delays without sacrificing fairness?",
    "category": "National / Political"
  },
  {
    "id": 109,
    "topic": "What role should libraries play in rural development?",
    "category": "National / Political"
  },
  {
    "id": 110,
    "topic": "Should cities charge for parking in congested areas?",
    "category": "National / Political"
  },
  {
    "id": 111,
    "topic": "How can food supply chains become more resilient?",
    "category": "National / Political"
  },
  {
    "id": 112,
    "topic": "Should building codes be enforced more strictly in earthquake zones?",
    "category": "National / Political"
  },
  {
    "id": 113,
    "topic": "How can Pakistan retain skilled graduates?",
    "category": "National / Political"
  },
  {
    "id": 114,
    "topic": "Should emergency drills be mandatory in educational institutions?",
    "category": "National / Political"
  },
  {
    "id": 115,
    "topic": "How can public buildings become more accessible?",
    "category": "National / Political"
  },
  {
    "id": 116,
    "topic": "Should universities track graduate employment outcomes?",
    "category": "National / Political"
  },
  {
    "id": 117,
    "topic": "What can make agricultural extension services effective?",
    "category": "National / Political"
  },
  {
    "id": 118,
    "topic": "How can urban planning protect green spaces?",
    "category": "National / Political"
  },
  {
    "id": 119,
    "topic": "What are the benefits and limits of e-governance?",
    "category": "National / Political"
  },
  {
    "id": 120,
    "topic": "Should local budgets be decided through citizen consultations?",
    "category": "National / Political"
  },
  {
    "id": 121,
    "topic": "How can consumer protection be strengthened?",
    "category": "National / Political"
  },
  {
    "id": 122,
    "topic": "Should technical education begin earlier in school?",
    "category": "National / Political"
  },
  {
    "id": 123,
    "topic": "How can Pakistan improve disaster early-warning systems?",
    "category": "National / Political"
  },
  {
    "id": 124,
    "topic": "Should public transport fares be subsidized for students?",
    "category": "National / Political"
  },
  {
    "id": 125,
    "topic": "How can public institutions measure service quality?",
    "category": "National / Political"
  },
  {
    "id": 126,
    "topic": "What is the role of cooperatives in rural prosperity?",
    "category": "National / Political"
  },
  {
    "id": 127,
    "topic": "Should solar installations be encouraged through low-interest loans?",
    "category": "National / Political"
  },
  {
    "id": 128,
    "topic": "How can groundwater use be managed equitably?",
    "category": "National / Political"
  },
  {
    "id": 129,
    "topic": "Should food safety inspections be publicly reported?",
    "category": "National / Political"
  },
  {
    "id": 130,
    "topic": "How can school attendance improve in remote districts?",
    "category": "National / Political"
  },
  {
    "id": 131,
    "topic": "Should public sector hiring prioritize skills over credentials?",
    "category": "National / Political"
  },
  {
    "id": 132,
    "topic": "How can cities improve pedestrian safety?",
    "category": "National / Political"
  },
  {
    "id": 133,
    "topic": "What are practical ways to improve financial literacy?",
    "category": "National / Political"
  },
  {
    "id": 134,
    "topic": "Should national infrastructure projects require independent audits?",
    "category": "National / Political"
  },
  {
    "id": 135,
    "topic": "How should Pakistan manage urban air pollution?",
    "category": "National / Political"
  },
  {
    "id": 136,
    "topic": "Should small businesses receive targeted digital training?",
    "category": "National / Political"
  },
  {
    "id": 137,
    "topic": "How can public information be made available in regional languages?",
    "category": "National / Political"
  },
  {
    "id": 138,
    "topic": "What role should research universities play in industry?",
    "category": "National / Political"
  },
  {
    "id": 139,
    "topic": "Should public spaces be designed with women and families in mind?",
    "category": "National / Political"
  },
  {
    "id": 140,
    "topic": "How can rural health staff be retained?",
    "category": "National / Political"
  },
  {
    "id": 141,
    "topic": "Should school examination systems reward application rather than recall?",
    "category": "National / Political"
  },
  {
    "id": 142,
    "topic": "How can local markets be made more resilient to price shocks?",
    "category": "National / Political"
  },
  {
    "id": 143,
    "topic": "What should be the priorities for rehabilitation after floods?",
    "category": "National / Political"
  },
  {
    "id": 144,
    "topic": "How can public institutions make complaint systems trustworthy?",
    "category": "National / Political"
  },
  {
    "id": 145,
    "topic": "Should new housing developments reserve land for community services?",
    "category": "National / Political"
  },
  {
    "id": 146,
    "topic": "How can youth participation in local government improve?",
    "category": "National / Political"
  },
  {
    "id": 147,
    "topic": "What are the trade-offs of decentralizing environmental regulation?",
    "category": "National / Political"
  },
  {
    "id": 148,
    "topic": "Should public institutions adopt energy-efficiency targets?",
    "category": "National / Political"
  },
  {
    "id": 149,
    "topic": "How can public data improve transport planning?",
    "category": "National / Political"
  },
  {
    "id": 150,
    "topic": "Should government-funded research be openly available?",
    "category": "National / Political"
  },
  {
    "id": 151,
    "topic": "How can urban water systems be protected from contamination?",
    "category": "National / Political"
  },
  {
    "id": 152,
    "topic": "What should be taught in civic education?",
    "category": "National / Political"
  },
  {
    "id": 153,
    "topic": "Should small farmers receive weather-indexed insurance?",
    "category": "National / Political"
  },
  {
    "id": 154,
    "topic": "How can public investment decisions account for future maintenance?",
    "category": "National / Political"
  },
  {
    "id": 155,
    "topic": "Should rural schools share specialist teachers across districts?",
    "category": "National / Political"
  },
  {
    "id": 156,
    "topic": "How can Pakistan reduce post-harvest food losses?",
    "category": "National / Political"
  },
  {
    "id": 157,
    "topic": "What role can women-owned businesses play in local economies?",
    "category": "National / Political"
  },
  {
    "id": 158,
    "topic": "Should electricity consumers receive more detailed usage information?",
    "category": "National / Political"
  },
  {
    "id": 159,
    "topic": "How can local administrations prepare for population growth?",
    "category": "National / Political"
  },
  {
    "id": 160,
    "topic": "Should environmental impact assessments include community feedback?",
    "category": "National / Political"
  },
  {
    "id": 161,
    "topic": "How can institutional accountability improve public trust?",
    "category": "National / Political"
  },
  {
    "id": 162,
    "topic": "Does competitive education discourage cooperation?",
    "category": "Social / General"
  },
  {
    "id": 163,
    "topic": "Should teenagers learn household budgeting in school?",
    "category": "Social / General"
  },
  {
    "id": 164,
    "topic": "Can people be productive without owning smartphones?",
    "category": "Social / General"
  },
  {
    "id": 165,
    "topic": "How can students manage exam pressure without shortcuts?",
    "category": "Social / General"
  },
  {
    "id": 166,
    "topic": "Should university clubs have mandatory inclusion policies?",
    "category": "Social / General"
  },
  {
    "id": 167,
    "topic": "How can families discuss career choices respectfully?",
    "category": "Social / General"
  },
  {
    "id": 168,
    "topic": "Is volunteering more valuable than networking for young people?",
    "category": "Social / General"
  },
  {
    "id": 169,
    "topic": "Should online learning require peer discussion?",
    "category": "Social / General"
  },
  {
    "id": 170,
    "topic": "How can communities respond to loneliness among older people?",
    "category": "Social / General"
  },
  {
    "id": 171,
    "topic": "What is the difference between confidence and arrogance?",
    "category": "Social / General"
  },
  {
    "id": 172,
    "topic": "Can sport teach leadership better than classroom exercises?",
    "category": "Social / General"
  },
  {
    "id": 173,
    "topic": "Should students be rewarded for improving rather than ranking?",
    "category": "Social / General"
  },
  {
    "id": 174,
    "topic": "How can social media misinformation be reduced without censorship?",
    "category": "Social / General"
  },
  {
    "id": 175,
    "topic": "Should friendship survive conflicting values?",
    "category": "Social / General"
  },
  {
    "id": 176,
    "topic": "What responsibilities come with sharing someone's online photo?",
    "category": "Social / General"
  },
  {
    "id": 177,
    "topic": "How can schools support students who learn at different speeds?",
    "category": "Social / General"
  },
  {
    "id": 178,
    "topic": "Does working in teams always produce better results?",
    "category": "Social / General"
  },
  {
    "id": 179,
    "topic": "Should parents let teenagers make more decisions?",
    "category": "Social / General"
  },
  {
    "id": 180,
    "topic": "How can communities reduce food waste at events?",
    "category": "Social / General"
  },
  {
    "id": 181,
    "topic": "What makes constructive feedback effective?",
    "category": "Social / General"
  },
  {
    "id": 182,
    "topic": "Should part-time employment be encouraged during university?",
    "category": "Social / General"
  },
  {
    "id": 183,
    "topic": "How can students decide whether an online source is credible?",
    "category": "Social / General"
  },
  {
    "id": 184,
    "topic": "Does public recognition improve motivation?",
    "category": "Social / General"
  },
  {
    "id": 185,
    "topic": "What is the role of humour in resolving disagreement?",
    "category": "Social / General"
  },
  {
    "id": 186,
    "topic": "Should communities organize regular intergenerational activities?",
    "category": "Social / General"
  },
  {
    "id": 187,
    "topic": "How can students avoid comparing their progress with others?",
    "category": "Social / General"
  },
  {
    "id": 188,
    "topic": "Can a quiet person be an effective leader?",
    "category": "Social / General"
  },
  {
    "id": 189,
    "topic": "Should school sports participation be accessible to everyone?",
    "category": "Social / General"
  },
  {
    "id": 190,
    "topic": "How can groups include newcomers without forcing participation?",
    "category": "Social / General"
  },
  {
    "id": 191,
    "topic": "What makes a good apology?",
    "category": "Social / General"
  },
  {
    "id": 192,
    "topic": "Should people discuss personal finances with close relatives?",
    "category": "Social / General"
  },
  {
    "id": 193,
    "topic": "How can communities promote responsible use of water?",
    "category": "Social / General"
  },
  {
    "id": 194,
    "topic": "Does learning a second language improve empathy?",
    "category": "Social / General"
  },
  {
    "id": 195,
    "topic": "What are the limits of peer pressure?",
    "category": "Social / General"
  },
  {
    "id": 196,
    "topic": "How can student organizations prevent favoritism?",
    "category": "Social / General"
  },
  {
    "id": 197,
    "topic": "Should school libraries remain open after classes?",
    "category": "Social / General"
  },
  {
    "id": 198,
    "topic": "How can young people build habits that survive setbacks?",
    "category": "Social / General"
  },
  {
    "id": 199,
    "topic": "What are the advantages and disadvantages of remote friendship?",
    "category": "Social / General"
  },
  {
    "id": 200,
    "topic": "Can a person be disciplined yet flexible?",
    "category": "Social / General"
  },
  {
    "id": 201,
    "topic": "Should students be taught negotiation skills?",
    "category": "Social / General"
  },
  {
    "id": 202,
    "topic": "How can communities make public events accessible?",
    "category": "Social / General"
  },
  {
    "id": 203,
    "topic": "What responsibility does an audience have during public debates?",
    "category": "Social / General"
  },
  {
    "id": 204,
    "topic": "How can newcomers build trust in unfamiliar teams?",
    "category": "Social / General"
  },
  {
    "id": 205,
    "topic": "Should workplaces encourage anonymous feedback?",
    "category": "Social / General"
  },
  {
    "id": 206,
    "topic": "Can cooperation coexist with rivalry?",
    "category": "Social / General"
  },
  {
    "id": 207,
    "topic": "How can ordinary people support neighbours during emergencies?",
    "category": "Social / General"
  },
  {
    "id": 208,
    "topic": "What is the value of learning a craft?",
    "category": "Social / General"
  },
  {
    "id": 209,
    "topic": "Should schools teach fact-checking as a core skill?",
    "category": "Social / General"
  },
  {
    "id": 210,
    "topic": "How can students balance ambition with well-being?",
    "category": "Social / General"
  },
  {
    "id": 211,
    "topic": "What makes criticism unfair?",
    "category": "Social / General"
  },
  {
    "id": 212,
    "topic": "Should youth organizations prioritize service over awards?",
    "category": "Social / General"
  },
  {
    "id": 213,
    "topic": "How can family duties be shared equitably?",
    "category": "Social / General"
  },
  {
    "id": 214,
    "topic": "Can failure strengthen a person's judgment?",
    "category": "Social / General"
  },
  {
    "id": 215,
    "topic": "Should online discussions have rules against personal attacks?",
    "category": "Social / General"
  },
  {
    "id": 216,
    "topic": "How can people protect privacy while remaining connected?",
    "category": "Social / General"
  },
  {
    "id": 217,
    "topic": "Should schools encourage creative risk-taking?",
    "category": "Social / General"
  },
  {
    "id": 218,
    "topic": "How can communities respond to language-based exclusion?",
    "category": "Social / General"
  },
  {
    "id": 219,
    "topic": "What motivates people to keep promises?",
    "category": "Social / General"
  },
  {
    "id": 220,
    "topic": "Can people disagree and remain loyal?",
    "category": "Social / General"
  },
  {
    "id": 221,
    "topic": "How can team members recognize invisible work?",
    "category": "Social / General"
  },
  {
    "id": 222,
    "topic": "Should career guidance include nontraditional professions?",
    "category": "Social / General"
  },
  {
    "id": 223,
    "topic": "What makes a mentor useful?",
    "category": "Social / General"
  },
  {
    "id": 224,
    "topic": "How can communities reduce stigma around asking for help?",
    "category": "Social / General"
  },
  {
    "id": 225,
    "topic": "Should university students participate in community research?",
    "category": "Social / General"
  },
  {
    "id": 226,
    "topic": "Can digital games improve problem-solving skills?",
    "category": "Social / General"
  },
  {
    "id": 227,
    "topic": "How can students develop patience in a fast-paced world?",
    "category": "Social / General"
  },
  {
    "id": 228,
    "topic": "What is the difference between assertiveness and aggression?",
    "category": "Social / General"
  },
  {
    "id": 229,
    "topic": "Should community projects value attendance or contribution?",
    "category": "Social / General"
  },
  {
    "id": 230,
    "topic": "How can people distinguish useful criticism from insults?",
    "category": "Social / General"
  },
  {
    "id": 231,
    "topic": "How can regional trade improve resilience to supply disruptions?",
    "category": "International / Strategic"
  },
  {
    "id": 232,
    "topic": "What responsibilities do countries have when rivers cross borders?",
    "category": "International / Strategic"
  },
  {
    "id": 233,
    "topic": "How should international organizations respond to natural disasters?",
    "category": "International / Strategic"
  },
  {
    "id": 234,
    "topic": "Can small states influence global climate negotiations?",
    "category": "International / Strategic"
  },
  {
    "id": 235,
    "topic": "What are the benefits and risks of depending on imported energy?",
    "category": "International / Strategic"
  },
  {
    "id": 236,
    "topic": "How can countries cooperate on weather forecasting?",
    "category": "International / Strategic"
  },
  {
    "id": 237,
    "topic": "Should international student exchanges prioritize developing regions?",
    "category": "International / Strategic"
  },
  {
    "id": 238,
    "topic": "How can digital trade benefit small exporters?",
    "category": "International / Strategic"
  },
  {
    "id": 239,
    "topic": "What role do ports play in global humanitarian logistics?",
    "category": "International / Strategic"
  },
  {
    "id": 240,
    "topic": "How can regional rail connectivity support economic development?",
    "category": "International / Strategic"
  },
  {
    "id": 241,
    "topic": "Should food security be a shared international priority?",
    "category": "International / Strategic"
  },
  {
    "id": 242,
    "topic": "How can nations manage cross-border air pollution?",
    "category": "International / Strategic"
  },
  {
    "id": 243,
    "topic": "What are the limits of economic sanctions as a policy tool?",
    "category": "International / Strategic"
  },
  {
    "id": 244,
    "topic": "Can cultural diplomacy improve relations between neighbouring countries?",
    "category": "International / Strategic"
  },
  {
    "id": 245,
    "topic": "How should countries cooperate on protecting oceans?",
    "category": "International / Strategic"
  },
  {
    "id": 246,
    "topic": "What makes international aid effective and accountable?",
    "category": "International / Strategic"
  },
  {
    "id": 247,
    "topic": "Should countries share scientific data during public health emergencies?",
    "category": "International / Strategic"
  },
  {
    "id": 248,
    "topic": "How can developing economies negotiate fair trade agreements?",
    "category": "International / Strategic"
  },
  {
    "id": 249,
    "topic": "What challenges face landlocked countries seeking market access?",
    "category": "International / Strategic"
  },
  {
    "id": 250,
    "topic": "How can regional universities collaborate on water research?",
    "category": "International / Strategic"
  },
  {
    "id": 251,
    "topic": "Should wealthy countries help fund climate adaptation elsewhere?",
    "category": "International / Strategic"
  },
  {
    "id": 252,
    "topic": "How can global supply chains become more transparent?",
    "category": "International / Strategic"
  },
  {
    "id": 253,
    "topic": "What role can international standards play in consumer safety?",
    "category": "International / Strategic"
  },
  {
    "id": 254,
    "topic": "How can countries reduce vulnerability to commodity price shocks?",
    "category": "International / Strategic"
  },
  {
    "id": 255,
    "topic": "What are the benefits and risks of foreign direct investment?",
    "category": "International / Strategic"
  },
  {
    "id": 256,
    "topic": "Should international organizations prioritize prevention over crisis response?",
    "category": "International / Strategic"
  },
  {
    "id": 257,
    "topic": "How can global fisheries be managed sustainably?",
    "category": "International / Strategic"
  },
  {
    "id": 258,
    "topic": "What challenges arise from cross-border digital payments?",
    "category": "International / Strategic"
  },
  {
    "id": 259,
    "topic": "Can international sports improve diplomatic relations?",
    "category": "International / Strategic"
  },
  {
    "id": 260,
    "topic": "How can countries cooperate to protect migratory wildlife?",
    "category": "International / Strategic"
  },
  {
    "id": 261,
    "topic": "What makes a regional transport corridor commercially viable?",
    "category": "International / Strategic"
  },
  {
    "id": 262,
    "topic": "How should countries balance data protection and cross-border services?",
    "category": "International / Strategic"
  },
  {
    "id": 263,
    "topic": "Can scientific cooperation continue during political disagreements?",
    "category": "International / Strategic"
  },
  {
    "id": 264,
    "topic": "What are the implications of automation for global labor markets?",
    "category": "International / Strategic"
  },
  {
    "id": 265,
    "topic": "How can countries prepare for disruptions to international shipping?",
    "category": "International / Strategic"
  },
  {
    "id": 266,
    "topic": "Should emerging economies diversify export markets?",
    "category": "International / Strategic"
  },
  {
    "id": 267,
    "topic": "What is the value of regional disaster-response exercises?",
    "category": "International / Strategic"
  },
  {
    "id": 268,
    "topic": "How can global tourism contribute to cultural preservation?",
    "category": "International / Strategic"
  },
  {
    "id": 269,
    "topic": "What role should international arbitration play in commercial disputes?",
    "category": "International / Strategic"
  },
  {
    "id": 270,
    "topic": "How can countries cooperate to reduce plastic pollution?",
    "category": "International / Strategic"
  },
  {
    "id": 271,
    "topic": "Can renewable energy trade reduce regional energy insecurity?",
    "category": "International / Strategic"
  },
  {
    "id": 272,
    "topic": "What makes multilateral agreements durable?",
    "category": "International / Strategic"
  },
  {
    "id": 273,
    "topic": "How can smaller exporters meet international quality standards?",
    "category": "International / Strategic"
  },
  {
    "id": 274,
    "topic": "Should international development prioritize infrastructure or skills?",
    "category": "International / Strategic"
  },
  {
    "id": 275,
    "topic": "How can international organizations improve their transparency?",
    "category": "International / Strategic"
  },
  {
    "id": 276,
    "topic": "What are the risks of relying on one export sector?",
    "category": "International / Strategic"
  },
  {
    "id": 277,
    "topic": "How can migration policies protect workers' rights?",
    "category": "International / Strategic"
  },
  {
    "id": 278,
    "topic": "What role should youth representatives have in international forums?",
    "category": "International / Strategic"
  },
  {
    "id": 279,
    "topic": "How can countries collaborate on drought forecasting?",
    "category": "International / Strategic"
  },
  {
    "id": 280,
    "topic": "Should open scientific journals be encouraged globally?",
    "category": "International / Strategic"
  },
  {
    "id": 281,
    "topic": "What makes a humanitarian corridor effective in a natural disaster?",
    "category": "International / Strategic"
  },
  {
    "id": 282,
    "topic": "How can international cooperation support food storage?",
    "category": "International / Strategic"
  },
  {
    "id": 283,
    "topic": "What lessons can countries share about urban resilience?",
    "category": "International / Strategic"
  },
  {
    "id": 284,
    "topic": "How should nations manage competing interests in climate talks?",
    "category": "International / Strategic"
  },
  {
    "id": 285,
    "topic": "Can economic interdependence reduce diplomatic tensions?",
    "category": "International / Strategic"
  },
  {
    "id": 286,
    "topic": "How can global health supply systems become more reliable?",
    "category": "International / Strategic"
  },
  {
    "id": 287,
    "topic": "What are the challenges of regulating artificial intelligence across borders?",
    "category": "International / Strategic"
  },
  {
    "id": 288,
    "topic": "Should international organizations support local-language education?",
    "category": "International / Strategic"
  },
  {
    "id": 289,
    "topic": "How can developing countries improve participation in world trade?",
    "category": "International / Strategic"
  },
  {
    "id": 290,
    "topic": "How can joint research improve earthquake preparedness?",
    "category": "International / Strategic"
  },
  {
    "id": 291,
    "topic": "Should climate migration receive more international attention?",
    "category": "International / Strategic"
  },
  {
    "id": 292,
    "topic": "What role do diaspora communities play in development?",
    "category": "International / Strategic"
  },
  {
    "id": 293,
    "topic": "How can countries protect cultural heritage during disasters?",
    "category": "International / Strategic"
  },
  {
    "id": 294,
    "topic": "What is the importance of maritime safety cooperation?",
    "category": "International / Strategic"
  },
  {
    "id": 295,
    "topic": "How can international technical standards encourage innovation?",
    "category": "International / Strategic"
  },
  {
    "id": 296,
    "topic": "Should development partnerships include local community evaluation?",
    "category": "International / Strategic"
  },
  {
    "id": 297,
    "topic": "How can countries reduce dependence on a single transport route?",
    "category": "International / Strategic"
  },
  {
    "id": 298,
    "topic": "Can regional cooperation improve clean energy access?",
    "category": "International / Strategic"
  },
  {
    "id": 299,
    "topic": "How can diplomatic dialogue manage long-term disagreements?",
    "category": "International / Strategic"
  },
  {
    "id": 300,
    "topic": "Is consistency more important than intensity?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 301,
    "topic": "Can discipline exist without external supervision?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 302,
    "topic": "Is patience always a virtue?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 303,
    "topic": "Should a person follow principles when they are unpopular?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 304,
    "topic": "What makes a decision genuinely independent?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 305,
    "topic": "Can a leader influence without formal authority?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 306,
    "topic": "Is adaptability more important than expertise?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 307,
    "topic": "Does responsibility require accepting blame for others' actions?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 308,
    "topic": "Can a compromise be fair to everyone?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 309,
    "topic": "What distinguishes ambition from greed?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 310,
    "topic": "Is it better to act quickly or wait for more information?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 311,
    "topic": "Can courage include changing one's mind?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 312,
    "topic": "What makes a rule legitimate?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 313,
    "topic": "Is experience always the best teacher?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 314,
    "topic": "Can honesty be combined with tact?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 315,
    "topic": "Does success justify taking greater risks?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 316,
    "topic": "Is reliability more important than brilliance?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 317,
    "topic": "Can competition improve character?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 318,
    "topic": "What is the difference between confidence and certainty?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 319,
    "topic": "Should intentions matter more than outcomes?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 320,
    "topic": "Can a mistake be valuable even if it causes inconvenience?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 321,
    "topic": "What makes trust difficult to rebuild?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 322,
    "topic": "Is silence ever a form of leadership?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 323,
    "topic": "Can one be loyal while questioning a decision?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 324,
    "topic": "What is the relationship between freedom and responsibility?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 325,
    "topic": "Should fairness mean equal treatment or equitable support?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 326,
    "topic": "Is resilience learned or inherited?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 327,
    "topic": "Can disagreement be a sign of respect?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 328,
    "topic": "What makes criticism constructive?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 329,
    "topic": "Does a leader need to be liked?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 330,
    "topic": "Can flexibility become indecision?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 331,
    "topic": "Is knowledge useful without curiosity?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 332,
    "topic": "Should a group value consensus over dissent?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 333,
    "topic": "What distinguishes urgency from importance?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 334,
    "topic": "Can humility coexist with pride in achievement?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 335,
    "topic": "When is persistence counterproductive?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 336,
    "topic": "Is listening an active form of leadership?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 337,
    "topic": "What is the value of restraint?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 338,
    "topic": "Does courage require absence of fear?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 339,
    "topic": "Can accountability exist without punishment?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 340,
    "topic": "What distinguishes caution from avoidance?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 341,
    "topic": "Should goals change as circumstances change?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 342,
    "topic": "Can a person lead by asking questions?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 343,
    "topic": "What makes a commitment meaningful?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 344,
    "topic": "Is fairness possible under scarcity?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 345,
    "topic": "When should a person admit uncertainty?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 346,
    "topic": "Does independence require refusing help?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 347,
    "topic": "What is the difference between cooperation and conformity?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 348,
    "topic": "Can kindness be firm?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 349,
    "topic": "Should people judge effort or performance?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 350,
    "topic": "Can routines support creativity?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 351,
    "topic": "What makes an apology sincere?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 352,
    "topic": "Is it possible to be both competitive and generous?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 353,
    "topic": "Can a team benefit from a failed experiment?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 354,
    "topic": "What distinguishes self-respect from stubbornness?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 355,
    "topic": "Is wisdom more important than information?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 356,
    "topic": "Can stress reveal strengths as well as weaknesses?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 357,
    "topic": "When does confidence become overconfidence?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 358,
    "topic": "Should leadership be shared?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 359,
    "topic": "Can a person improve without external praise?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 360,
    "topic": "What distinguishes a setback from failure?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 361,
    "topic": "Does loyalty require agreement?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 362,
    "topic": "How does perspective shape judgment?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 363,
    "topic": "Can a difficult choice have two reasonable answers?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 364,
    "topic": "What makes a person trustworthy under pressure?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 365,
    "topic": "Is decisiveness always desirable?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 366,
    "topic": "Can personal values evolve without being abandoned?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 367,
    "topic": "What is the relationship between service and recognition?",
    "category": "Abstract / Philosophical"
  },
  {
    "id": 368,
    "topic": "Should people measure success by progress or achievement?",
    "category": "Abstract / Philosophical"
  }
] as GdTopic[])

const originalSrtGuidance = [
  "Identify copied material; ask the teammate to cite or rewrite it; inform the instructor if honest submission cannot be made.",
  "Read the complaint, verify its facts, and sign only if you agree with the accurate content.",
  "Assess urgent needs with the camp coordinator; allocate using a transparent criterion and record unmet needs.",
  "Do not spend or share its contents; hand it to the appropriate lost-property authority and record where found.",
  "Check in privately, redistribute urgent tasks fairly, and agree on a realistic return plan.",
  "Explain the mistake to the umpire respectfully and accept the corrected decision.",
  "Verify the notice with the scholarship office; ask about valid extensions and prepare for the next opportunity.",
  "Inform the lecturer and request a correction rather than retaining unearned credit.",
  "Pause the unsafe shortcut; explain the risk, propose a compliant plan and escalate if necessary.",
  "Listen to the sibling, involve the group leader or guardian, and support fair inclusion.",
  "Notify both parties promptly; seek a legitimate rescheduling option and arrange reliable accompaniment if needed.",
  "Do not forward it; ask the sender to remove it and support the affected classmate's privacy.",
  "Prioritize essentials, reduce the event scope if necessary, and communicate responsibilities clearly.",
  "Use a trusted alternate device or contact the application office; protect credentials and confirm submission.",
  "Compare sources and version history, resolve discrepancies with authors, and submit one verified report.",
  "Offer to explain instructions without completing inaccurate details; refer them to staff if necessary.",
  "Ask experienced members for input, clarify roles, and accept responsibility for the final decision.",
  "Decline to lie; encourage the friend to explain their actual circumstances to the teacher.",
  "Keep passengers away from traffic, inform the transport provider, and coordinate safe assistance.",
  "Stop using the equipment, ensure the area is safe, and report the damage honestly.",
  "Encourage them to confirm instructions with a pharmacist or qualified clinician; help them read the label without guessing doses.",
  "Question cost against requirements, compare alternatives, and agree a transparent budget.",
  "Avoid interrupting in return; ask the moderator for fair time and respond to the argument calmly.",
  "Ask to discuss the criticism privately; consider valid points without retaliating.",
  "Verify the timetable immediately and alert the responsible office so candidates receive a consistent correction.",
  "Offer a short explanation or reliable resource while protecting your own deadline.",
  "Check in without assuming the cause; agree achievable duties and recommend support where appropriate.",
  "Find an approved alternate venue or online meeting; update everyone and preserve accessibility.",
  "Notify staff, allow them to assess the urgent need, and keep the queue orderly.",
  "Explain calmly, continue with an oral summary or available materials, and arrange the missing demonstration later.",
  "Hand it to campus security or the lost-property office; do not publish personal details.",
  "Raise the allocation issue respectfully, suggest roles based on ability and deadlines, and invite participation.",
  "Review evidence of prior failures, propose a small safe trial of alternatives, and decide together.",
  "Clarify the conflict with both supervisors before executing incompatible instructions.",
  "Challenge mockery calmly, offer practical support, and encourage inclusive participation.",
  "Acknowledge disappointment, review performance and options, and make an affordable improvement plan.",
  "Stop the activity and notify the organizer; choose a safe alternative instead of pressing on.",
  "Decline if you cannot verify safety; use a known transport option and inform a trusted contact.",
  "Do not pay or share personal details; verify through the employer's official channels.",
  "Request the notes clearly, arrange an alternative study resource, and discuss future borrowing expectations.",
  "Keep criticism specific and factual; invite their perspective and agree a measurable improvement.",
  "Explain the compulsory class and arrange another time or trusted alternative for the errand.",
  "Document the error, notify the instructor promptly, and submit a correction if permitted.",
  "Allow a brief pause, acknowledge their input, and explain decision criteria without personal attacks.",
  "Reconcile records with another responsible person; preserve receipts and report discrepancies transparently.",
  "Contact the venue staff, explain honestly, and ask which official alternatives are accepted.",
  "Listen to concerns, present realistic research on career options, and avoid making promises you cannot keep.",
  "Warn pedestrians away from the affected area and notify the appropriate utility or local authority.",
  "Offer calm assistance and contact appropriate market staff or security; avoid taking the person away alone.",
  "Decline to share credentials and suggest authorized account access or password reset.",
  "Prioritize tasks based on deadlines and dependency, schedule short turns, and find approved alternatives.",
  "Avoid repeating it; verify before acting and encourage direct respectful clarification.",
  "Assess recovery responsibly with qualified guidance and decline or postpone if unfit.",
  "Explain that the record must reflect actual work and report concerns through the proper channel.",
  "Disclose the delay early, give a realistic revised time, and offer a partial handover if useful.",
  "Pause the event until the hazard is assessed by the responsible organizer.",
  "Listen without judgment, acknowledge feelings, and offer practical support without false reassurance.",
  "Check if neighbours need immediate assistance, share verified supply information and notify the utility.",
  "Offer a spare pen if available without disrupting rules, or inform the invigilator.",
  "Credit the member accurately in front of the group or to the supervisor.",
  "Discuss workload and skills, make responsibilities explicit, and check agreement.",
  "Refocus on the topic; request respectful turn-taking and involve the moderator if necessary.",
  "Alert station staff or security immediately; keep the child in a visible safe area.",
  "Refuse submission-ready copying; offer explanation or collaborative study within academic rules.",
  "Agree on a short specific help session or refer them to resources; communicate your deadline.",
  "Notify participants, search approved alternatives, and reschedule if a safe venue cannot be secured.",
  "Keep a safe distance, encourage de-escalation, and contact appropriate authorities if needed.",
  "Explain your limit honestly and suggest other support without sacrificing essential expenses.",
  "Notify the owner promptly, describe the damage accurately, and agree on appropriate repair or replacement.",
  "Consult the member and organizer, choose an accessible approved alternate route, and keep the group informed.",
  "Separate actionable feedback from disputed facts; request clarification and agree improvements.",
  "Ask the organizer to clarify whether the extension is fair and available under the rules.",
  "Listen, respect their privacy, explain reporting options, and seek appropriate safeguarding help if immediate danger exists.",
  "Avoid photographing or sharing it; secure it and report to the document owner or responsible office.",
  "Set neutral discussion rules, encourage evidence, and make time for differing views.",
  "Raise the safety concern with the transport operator or relevant authority; choose a safe alternative if possible.",
  "Invite concise input, clarify decision-making roles and raise persistent problems respectfully.",
  "Own the mistake, explain corrective action, and acknowledge the teammate for raising it.",
  "Explain the exam conflict, decline that shift, and offer another time if feasible.",
  "Return the excess promptly and check the receipt.",
  "Coordinate with the organizer to prioritize essential needs and obtain verified replacement water.",
  "Gather evidence and request a correction from the appropriate administrator.",
  "Clarify the instruction privately, check understanding, and revise affected work if necessary.",
  "Discuss realistic costs, options and funding sources without minimizing their concern.",
  "Correct expectations promptly, explain what can actually be delivered and inform the coordinator.",
  "Identify the useful feedback, ask for a specific example, and practice a measurable skill.",
  "Check in without pressure, offer support or referral to appropriate campus services.",
  "Decline until evidence is verified; communicate why you cannot endorse it.",
  "Assign a prepared substitute, redistribute content, and tell the audience if the format changes.",
  "Listen to both perspectives, agree on shared criteria and propose a workable priority.",
  "Do not use or share it; notify the sender and remove the mistakenly received content.",
  "Contact the issuing authority for the approved correction process and keep a record of the request.",
  "Check inventory and ask participants without accusations; report the missing item responsibly.",
  "Pause, check their condition, and redistribute duties or seek staff help rather than rushing them.",
  "Use plain-language instructions, translations where possible, and confirm comprehension.",
  "Acknowledge concern, reduce unnecessary noise and agree a reasonable time or location.",
  "Report limitations honestly, validate results, and propose follow-up checks.",
  "Decline to falsify the report and propose accurate wording about limitations.",
  "Correct the record, apologize, accept responsibility and plan better travel time.",
  "Clarify requirements and limits, ask for supervision or training, and decline unsafe duties.",
  "Document the mistake through the correct process instead of concealing it.",
  "Compare safety, reliability, urgency and downstream consequences; communicate realistic trade-offs and a review plan."
]
for (const item of srtSituations) {
  if (item.category === 'practice' && item.id >= 35 && item.id <= 136) item.solvedAnswer = originalSrtGuidance[item.id - 35]
}
