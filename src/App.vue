<script setup lang="ts">
import { useQuiz } from './composables/useQuiz'
import QuizQuestion from './components/QuizQuestion.vue'
import QuizResult from './components/QuizResult.vue'

const {
  currentQuestion,
  selectedAnswer,
  isAnswered,
  score,
  isFinished,
  totalQuestions,
  selectAnswer,
  nextQuestion,
} = useQuiz()

function restart() {
  window.location.reload()
}
</script>

<template>
  <div class="min-h-screen bg-[#FDF8F3] flex items-center justify-center p-6">
    <div class="w-full max-w-lg">

      <!-- Logo / Brand -->
      <div class="flex items-center gap-2 mb-10">
        <div class="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">Q</div>
        <span class="font-semibold text-gray-800 text-sm">quiz-app</span>
      </div>

      <QuizResult
        v-if="isFinished"
        :score="score"
        :total="totalQuestions"
        @restart="restart"
      />

      <div v-else>
        <!-- Progress -->
        <p class="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-3">
          Question {{ totalQuestions }} of {{ totalQuestions }}
        </p>

        <h1 class="text-3xl font-bold text-gray-900 leading-tight mb-8">
          Test your knowledge.
        </h1>

        <QuizQuestion
          :question="currentQuestion"
          :selectedAnswer="selectedAnswer"
          :isAnswered="isAnswered"
          @selectAnswer="selectAnswer"
        />

        <div class="mt-8 flex justify-end">
          <button
            v-if="isAnswered"
            class="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center gap-2"
            @click="nextQuestion"
          >
            Weiter →
          </button>
        </div>
      </div>

    </div>
  </div>
</template>
