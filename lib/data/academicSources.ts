export type PracticeSource={id:string;title:string;provider:string;description:string;url:string;subject:string;image?:string}
export const officialPracticeSources:PracticeSource[]=[
 {id:'nust-net',title:'NUST Entry Test · Sample Tests',provider:'NUST',description:'NUST’s official FAQ confirms its computer-based and paper-based sample tests. Follow the admissions portal link for the Sample Test.',url:'https://nust.edu.pk/faqs/can-i-get-some-sample-test-papers-of-nust-entry-test/',subject:'Mathematics'},
 {id:'sat-practice',title:'SAT · Official Paper Practice Tests',provider:'College Board',description:'Official downloadable full-length practice tests, answer explanations and scoring materials.',url:'https://satsuite.collegeboard.org/practice/practice-tests/paper',subject:'English'},
 {id:'mit-circuits',title:'Circuits and Electronics · MIT Course Exams',provider:'MIT OpenCourseWare',description:'Actual historical course exams and practice exams from MIT’s 6.002 undergraduate course.',url:'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/',subject:'Engineering'},
 {id:'british-council',title:'English Level Test',provider:'British Council LearnEnglish',description:'Provider-hosted English grammar and vocabulary assessment. Registration may be required; it is not a formal qualification.',url:'https://learnenglish.britishcouncil.org/english-levels/online-english-level-test',subject:'English'}
]
export const academicImages:Record<string,string>={Mathematics:'/images/academic/math.webp',Science:'/images/academic/science.webp','General Science':'/images/academic/science.webp',English:'/images/academic/library.webp',Programming:'/images/academic/programming.webp',Engineering:'/images/academic/engineering.webp','Learning guides':'/images/academic/library.webp','Study tools':'/images/academic/classroom.webp','Logical Reasoning':'/images/academic/math.webp'}
export function academicImage(subject:string){return academicImages[subject]||'/images/academic/classroom.webp'}
// Earlier local scholarship assets included incorrect recruitment material and outdated campaigns.
// Only preserve explicitly configured image URLs outside the old bundled image directory.
export function scholarshipImage(image:string|undefined,kind:'campus'|'international'|'intermediate'|'aid'='campus'){
 if(image&&((image.startsWith('https://')&&!image.includes('engineeryasin.xyz/images/'))||image.startsWith('/images/academic/')||image.startsWith('/uploads/')))return image
 return kind==='campus'?'/images/academic/classroom.webp':kind==='international'?'/images/academic/library.webp':kind==='intermediate'?'/images/academic/classroom.webp':'/images/academic/library.webp'
}
