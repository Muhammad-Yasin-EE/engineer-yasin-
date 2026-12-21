'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { UUID_PATTERN, getGeneratedPracticeQuiz, scoreAnswers } from '@/lib/data/practiceQuiz'

export async function loadPracticeQuiz(id: string) {
  const generated = getGeneratedPracticeQuiz(id)
  if (generated) return generated
  if (!UUID_PATTERN.test(id)) return null
  const supabase = await createClient()
  const { data: quiz, error } = await supabase.from('quizzes').select('*').eq('id', id).maybeSingle()
  if (error || !quiz) return null
  if (quiz.is_paid === true) {
    const { data: allowed, error: accessError } = await supabase.rpc('can_access_portal_quiz', {target_quiz:id})
    if (accessError || allowed !== true) return {
      id, title:quiz.title, category:quiz.category || 'Practice Test',
      description:quiz.description || 'Premium practice test.', limitMinutes:25,
      isNonVerbal:false, questions:[], locked:true, price:Number(quiz.price),
    }
  }
  const { data, error: questionError } = await supabase.from('quiz_questions')
    .select('id,question_text,options,correct_option_index').eq('quiz_id', id)
    .order('created_at', { ascending: true }).order('id', { ascending: true }).limit(500)
  if (questionError || !data?.length) return null
  return {
    id, title: quiz.title, category: quiz.category || 'Practice Test',
    description: quiz.description || 'Practice with timed questions.',
    limitMinutes: Math.min(120, Math.max(1, Number(quiz.time_limit_minutes) || 25)),
    isNonVerbal: false, questions: data,
  }
}

export async function savePracticeScore(id: string, answers: Record<number, number>, takenSeconds: number, attemptId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { saved: false, error: 'Sign in to save your results.' }
    if (!UUID_PATTERN.test(attemptId) || !Number.isFinite(takenSeconds) || takenSeconds < 0 ||
        !answers || typeof answers !== 'object' || Array.isArray(answers) || Object.keys(answers).length > 500) {
      return { saved: false, error: 'Invalid attempt.' }
    }
    const quiz = await loadPracticeQuiz(id)
    if (!quiz?.questions.length) return { saved: false, error: 'Quiz is not available.' }
    const total = quiz.questions.length
    const score = scoreAnswers(quiz.questions, answers)
    const elapsed = Math.max(0, Math.min(quiz.limitMinutes * 60, Math.round(takenSeconds)))
    const { error } = await createAdminClient().from('user_scores').insert({
      attempt_id: attemptId, user_id: user.id,
      quiz_id: UUID_PATTERN.test(id) ? id : null, practice_key: UUID_PATTERN.test(id) ? null : id,
      quiz_title: quiz.title, score, total_questions: total,
      time_taken_seconds: elapsed,
    })
    // A retry after a successful insert should not create a duplicate attempt.
    if (error && error.code !== '23505') {
      console.error('Practice score insert failed', error)
      return { saved: false, error: 'Your score is calculated but could not be saved.' }
    }
    return { saved: true }
  } catch (error) {
    console.error('Practice score failed', error)
    return { saved: false, error: 'Your score is calculated but could not be saved.' }
  }
}
