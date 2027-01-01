// Original practice scenarios, not official selection material.
export const TAT_PICTURE_COUNT = 36
export const mockPictureSets = [[1,2,3,4,5],[10,13,16,19,22],[11,14,17,23,28],[12,18,25,30,36]]
export const additionalGtoScenarios = [
  {
    "id": "original-gto-1",
    "type": "PGT",
    "image_url": "",
    "objective": "PGT — Three-stage crossing: Eight candidates must move a 12 kg training bag through three marked checkpoints in order. They have two planks (2 m and 3 m), four permitted supports spaced no more than 1.5 m apart, and a 6 m rope.",
    "constraints": [
      "All candidates and equipment must finish",
      "red ground is out of bounds",
      "inspect each stable crossing before moving the bag",
      "no jumping or unsupported platforms."
    ]
  },
  {
    "id": "original-gto-2",
    "type": "PGT",
    "image_url": "",
    "objective": "PGT — Shared-resource route: A group of ten must reach a finish platform using a 3 m plank, a 2 m plank and a short rope. The main route has two 2.2 m gaps and an alternative route has three 1.5 m gaps.",
    "constraints": [
      "Only white platforms permit materials",
      "blue waiting platforms can hold people only",
      "no equipment left behind",
      "explain how you avoid congestion and share roles."
    ]
  },
  {
    "id": "original-gto-3",
    "type": "PGT",
    "image_url": "",
    "objective": "PGT — Late rule change: Nine candidates are halfway through a staged exercise when the assessor removes one of two available planks from use. The remaining 3 m plank can span every remaining gap, but only one crossing is permitted at a time.",
    "constraints": [
      "Do not retrieve the removed plank",
      "keep the bag secured",
      "all members remain on permitted surfaces",
      "formulate a revised plan and check team understanding."
    ]
  },
  {
    "id": "original-gto-4",
    "type": "PGT",
    "image_url": "",
    "objective": "PGT — Two loads, one route: Eight candidates must move a light box and a separate tool bag across two safe platforms with two planks. Both loads must arrive undamaged, and one member has volunteered to track equipment.",
    "constraints": [
      "No carrying loose loads over unprotected gaps",
      "only one load at a time",
      "no tying planks",
      "identify priorities, sequence and confirmation of completion."
    ]
  },
  {
    "id": "original-gto-5",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Reduced manpower: Four candidates must bring a sealed training box across two 1.8 m gaps using one 2.5 m plank and a rope, with a white intermediate platform.",
    "constraints": [
      "No jumping",
      "do not rest materials on blue areas",
      "only one person moves at a time",
      "preserve stable support and retrieve the plank."
    ]
  },
  {
    "id": "original-gto-6",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Narrow holding area: Four candidates have a 2.5 m plank and a marked route with three 1.5 m gaps; the middle platform accommodates only two people.",
    "constraints": [
      "One person crosses at a time",
      "never exceed each platform capacity",
      "no contact with red ground",
      "describe sequence and how materials are moved safely."
    ]
  },
  {
    "id": "original-gto-7",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Unequal roles: Five candidates must transfer a light bag through two permitted platforms. One member cannot carry a load but can communicate and check rules. A 3 m plank spans both 2 m gaps.",
    "constraints": [
      "No lifting beyond individual capacity",
      "allocate meaningful roles to everyone",
      "equipment follows permitted route",
      "stop if any support is unstable."
    ]
  },
  {
    "id": "original-gto-8",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Alternative path: Four candidates may use a short route with two 2 m gaps or a longer route with four 1 m gaps. They have one 2.6 m plank and an equipment pouch.",
    "constraints": [
      "All members and pouch finish together",
      "no jumping",
      "compare time and complexity before choosing",
      "use only permitted white supports."
    ]
  },
  {
    "id": "original-gto-9",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Communication problem: Four candidates have reached a midpoint when two interpret the blue-marker rule differently. A white alternative route remains available.",
    "constraints": [
      "Pause movement until rules are clarified",
      "blue permits candidates but not equipment",
      "no contact with red ground",
      "choose a compliant route and communicate roles."
    ]
  },
  {
    "id": "original-gto-10",
    "type": "HGT",
    "image_url": "",
    "objective": "HGT — Equipment handover: A small group must move across three low practice platforms while retaining a single long plank and one light bag. Each gap can be spanned by the plank.",
    "constraints": [
      "The plank cannot be left behind",
      "one candidate at a time",
      "bag must stay secured",
      "explain a handover plan and contingency if the plank shifts."
    ]
  },
  {
    "id": "original-gto-11",
    "type": "FGT",
    "image_url": "",
    "objective": "FGT — Final coordinated crossing: Ten candidates have five minutes remaining to complete a final low-level marked crossing. Two 3 m planks each span all 2 m gaps, and one team member tracks time.",
    "constraints": [
      "No unsafe shortcuts",
      "all members and equipment cross",
      "avoid platform crowding",
      "define a final headcount and time check."
    ]
  },
  {
    "id": "original-gto-12",
    "type": "FGT",
    "image_url": "",
    "objective": "FGT — Fatigue and fairness: A ten-member team must finish a two-stage exercise carrying a light training bag. Two candidates report fatigue; permitted supports remain available.",
    "constraints": [
      "Respect fatigue and stop if someone is unwell",
      "redistribute tasks",
      "no jumping",
      "confirm safe completion rather than maximizing speed alone."
    ]
  },
  {
    "id": "original-gto-13",
    "type": "FGT",
    "image_url": "",
    "objective": "FGT — Last-minute obstruction: In the final group task, one of two routes closes. The remaining path has three permitted white platforms, each gap short enough for the single remaining approved plank.",
    "constraints": [
      "Do not enter closed route",
      "verify support stability",
      "all members cross",
      "explain role changes and how to avoid rushed decisions."
    ]
  },
  {
    "id": "original-gto-14",
    "type": "FGT",
    "image_url": "",
    "objective": "FGT — Finish-line accountability: Nine candidates have moved their first load through a sequence of platforms. A second light pouch remains at the midpoint, and a member notices it before the final whistle.",
    "constraints": [
      "Do not abandon required material",
      "use permitted routes only",
      "maintain communication",
      "decide whether and how to complete within time without risking safety."
    ]
  },
  {
    "id": "original-gto-15",
    "type": "CT",
    "image_url": "",
    "objective": "CT — Select and brief assistants: You are given two assistants, a training pouch and a two-gap low-level crossing with white supports. A plank spans each gap.",
    "constraints": [
      "Commander may brief and direct according to assessor rules",
      "assistants follow one clear sequence",
      "no red contact",
      "explain verification and a fallback."
    ]
  },
  {
    "id": "original-gto-16",
    "type": "CT",
    "image_url": "",
    "objective": "CT — Conflicting suggestions: Two assistants disagree about whether to use a short or long permitted route. Both can be crossed using the approved plank, but the shorter route has a smaller holding platform.",
    "constraints": [
      "Ask for reasons briefly",
      "obey platform capacity",
      "assign tasks",
      "communicate final decision and check understanding before movement."
    ]
  },
  {
    "id": "original-gto-17",
    "type": "CT",
    "image_url": "",
    "objective": "CT — New restriction: The assessor declares one previously planned support unavailable just before the command task starts. A longer white route remains, with each gap within plank length.",
    "constraints": [
      "Do not use unavailable support",
      "give revised briefing",
      "identify stopping criteria",
      "retain and account for the training bag."
    ]
  },
  {
    "id": "original-gto-18",
    "type": "CT",
    "image_url": "",
    "objective": "CT — Delegated responsibility: You are directing three assistants to move a light training box through two checkpoints using one approved plank and a rope. One assistant has not understood the handover order.",
    "constraints": [
      "Confirm instructions through a repeat-back",
      "no jumping",
      "safe stable surfaces only",
      "maintain calm authority and verify final headcount."
    ]
  }
]
export const additionalGpeScenarios = [
  {
    "id": "gpe-original-1",
    "image_url": "",
    "narrative": "At 09:00, eight volunteers are 2 km east of a community centre. A flooded lane blocks the direct road to the clinic, where supplies are urgently needed by 09:45. A person at the centre needs an ambulance call, and a school group expects assistance by 10:30. You have one van, two working phones and a safe alternate 5 km road. List priorities, delegate roles, estimate travel and communication time, and plan contingencies."
  },
  {
    "id": "gpe-original-2",
    "image_url": "",
    "narrative": "At 14:10, a team of seven is returning from an event. A bus has broken down near a busy road, a missing participant is reported at the venue 3 km away, and the venue closes at 15:30. You have a driver, a four-seat car, maps and two phones. Plan safe contact with appropriate authorities, resource allocation, meeting point and deadlines; do not assume everyone can fit in the car."
  },
  {
    "id": "gpe-original-3",
    "image_url": "",
    "narrative": "At 07:40, a village has lost water supply. A clinic needs safe drinking water by 09:00, a school opens at 08:30, and a repair team can arrive at 10:00. Your group of six has a pickup, a phone and access to a verified supply depot 4 km away. Allocate people and transport, distinguish immediate needs from repairs, and explain how you verify water safety and communicate delays."
  }
]
export const additionalSnakeScenarios = [
  {
    "id": "snake-original-1",
    "image_url": "",
    "narrative": "At a supervised team race checkpoint, one member loses grip on the team prop and another keeps moving. The team is close to its target. Explain how you restore coordination, follow the assessor's rules and finish without leaving anyone behind."
  },
  {
    "id": "snake-original-2",
    "image_url": "",
    "narrative": "Two members disagree about pace at a crowded marked obstacle. A quieter member says they feel fatigued. Describe the immediate communication, safe adjustment of roles and how you maintain team morale without pressuring anyone."
  },
  {
    "id": "snake-original-3",
    "image_url": "",
    "narrative": "The team notices it has missed a required checkpoint while the competing group advances. Describe how you acknowledge the error, consult the assessor if needed, reorganize the team and continue fairly."
  }
]
export const ioPracticeScenarios = [
  "Standard practice: Plan a safe sequence for the ten existing obstacle stations within the three-minute session. Follow the assessor's actual instructions.",
  "Practice case A: A supervised 180-second course has four low-risk warmup obstacles near the start (estimated 12, 15, 18 and 15 seconds), three mid-course balance tasks (20 seconds each), and three longer tasks (25 seconds each). Allow transition time. Explain how you prioritize reachable tasks, maintain safe pacing and stop when instructed.",
  "Practice case B: The usual first station is temporarily closed. Two alternative supervised low-level obstacles are available nearby; a higher-mark station is farther away and has a queue. Explain your revised sequence, time buffer and decision criteria without attempting any unauthorized obstacle.",
  "Practice case C: Halfway through the supervised 180-second session, you have 85 seconds remaining and notice fatigue. Several simpler approved stations remain nearby, while the highest-mark station has a waiting line. Explain your safe, realistic selection, time checks and when you would stop."
]
export const interviewTracks = [
  "Balanced interview",
  "Personal evidence and reflection",
  "Ethical judgment and teamwork",
  "Reasoning under uncertainty"
]
export const pifPracticeReviews = [
  "Review the five sections for truthful, consistent dates and details; do not enter invented information.",
  "Practice explaining a gap or change in your academic record using only your actual circumstances.",
  "Review your real interests, responsibilities and achievements; prepare an honest example of each.",
  "Practice answering follow-up questions about a setback, a change of plan and an area for improvement."
]
