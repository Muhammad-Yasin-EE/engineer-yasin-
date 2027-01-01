// Independently written practice guides; no recalled or confidential exam content.
export type EditorialGuide = { slug: string; title: string; summary: string; category: string; published: string; sections: {heading:string; body:string}[]; links: {label:string; href:string}[] }
export const editorialGuides: EditorialGuide[] = [
  {
    "slug": "pma-long-course-study-roadmap",
    "title": "PMA Long Course preparation: a practical study roadmap",
    "summary": "Build a subject-by-subject routine for PMA preparation, from your first diagnostic test to a timed mock and document checklist.",
    "category": "Army",
    "sections": [
      {
        "heading": "Start with the correct intake",
        "body": "Use the current Army recruitment notice to confirm the entry route, age and educational requirements, documents and application window. Keep a copy of the notice. Do not rely on a screenshot or an old preparation video for eligibility."
      },
      {
        "heading": "Establish a baseline",
        "body": "Take a short verbal, non-verbal and academic practice test without looking at notes. Record correct, incorrect and unanswered responses separately. For every error, write whether you misunderstood the question, forgot a concept, made a calculation error or ran out of time."
      },
      {
        "heading": "Build a weekly cycle",
        "body": "On days one and two, review weak topics for 25 minutes and solve 15 untimed problems. On days three and four, combine two skills in a timed set. Day five is for reviewing your error log; day six is a mixed mock. Leave day seven for rest and a short recap. Repeat as appropriate to your schedule."
      },
      {
        "heading": "Study academic fundamentals",
        "body": "Revisit ratios, percentages, simple equations, basic physics, reading comprehension and grammar based on the announced syllabus. Explain each answer in your own words. Start with easy questions, then work on unfamiliar examples instead of memorizing a list."
      },
      {
        "heading": "Get ready for test day",
        "body": "Know the official instructions, location and permitted documents in advance. Practice on a device if the test format calls for it. Organize travel and sleep; do not try a completely new routine on test day. Test formats can vary."
      }
    ],
    "links": [
      {
        "label": "Army preparation hub",
        "href": "/army"
      },
      {
        "label": "Original skills practice",
        "href": "/practice"
      },
      {
        "label": "Official selection board and recruitment links",
        "href": "https://www.issb.gov.pk/"
      }
    ],
    "published": "2027-01-01"
  },
  {
    "slug": "pn-cadet-preparation-checklist",
    "title": "PN Cadet preparation: a structured checklist",
    "summary": "A practical, independent guide to organizing Navy entrance preparation, academic revision and practice without relying on recalled exam questions.",
    "category": "Navy",
    "sections": [
      {
        "heading": "Check the current Navy notice",
        "body": "Start from Pakistan Navy's official advertisements and recruitment information. Confirm the branch and entry scheme, age, education and required documents for that specific intake. Keep the notice rather than relying on a permanent eligibility table."
      },
      {
        "heading": "Plan three study blocks",
        "body": "Use one block for reasoning, one for quantitative or science fundamentals where relevant and one for English. For example: 20 minutes reviewing concepts, 20 minutes solving fresh examples and 10 minutes checking errors. Adapt the subjects to the actual announcement."
      },
      {
        "heading": "Build a formula notebook",
        "body": "For each formula, write its meaning, units and one solved example. For speed, distance and time, first convert units; for percentage problems, identify the original quantity. Review formulas by solving a question rather than reciting them."
      },
      {
        "heading": "Practice careful reading",
        "body": "In timed sets, underline mentally any words such as NOT, EXCEPT, total or difference. If unsure, eliminate clearly inconsistent options and note the topic for review after the test. Do not confuse confidence with accuracy."
      },
      {
        "heading": "Track progress",
        "body": "Record a weekly mixed-test result and time used. An improvement in accuracy at the same time limit is more useful than repeatedly answering the same questions. Build a plan around error patterns, not around a predicted selection result."
      }
    ],
    "links": [
      {
        "label": "Navy preparation hub",
        "href": "/navy"
      },
      {
        "label": "Original skills practice",
        "href": "/practice"
      },
      {
        "label": "Pakistan Navy official site",
        "href": "https://www.paknavy.gov.pk/"
      }
    ],
    "published": "2027-01-01"
  },
  {
    "slug": "paf-initial-test-study-guide",
    "title": "PAF initial test preparation: how to revise effectively",
    "summary": "Prepare by choosing the relevant Air Force entry, mapping the announced subjects, building reasoning skills and reviewing mistakes.",
    "category": "Air Force",
    "sections": [
      {
        "heading": "Choose the entry that matches your goals",
        "body": "Different Air Force routes may have different academic and other requirements. Read the current recruitment advertisement for the route you plan to apply to and confirm details through official channels."
      },
      {
        "heading": "Create a subject checklist",
        "body": "Separate the syllabus into specific topics, marking each as new, needs practice or confident. Where mathematics is required, revise fractions, algebra, rates and geometry. For relevant science subjects, work through concepts and units from your own textbook."
      },
      {
        "heading": "Practice reasoning systematically",
        "body": "For number patterns, check differences, multiplication and alternating rules. For verbal analogies, name the relationship before looking at the options. For shapes, compare the change in orientation and position independently."
      },
      {
        "heading": "Time one skill at a time",
        "body": "Work untimed until you can explain a method. Then use short timed sets and review them before raising difficulty. Keep a separate record of mistakes caused by rushing so that you can improve pace without guessing blindly."
      },
      {
        "heading": "Finish with a balanced mock",
        "body": "A few days before a practice milestone, combine the subjects you have studied. Correct the mock, revisit the two weakest topics, and avoid relying on memorized so-called leaked questions. Practice is preparation, not a prediction of selection."
      }
    ],
    "links": [
      {
        "label": "PAF preparation hub",
        "href": "/paf"
      },
      {
        "label": "Original skills practice",
        "href": "/practice"
      },
      {
        "label": "Official recruitment links",
        "href": "https://www.issb.gov.pk/"
      }
    ],
    "published": "2027-01-01"
  },
  {
    "slug": "issb-interview-and-self-reflection",
    "title": "ISSB preparation: honest self-reflection and interview practice",
    "summary": "A practical guide to communicating clearly, reflecting on real experiences, and preparing for ISSB without scripted personalities.",
    "category": "ISSB",
    "sections": [
      {
        "heading": "Understand the purpose",
        "body": "ISSB describes a flexible selection system that considers candidates across individual and group assessment dimensions. Treat preparation as a way to communicate clearly, understand yourself and practise collaboration—not as a way to imitate a prescribed personality."
      },
      {
        "heading": "Build an evidence journal",
        "body": "Write about a real occasion when you helped a group, made a mistake, resolved a disagreement or learned a difficult skill. Record what happened, your responsibility, the action you took and what you learned. Use real experiences rather than invented achievements."
      },
      {
        "heading": "Practise concise answers",
        "body": "Ask yourself one question at a time: Why are you interested in your chosen career? What have you learned from a setback? What would you improve about your study habits? Answer in a few sentences, then explain with a genuine example if asked."
      },
      {
        "heading": "Learn to listen and collaborate",
        "body": "In group discussions, summarize another person's point before disagreeing. Ask a helpful question, give others a chance to speak and distinguish evidence from opinion. Good practice is respectful communication, not dominating the group."
      },
      {
        "heading": "Check official instructions",
        "body": "Read current ISSB instructions for reporting and permitted materials. Avoid claims that a question bank, personality script or coaching method guarantees selection."
      }
    ],
    "links": [
      {
        "label": "ISSB preparation hub",
        "href": "/issb"
      },
      {
        "label": "Official ISSB selection system",
        "href": "https://www.issb.gov.pk/selection-system"
      },
      {
        "label": "ISSB official website",
        "href": "https://www.issb.gov.pk/"
      }
    ],
    "published": "2027-01-01"
  },
  {
    "slug": "thirty-day-study-plan",
    "title": "A flexible 30-day Armed Forces preparation plan",
    "summary": "A reusable study plan built around diagnostics, spaced revision, targeted practice and a final review—without expensive resources.",
    "category": "Study planning",
    "sections": [
      {
        "heading": "Days 1–3: diagnose",
        "body": "Use one short mixed practice set each day. Create a table with columns for topic, result, time and reason for error. Choose the three weak areas that recur. Read the official requirements for your selected entry before deciding what to study."
      },
      {
        "heading": "Days 4–10: fundamentals",
        "body": "Spend your first study block on one weak concept, your second on new practice questions and your last five minutes writing what you learned. Alternate subjects. Use your own notes and textbooks before searching for more resources."
      },
      {
        "heading": "Days 11–17: develop accuracy",
        "body": "Mix questions from the weak areas with questions you can already answer. After each set, solve incorrect questions again without viewing the solution. If you still make the same error, return to the concept and make a fresh example."
      },
      {
        "heading": "Days 18–24: controlled timing",
        "body": "Try realistic timed practice using the format relevant to your entry. Record completed, correct and unanswered questions. Review each session; if you become less accurate, reduce the difficulty or pace temporarily."
      },
      {
        "heading": "Days 25–30: consolidate",
        "body": "Use short mixed mocks and spaced revision, review your notes and official instructions, and arrange required documents. On the last day, keep study light. This plan is adaptable: shorten or extend blocks to match school, work and family commitments."
      }
    ],
    "links": [
      {
        "label": "Study planner",
        "href": "/study-planner"
      },
      {
        "label": "Free original practice",
        "href": "/practice"
      },
      {
        "label": "Mock tests",
        "href": "/quizzes"
      }
    ],
    "published": "2027-01-01"
  },
  {
    "slug": "verbal-reasoning-methods",
    "title": "Verbal reasoning: five methods for unfamiliar questions",
    "summary": "Learn original, worked examples for number sequences, analogies, coding, classification and logical deductions.",
    "category": "Reasoning",
    "sections": [
      {
        "heading": "Number patterns",
        "body": "Example: 6, 11, 18, 27, ?. The differences are 5, 7 and 9, increasing by two. The next difference is 11, so the answer is 38. Check the full sequence instead of relying on the first two terms."
      },
      {
        "heading": "Analogies",
        "body": "Example: thermometer is to temperature as stopwatch is to what? The relationship is an instrument measuring a quantity. A stopwatch measures elapsed time. Name the relationship before selecting an option."
      },
      {
        "heading": "Coding and decoding",
        "body": "Example: if each letter advances two places, MAP becomes OCR. Applying the same shift to PEN gives RGP. Keep the rule consistent across all positions."
      },
      {
        "heading": "Classification",
        "body": "Example: 16, 25, 36, 48. The first three are perfect squares (4 squared, 5 squared, 6 squared); 48 is not. Think about a shared property rather than the numerical size."
      },
      {
        "heading": "Logical deduction",
        "body": "All notebooks are stationery. Some stationery is recycled. It does not follow that some notebooks are recycled: the recycled items might all be other kinds of stationery. Separate what is stated from what merely seems possible."
      },
      {
        "heading": "Practise the method",
        "body": "Attempt the site's original practice set, explain incorrect answers and return after a break to solve them again without notes. The worked examples here are independent practice, not official or recalled examination questions."
      }
    ],
    "links": [
      {
        "label": "Free original skills practice",
        "href": "/practice"
      },
      {
        "label": "Initial test hub",
        "href": "/prep"
      },
      {
        "label": "Study planning",
        "href": "/blog/thirty-day-study-plan"
      }
    ],
    "published": "2027-01-01"
  }
]
export const getEditorialGuide = (slug: string) => editorialGuides.find(guide => guide.slug === slug)
