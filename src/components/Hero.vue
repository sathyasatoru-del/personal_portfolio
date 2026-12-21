<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import ProfileImage from './ProfileImage.vue';
import CvPreviewModal from './CvPreviewModal.vue';

const roles = ['Frontend Developer', 'Backend Developer', 'Web Developer'];
const typedRole = ref('');
const showCvPreview = ref(false);
let timer;

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedRole.value = roles[0];
    return;
  }

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const tick = () => {
    const role = roles[roleIndex];

    characterIndex += deleting ? -1 : 1;
    typedRole.value = role.slice(0, characterIndex);

    let delay = deleting ? 42 : 78;

    if (!deleting && characterIndex === role.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 360;
    }

    timer = window.setTimeout(tick, delay);
  };

  timer = window.setTimeout(tick, 250);
});

onUnmounted(() => {
  window.clearTimeout(timer);
});
</script>

<template>
  <section id="home" class="hero-section">
    <div class="wrap hero-layout">
      <!-- Hero Content -->
      <div class="hero-copy" data-reveal>
        <p class="eyebrow">
          <span class="eyebrow-line"></span>
          Hello, I'm
        </p>

        <h1>
          Ros<br />
          <span class="hero-surname">Monycheysattia</span>
          <span class="hero-period">.</span>
        </h1>

        <p class="hero-role">Junior Full-Stack Web Developer</p>

        <p class="hero-intro">
          I'm a <strong>Computer Science student</strong> passionate about
          building modern <strong>websites</strong> and
          <strong>web applications</strong>. I enjoy learning new technologies
          and turning ideas into real projects.
        </p>

        <!-- Typing Animation -->
        <p class="typing-line">
          <span class="typing-prefix">Currently exploring</span>
          <strong>{{ typedRole }}</strong>
          <span class="typing-caret" aria-hidden="true"></span>
        </p>

        <!-- Hero Buttons -->
        <div class="hero-actions flex-col sm:flex-row">
          <a class="button button-primary w-full sm:w-auto" href="#projects">
            View my projects
            <font-awesome-icon :icon="['fas', 'arrow-right']" />
          </a>

          <button
            class="button button-outline w-full sm:w-auto"
            type="button"
            @click="showCvPreview = true">
            Preview CV
            <font-awesome-icon :icon="['fas', 'eye']" />
            <span><i class="fa-solid fa-up-right-from-square"></i></span>
          </button>
        </div>

        <!-- Social Links -->
        <div class="hero-socials" aria-label="Social links">
          <span>FIND ME</span>

          <!-- GitHub -->
          <a href="#contact" aria-label="GitHub" title="GitHub">
            <font-awesome-icon :icon="['fab', 'github']" />
          </a>

          <!-- Facebook -->
          <a href="#contact" aria-label="Facebook" title="Facebook">
            <font-awesome-icon :icon="['fab', 'facebook-f']" />
          </a>

          <!-- Telegram -->
          <a href="#contact" aria-label="Telegram" title="Telegram">
            <font-awesome-icon :icon="['fab', 'telegram']" />
          </a>
        </div>
      </div>

      <CvPreviewModal
        v-if="showCvPreview"
        @close="showCvPreview = false" />

      <div class="hero-visual" data-reveal>
        <ProfileImage />

        <span class="visual-note note-bottom">
          CSE STUDENT · RUPP-CAMBODIA
        </span>

        <span class="visual-cross" aria-hidden="true">
          <i class="fa-solid fa-circle-nodes"></i>
        </span>
      </div>

      <!-- Scroll Cue -->
      <a class="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <font-awesome-icon :icon="['fas', 'arrow-down']" />
      </a>
    </div>
  </section>
</template>
