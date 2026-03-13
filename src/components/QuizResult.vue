<script setup lang="ts">
const props = defineProps<{
  score: number
  total: number
}>()

const emit = defineEmits<{
  restart: []
}>()

const percentage = Math.round((props.score / props.total) * 100)

function getMessage(): string {
  if (percentage === 100) return 'Perfekt! Kein einziger Fehler.'
  if (percentage >= 70) return 'Gut gemacht! Fast geschafft.'
  if (percentage >= 40) return 'Nicht schlecht. Weiter üben!'
  return 'Noch etwas Übung nötig.'
}
</script>

<template>
  <div>
    <p class="text-xs font-semibold text-orange-500 uppercase tracking-widest mb-3">Ergebnis</p>

    <h1 class="text-3xl font-bold text-gray-900 leading-tight mb-2">
      {{ getMessage() }}
    </h1>

    <p class="text-gray-400 text-sm mb-10">Du hast {{ score }} von {{ total }} Fragen richtig beantwortet.</p>

    <div class="bg-white rounded-2xl border border-gray-100 px-6 py-5 flex items-center justify-between mb-8">
      <span class="text-gray-500 text-sm font-medium">Dein Score</span>
      <span class="text-4xl font-bold text-orange-500">{{ percentage }}%</span>
    </div>

    <button
      class="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-sm transition-colors duration-200"
      @click="emit('restart')"
    >
      Nochmal versuchen →
    </button>
  </div>
</template>
