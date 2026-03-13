<script setup lang="ts">
import type { Question, Answer } from '../types/quiz'

const props = defineProps<{
  question: Question
  selectedAnswer: Answer | null
  isAnswered: boolean
}>()

const emit = defineEmits<{
  selectAnswer: [answer: Answer]
}>()

function getButtonClass(answer: Answer): string {
  if (!props.isAnswered) return 'bg-white border-gray-200 hover:border-orange-400 hover:bg-orange-50 text-gray-800'
  if (answer.isCorrect) return 'bg-green-50 border-green-500 text-green-800'
  if (answer === props.selectedAnswer) return 'bg-red-50 border-red-400 text-red-800'
  return 'bg-white border-gray-100 text-gray-300'
}
</script>

<template>
  <div>
    <h2 class="text-xl font-bold text-gray-900 mb-6 leading-snug">{{ question.text }}</h2>

    <div class="flex flex-col gap-3">
      <button
        v-for="answer in question.answers"
        :key="answer.id"
        :class="getButtonClass(answer)"
        class="w-full text-left px-5 py-4 rounded-2xl border-2 font-medium text-sm transition-all duration-200"
        @click="emit('selectAnswer', answer)"
      >
        {{ answer.text }}
      </button>
    </div>
  </div>
</template>
