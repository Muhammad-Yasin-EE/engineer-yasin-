import type {CmsPage,Block} from '../cms/model'
function guide(slug:string,title:string,description:string,sections:[string,string][],link?:{url:string;text:string}):CmsPage{
 const blocks:Block[]=sections.flatMap(([heading,text],i)=>[{id:slug+'-h'+i,kind:'heading',text:heading,url:''},{id:slug+'-p'+i,kind:'text',text,url:''}])
 if(link)blocks.push({id:slug+'-link',kind:'button',text:link.text,url:link.url})
 return {id:slug,slug,title,description,blocks}
}
export const academicGuides:CmsPage[]=[
 guide('study-plan','Build a realistic weekly study plan','A flexible approach for balancing lectures, assignments and revision.',[
 ['Start with a short inventory','Write down the subjects you are studying, the topics you find difficult, and the next important deadlines. Separate fixed commitments like lectures and travel from flexible study tasks. Choose a small number of priorities rather than trying to do everything at once.'],
 ['Plan around learning outcomes','Instead of writing “study mathematics,” choose a task you can check: solve three equations independently, explain the method in your own words, and correct any mistakes. Assign tasks to the days when you have enough time and energy. Leave breaks and buffer time.'],
 ['Review actively','After reading a lesson, close the book and write what you remember. Attempt questions before checking answers. Revisit mistakes a few days later; returning to material over multiple sessions helps you identify what you can genuinely recall.'],
 ['Adjust weekly','At the end of the week, compare your plan with what you actually completed. Move unfinished work into a realistic next plan rather than adding excessive sessions. Set aside time for rest, sleep, family and other responsibilities.']
 ],{text:'Open the study workspace',url:'/learn'}),
 guide('university-application-checklist','University application checklist for Pakistani students','Organize your program choices and verify the requirements before applying.',[
 ['Choose a program before choosing a deadline','Compare the subjects taught, accreditation where relevant, learning facilities, travel or accommodation needs, and financial aid. A course that suits your interests and constraints is more useful than selecting only by a familiar university name.'],
 ['Verify the current intake','Open the university’s official admissions page. Identify the program, campus and intake you are considering. Record the announced eligibility criteria, application deadline, documents, testing requirements and official contact point. Pages for previous semesters may not apply to the upcoming intake.'],
 ['Prepare a private checklist','Create a checklist of documents requested by the university, academic results, application form and any admission test information. Do not share identity documents, passwords or payment details on unofficial websites or public messages. Use the university’s own secure portal for submissions.'],
 ['Track confirmations','After completing an application through the official portal, keep confirmation records privately. Check the provider’s official announcements for admission lists or further instructions. Requirements can change; our directory is an independent starting point, not the final authority.']
 ],{text:'Browse official admissions sources',url:'/admissions'}),
 guide('scholarship-search-checklist','How to evaluate a scholarship opportunity','Check original sources, eligibility and coverage before relying on an award.',[
 ['Confirm who funds the program','Find the scholarship provider’s own website, or the financial aid office of a participating university. A forwarded screenshot or social-media post may be incomplete or outdated. Confirm the program name and year directly.'],
 ['Read what the scholarship covers','Compare tuition support, accommodation, transport or books if listed. A scholarship may cover only part of the study costs and may be subject to continuing eligibility. Do not assume an award is guaranteed or fully funded simply because a post says so.'],
 ['Check eligibility and dates','Record the applicant category, academic requirements and submission date specified by the provider. Check whether an admission application is separate from the scholarship application. If a page contains an old deadline, ask the relevant office whether a new intake has been announced.'],
 ['Protect your information','Avoid giving your personal documents, bank details or passwords to unofficial scholarship agents. Follow the verified institution’s official process, and discuss unfamiliar requests with a trusted adult or university adviser.']
 ],{text:'See official HEC scholarship directory',url:'https://www.hec.gov.pk/english/scholarshipsgrants/pages/default.aspx'}),
 guide('mathematics-problem-solving','Mathematics: a step-by-step problem-solving method','Use units, equations and checks to avoid common calculation errors.',[
 ['Translate the question','Identify the quantity being asked for and list known information, including units. Replace words with symbols only after understanding the relationship. For example, if three times a number plus seven equals twenty-two, write 3x + 7 = 22.'],
 ['Solve systematically','Apply the same operation to both sides of an equation. In the example, subtract 7 to get 3x = 15 and divide by 3 to get x = 5. For geometry, draw a simple diagram and label the relevant lengths or angles.'],
 ['Check the answer','Substitute x = 5 into the original equation: 3(5) + 7 = 22. For measurements, check the unit as well as the number. An area expressed as a length is a sign that the calculation needs review.'],
 ['Keep an error log','When a question goes wrong, write the specific reason: missing unit, mistaken sign, incorrect formula or misunderstood wording. Solve a similar question later without looking at the answer. The aim is to understand the method, not memorize a result.']
 ],{text:'Practice mathematics questions',url:'/study-practice'}),
 guide('academic-english','Improve academic English through regular practice','Work on reading, grammar, vocabulary and clear explanations.',[
 ['Read for meaning','Start with a short paragraph from a textbook or course note. Identify its main claim and the supporting details. Explain the paragraph in your own words without changing its meaning.'],
 ['Build vocabulary in context','When you find a new term, write a simple definition and an original example sentence. Notice whether the word is a noun, verb, adjective or adverb. Compare similar words and learn their differences through use rather than memorizing a long list.'],
 ['Make grammar practical','Check that a sentence has a clear subject and verb, consistent tense, and understandable punctuation. Read your writing aloud if that helps, or ask a classmate or teacher for feedback. Focus on clarity rather than making every sentence sound complicated.'],
 ['Revise a paragraph','Write a short paragraph explaining a topic from your studies. Read it again for the main idea, supporting evidence and sentence structure. Correct one issue at a time, then compare the revision with the original.']
 ],{text:'Find English practice resources',url:'/study-practice'}),
 guide('electrical-engineering-basics','Electrical engineering: understanding voltage, current and resistance','Learn three circuit concepts with a simple theoretical worked example.',[
 ['Different quantities, different units','Voltage is the difference in electric potential between two points, measured in volts. Electric current is the rate of flow of charge, measured in amperes. Resistance is opposition to current through a component, measured in ohms.'],
 ['Apply Ohm’s law to a model','For an ideal ohmic resistor under constant physical conditions, V = IR. In a theoretical circuit with 6 V across a 3 Ω resistor, current is V/R = 6/3 = 2 A. This is a paper calculation, not advice to build or work on energized circuits.'],
 ['Check power','For that resistor model, electrical power is P = VI = 6 × 2 = 12 W. Notice that volts multiplied by amperes give watts. In practical engineering, component ratings and safe procedures must be checked by a qualified instructor.'],
 ['Build conceptual confidence','Draw schematic circuits on paper and ask how current changes when resistance changes while voltage is constant. Learn series and parallel relationships using textbook problems or low-risk virtual simulation. Keep calculations separate from physical equipment.']
 ],{text:'Explore open engineering textbooks',url:'/ebooks'})
]
