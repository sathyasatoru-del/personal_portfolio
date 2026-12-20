<script setup>
import { skillGroups } from '../data/skills.js';
</script>

<template>
  <section id="skills" class="section section-white">
    <div class="wrap">
      <div class="section-topline">
        <span>02 / CAPABILITIES</span><span>TOOLS & TECHNOLOGIES</span>
      </div>
      <div class="skills-heading" data-reveal>
        <div>
          <p class="section-kicker">What I work with</p>
          <h2>A growing toolkit<br />for <span>building the web.</span></h2>
        </div>
        <p class="body-copy">
          Technologies I've been learning and using across my coursework and
          personal projects.
        </p>
      </div>
      <div class="skill-grid">
        <article
          v-for="group in skillGroups"
          :key="group.number"
          class="skill-group"
          data-reveal>
          <div class="skill-group-head">
            <span>{{ group.number }}</span>
            <h3>{{ group.category }}</h3>
            <!-- <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" /> -->
          </div>
          <div class="skill-list">
            <div
              v-for="skill in group.skills"
              :key="skill.name"
              class="skill-item"
              :class="{ 'skill-item-github': skill.name === 'GitHub' }">
              <font-awesome-icon
                :icon="skill.icon"
                :style="{ color: skill.color }" />
              <span>{{ skill.name }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
