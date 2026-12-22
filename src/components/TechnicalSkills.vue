<script setup>
import { backendSkillGroups, frontendSkills } from '../data/technicalSkills.js';
import ProficiencySkill from './ProficiencySkill.vue';
</script>

<template>
  <section id="technical-skills" class="section technical-skills-section">
    <div class="wrap">
      <div class="technical-skills-eyebrow" data-reveal>
        <span>02 / PROFICIENCY</span>
        <span>LEVELS &amp; EXPERIENCE</span>
      </div>

      <header class="technical-skills-heading" data-reveal>
        <div>
          <p class="technical-skills-kicker">A closer look at my toolkit</p>
          <h2>Technical skills<br /></h2>
        </div>
        <p>
          The technologies I work with across frontend and backend development,
          with room to keep growing.
        </p>
      </header>

      <div
        class="technical-skills-layout grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section
          class="proficiency-panel"
          data-reveal
          aria-labelledby="frontend-proficiency-heading">
          <header class="proficiency-panel-heading">
            <div class="proficiency-panel-title">
              <span class="proficiency-panel-index">01</span>
              <h3 id="frontend-proficiency-heading">Frontend Development</h3>
            </div>
            <span class="proficiency-panel-count">07 SKILLS</span>
          </header>

          <ul class="proficiency-skill-list grid grid-cols-1 gap-3">
            <ProficiencySkill
              v-for="skill in frontendSkills"
              :key="skill.name"
              :skill="skill" />
          </ul>
        </section>

        <section
          class="proficiency-panel backend-proficiency-panel"
          data-reveal
          aria-labelledby="backend-proficiency-heading">
          <header class="proficiency-panel-heading">
            <div class="proficiency-panel-title">
              <span class="proficiency-panel-index">02</span>
              <h3 id="backend-proficiency-heading">Backend Development</h3>
            </div>
            <span class="proficiency-panel-count">06 SKILLS</span>
          </header>

          <div class="proficiency-subgrid grid grid-cols-1 gap-4">
            <section
              v-for="(group, index) in backendSkillGroups"
              :key="group.name"
              class="proficiency-subpanel"
              :aria-labelledby="`backend-subgroup-${index}`">
              <header class="proficiency-subpanel-heading">
                <h4 :id="`backend-subgroup-${index}`">{{ group.name }}</h4>
                <span>{{ String(group.skills.length).padStart(2, '0') }}</span>
              </header>

              <ul class="proficiency-skill-list grid grid-cols-1 gap-3">
                <ProficiencySkill
                  v-for="skill in group.skills"
                  :key="skill.name"
                  :skill="skill" />
              </ul>
            </section>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>
