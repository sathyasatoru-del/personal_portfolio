<script setup>
import { ref } from 'vue';
import { projects } from '../data/projects.js';

const failedImages = ref(new Set());
const markFailed = (id) => {
  failedImages.value = new Set([...failedImages.value, id]);
};
</script>

<template>
  <section id="projects" class="section section-paper">
    <div class="wrap">
      <div class="section-topline">
        <span>03 / PORTFOLIO</span><span>SELECTED WORK</span>
      </div>
      <div class="projects-intro" data-reveal>
        <div>
          <p class="section-kicker">Selected work</p>
          <h2>Projects with<br /><span>purpose & curiosity.</span></h2>
        </div>
        <p class="body-copy">
          A selection of work from my learning journey, where each project
          helped me explore new ways to build for the web.
        </p>
      </div>
      <article
        v-for="(project, index) in projects"
        :key="project.id"
        class="project-row"
        :class="{ 'project-reverse': index % 2 === 1 }"
        data-reveal>
        <div class="project-visual">
          <div v-if="failedImages.has(project.id)" class="project-placeholder">
            <span class="placeholder-overline"
              >PROJECT {{ project.number }}</span
            ><font-awesome-icon :icon="['fas', 'image']" /><span
              >ADD PROJECT SCREENSHOT</span
            >
          </div>
          <img
            v-else
            :src="project.image"
            :alt="project.imageAlt"
            loading="lazy"
            @error="markFailed(project.id)" />
          <span class="project-visual-number">{{ project.number }}</span>
          <a
            v-if="project.demo"
            class="image-open"
            :href="project.demo"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Open ${project.name} live demo`"
            ><font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']"
          /></a>
        </div>
        <div class="project-details">
          <p class="project-index">PROJECT / {{ project.number }}</p>
          <h3>{{ project.name }}</h3>
          <p>{{ project.description }}</p>
          <div class="tech-list">
            <span
              v-for="technology in project.technologies"
              :key="technology"
              >{{ technology }}</span
            >
          </div>
          <div class="project-actions">
            <a
              v-if="project.demo"
              class="text-link"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
              >Live demo
              <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']"
            /></a>
            <span v-else class="text-link-muted not-hosting" title=""
              ><p class="not-hosting-copy">
                <strong class="not-hosting-label">Not Hosting </strong>
              </p>
            </span>
            <a
              v-if="project.repository"
              class="text-link text-link-github"
              :href="project.repository"
              target="_blank"
              rel="noopener noreferrer"
              >GitHub<font-awesome-icon :icon="['fab', 'github']" />
              <a
                v-if="project.repository"
                class="text-link"
                :href="project.repository"
                target="_blank"
                rel="noopener noreferrer">
                <font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
              /></a>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
