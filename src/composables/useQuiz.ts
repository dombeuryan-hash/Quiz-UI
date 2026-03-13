import { ref, computed } from 'vue'
import { questions } from '../data/questions'
import type { Answer } from '../types/quiz'

export function useQuiz() {
  const currentIndex = ref(0)
  const selectedAnswer = ref<Answer | null>(null)
  const score = ref(0)
  const isFinished = ref(false)

  const currentQuestion = computed(() => questions[currentIndex.value])

  const isAnswered = computed(() => selectedAnswer.value !== null)

  function selectAnswer(answer: Answer) {
    if (isAnswered.value) return
    selectedAnswer.value = answer
    if (answer.isCorrect) score.value++
  }

  function nextQuestion() {
    if (currentIndex.value < questions.length - 1) {
      currentIndex.value++
      selectedAnswer.value = null
    } else {
      isFinished.value = true
    }
  }

  return {
    currentQuestion,
    selectedAnswer,
    score,
    isFinished,
    isAnswered,
    selectAnswer,
    nextQuestion,
    totalQuestions: questions.length,
  }
}
