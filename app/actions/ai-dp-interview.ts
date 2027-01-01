'use server'

import { interviewTracks } from '@/lib/data/issbPracticeExpansion'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function chatWithDpInterview(
  messageHistory: { role: 'user' | 'model', content: string }[], 
  newMessage: string, 
  pifData: any,
  questionCount: number,
  track = 0
) {
  if (!process.env.GEMINI_API_KEY) {
    return { error: 'GEMINI_API_KEY is not configured in the server environment.' }
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' })
    
    // Extract PIF data to a readable string for the prompt
    const pifString = JSON.stringify(pifData, null, 2)

    let systemPrompt = `You are the Deputy President (DP) of ISSB, conducting a challenging independent practice interview for a candidate aiming to join the Armed Forces.
    
Candidate's Bio-Data (PIF) Form:
${pifString}

Practice focus: ${interviewTracks[track] || interviewTracks[0]}. Adapt the questions to this focus and ask for real examples where applicable. This is a practice simulation, not an official selection outcome.
Interview Rules:
1. You must cross-question the candidate professionally based on their PIF data and their previous answers. (e.g. if their father has a low income but they study in an expensive school, ask why).
2. Keep your questions very short and direct (1-3 sentences max).
3. Remain direct, respectful and demanding without insults.
4. Respond naturally but strictly to what the candidate just said, and then immediately ask your next question.
5. You are currently on question ${questionCount} out of 15.
`

    if (questionCount >= 15) {
      systemPrompt += `
CRITICAL INSTRUCTION: This is the END of the interview. Do NOT ask another question. 
Instead, drop the persona and output a final evaluation in EXACTLY this JSON format (no markdown tags):
{
  "evaluation": "Pass" or "Fail",
  "score": a number from 1 to 10,
  "confidence": "brief comment on confidence",
  "truthfulness": "brief comment on truthfulness",
  "logic": "brief comment on logical consistency",
  "finalRemarks": "One concluding sentence."
}`
    }

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        // We omit the dummy model response because messageHistory ALWAYS starts with a model message (the greeting).
        // This ensures the history perfectly alternates: user(prompt) -> model(greeting) -> user(response) -> etc.
        ...messageHistory.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.content }]
        }))
      ],
      generationConfig: {
        maxOutputTokens: questionCount >= 15 ? 800 : 500, // Save tokens but give enough room
        temperature: 0.4,
      },
    })

    const result = await chat.sendMessage(newMessage)
    const response = await result.response
    let text = response.text().trim()
    
    // If it's the final question, we need to parse JSON
    let evaluationData = null;
    if (questionCount >= 15) {
      try {
         // clean markdown if the AI hallucinated it despite instructions
         text = text.replace(/```json/g, '').replace(/```/g, '').trim()
         evaluationData = JSON.parse(text)
         text = "INTERVIEW_COMPLETE"
      } catch (e) {
         console.error("Failed to parse evaluation JSON", text)
         text = "INTERVIEW_COMPLETE_ERROR"
      }
    }

    return { success: true, text, evaluationData }

  } catch (error: any) {
    console.error('DP AI Interview Error:', error)
    
    // Check if it's a 503 high demand error
    if (error.message && error.message.includes('503')) {
      return { error: 'The AI Deputy President is currently assessing another candidate due to high demand on Google servers. Please wait a few moments and try answering again.' }
    }
    
    return { error: error.message || 'An error occurred while connecting to the AI.' }
  }
}
