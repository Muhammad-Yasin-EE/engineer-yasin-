export const learningSections = ['learn','ebooks','study-practice'] as const
export type LearningSection = (typeof learningSections)[number]
export function learningSection(path:string):LearningSection|null{
  if(path==='/learn'||/^\/learn\/[a-z0-9-]+\/?$/.test(path))return 'learn'
  if(path==='/ebooks')return 'ebooks'
  if(path==='/study-practice')return 'study-practice'
  return null
}
