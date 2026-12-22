<script setup>
import { computed } from 'vue'

const props = defineProps({
  skill: {
    type: Object,
    required: true,
  },
})

const levels = {
  Novice: { value: 35, tone: 'novice' },
  Beginner: { value: 5, tone: 'beginner' },
  Intermediate: { value: 55, tone: 'intermediate' },
  'Upper-Intermediate': { value: 75, tone: 'upper' },
  Advanced: { value: 90, tone: 'advanced' },
}

const proficiency = computed(() => levels[props.skill.level] ?? levels.Novice)
</script>

<template>
  <li class="proficiency-skill">
    <div class="proficiency-skill-heading">
      <div class="proficiency-skill-identity">
        <span class="proficiency-skill-icon" aria-hidden="true">
          <font-awesome-icon :icon="skill.icon" :style="{ color: skill.color }" />
        </span>
        <span class="proficiency-skill-name">{{ skill.name }}</span>
      </div>
      <span class="proficiency-badge" :class="`proficiency-badge--${proficiency.tone}`">
        {{ skill.level }}
      </span>
    </div>

    <div
      class="proficiency-progress"
      role="progressbar"
      :aria-label="`${skill.name} proficiency`"
      :aria-valuemin="0"
      :aria-valuemax="100"
      :aria-valuenow="proficiency.value"
      :aria-valuetext="`${skill.level}, ${proficiency.value}%`">
      <span
        class="proficiency-progress-fill"
        :style="{ '--progress-width': `${proficiency.value}%` }" />
    </div>
  </li>
</template>
