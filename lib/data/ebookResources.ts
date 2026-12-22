export const ebookSubjects = ['Mathematics', 'Science', 'English', 'Programming', 'Engineering', 'Economics'] as const
export type EbookSubject = (typeof ebookSubjects)[number]

export interface EbookResource {
  id: string
  title: string
  subject: EbookSubject
  publisher: string
  level: string
  description: string
  url: string
  image?: string
}

// Link to the original publishers rather than unauthorized PDF copies.
export const ebookResources: EbookResource[] = [
  { id: 'precalculus', title: 'Precalculus 2e', subject: 'Mathematics', publisher: 'OpenStax', level: 'College', description: 'Review functions, algebra and trigonometry before calculus.', url: 'https://openstax.org/details/books/precalculus-2e' },
  { id: 'statistics', title: 'Introductory Statistics 2e', subject: 'Mathematics', publisher: 'OpenStax', level: 'College', description: 'Study probability, data analysis and introductory statistics.', url: 'https://openstax.org/details/books/introductory-statistics-2e' },
  { id: 'physics', title: 'College Physics 2e', subject: 'Science', publisher: 'OpenStax', level: 'College', description: 'Explore mechanics, waves, electricity and other core physics topics.', url: 'https://openstax.org/details/books/college-physics-2e' },
  { id: 'chemistry', title: 'Chemistry 2e', subject: 'Science', publisher: 'OpenStax', level: 'College', description: 'Learn chemical principles, reactions and the properties of matter.', url: 'https://openstax.org/details/books/chemistry-2e' },
  { id: 'biology', title: 'Biology 2e', subject: 'Science', publisher: 'OpenStax', level: 'College', description: 'Study cells, genetics, evolution and the diversity of living things.', url: 'https://openstax.org/details/books/biology-2e' },
  { id: 'writing', title: 'Writing Guide', subject: 'English', publisher: 'OpenStax', level: 'College', description: 'Strengthen academic reading, composition and communication skills.', url: 'https://openstax.org/details/books/writing-guide' },
  { id: 'python', title: 'The Python Tutorial', subject: 'Programming', publisher: 'Python documentation', level: 'Programming fundamentals', description: 'Learn Python syntax, functions, modules and data structures from the official tutorial.', url: 'https://docs.python.org/3/tutorial/' },
  { id: 'eecs', title: 'Introduction to Electrical Engineering and Computer Science I', subject: 'Engineering', publisher: 'MIT OpenCourseWare', level: 'Undergraduate', description: 'Read course notes on electrical engineering, software design and systems.', url: 'https://ocw.mit.edu/courses/6-01sc-introduction-to-electrical-engineering-and-computer-science-i-spring-2011/' },
  { id: 'calculus', title: 'Calculus Volume 1', subject: 'Mathematics', publisher: 'OpenStax', level: 'College', description: 'Review functions, limits, derivatives and introductory integration through an open calculus textbook.', url: 'https://openstax.org/books/calculus-volume-1/pages/1-introduction' },
  { id: 'principles-economics', title: 'Principles of Economics 3e', subject: 'Economics', publisher: 'OpenStax', level: 'College', description: 'Explore economic concepts and the role of markets through the publisher’s open textbook.', url: 'https://openstax.org/books/principles-economics-3e/pages/index' },
  { id: 'cs50', title: 'CS50 Introduction to Computer Science', subject: 'Programming', publisher: 'Harvard OpenCourseWare', level: 'Introductory', description: 'Public course materials covering programming and computational problem solving.', url: 'https://cs50.harvard.edu/x/' },
  { id: 'mit-circuit-course', title: 'Circuits and Electronics', subject: 'Engineering', publisher: 'MIT OpenCourseWare', level: 'Undergraduate', description: 'Study lecture resources and problem sets for the introductory circuits course.', url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/' },
]

export function filterEbookResources(query: string, subject: EbookSubject | 'All'): EbookResource[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return ebookResources.filter(resource => {
    const text = [resource.title, resource.subject, resource.publisher, resource.level, resource.description].join(' ').toLowerCase()
    return (subject === 'All' || resource.subject === subject) && terms.every(term => text.includes(term))
  })
}
