import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { requireAdmin } from '@/lib/supabase/require-admin'

export async function POST(request: Request) {
  try {
    const denied = await requireAdmin()
    if (denied) return denied
    const payload = await request.json()
    const { title, description, category, questions } = payload

    if (typeof title !== 'string' || !title.trim() || typeof description !== 'string' || !description.trim() || typeof category !== 'string' || !category.trim() || !Array.isArray(questions) || questions.length > 500) {
      return NextResponse.json({ error: 'Invalid JSON format. Please use the template provided.' }, { status: 400 })
    }

    if (questions.length === 0) {
      return NextResponse.json({ error: 'The quiz must have at least one question.' }, { status: 400 })
    }

    if (!questions.every(q => q && typeof q.question_text === 'string' && q.question_text.trim()
      && Array.isArray(q.options) && q.options.length === 4
      && q.options.every((opt: unknown) => typeof opt === 'string' && opt.trim())
      && Number.isInteger(q.correct_option_index) && q.correct_option_index >= 0 && q.correct_option_index < 4)) {
      return NextResponse.json({ error: 'Each question needs text, four non-empty choices and an answer index from 0 to 3.' }, { status: 400 })
    }

    const supabase = createAdminClient()

    // 1. Insert the Quiz
    const { data: quizData, error: quizError } = await supabase
      .from('quizzes')
      .insert({
        title: title.trim(),
        description: description.trim(),
        category: category.trim(), is_paid:false, price:0
      })
      .select()
      .single()

    if (quizError || !quizData) {
      console.error('Quiz creation error:', quizError)
      return NextResponse.json({ error: 'Failed to create quiz record.' }, { status: 500 })
    }

    const quizId = quizData.id

    // 2. Format Questions
    const formattedQuestions = questions.map((q: any) => {
      if (!q.question_text || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correct_option_index !== 'number') {
        throw new Error(`Invalid question format for question: "${q.question_text || 'Unknown'}"`)
      }
      return {
        quiz_id: quizId,
        question_text: q.question_text.trim(),
        options: q.options.map((opt: string) => String(opt).trim()),
        correct_option_index: q.correct_option_index
      }
    })

    // 3. Insert Questions in Bulk
    const { error: questionsError } = await supabase
      .from('quiz_questions')
      .insert(formattedQuestions)

    if (questionsError) {
      console.error('Questions insertion error:', questionsError)
      // Attempt to clean up the empty quiz if questions fail
      await supabase.from('quizzes').delete().eq('id', quizId)
      return NextResponse.json({ error: 'Failed to insert questions. Quiz creation was aborted.' }, { status: 500 })
    }

    // 4. Send notification
    await supabase.from('notifications').insert({
      title: `New ${category} Quiz Available!`,
      message: `Practice questions on "${title}" now.`,
      link: `/prep/quiz/${quizId}`
    })

    return NextResponse.json({ success: true, quizId, questionsCount: formattedQuestions.length })
  } catch (error: any) {
    console.error('Bulk upload Error:', error)
    return NextResponse.json({ error: 'Could not upload the quiz.' }, { status: 500 })
  }
}
