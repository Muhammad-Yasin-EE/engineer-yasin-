export const feedbackSections=['learn','ebooks','study-practice','scholarships'] as const
export const feedbackCategories=['Content accuracy','Website experience','Suggestion','Other'] as const
export type FeedbackSection=typeof feedbackSections[number]
export type FeedbackInput={section:FeedbackSection;category:typeof feedbackCategories[number];rating:number;message:string}
export function validateFeedback(value:unknown):FeedbackInput {
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid feedback.')
 const v=value as Record<string,unknown>
 if(!feedbackSections.includes(v.section as never)||!feedbackCategories.includes(v.category as never)||!Number.isInteger(v.rating)||Number(v.rating)<1||Number(v.rating)>5||typeof v.message!=='string'||v.message.length>500)throw new Error('Choose a category and a rating from 1 to 5.')
 if(v.website)throw new Error('Invalid form.')
 const message=v.message.trim()
 if(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|https?:\/\/|(?:\+?\d[\s().-]*){9,}/i.test(message))throw new Error('Please remove contact details, long personal numbers and links.')
 return {section:v.section as FeedbackSection,category:v.category as FeedbackInput['category'],rating:Number(v.rating),message}
}
