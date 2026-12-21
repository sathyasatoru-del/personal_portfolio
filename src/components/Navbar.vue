<script setup>
import { ref } from 'vue';

defineProps({
  activeSection: { type: String, default: 'home' },
  theme: { type: String, default: 'light' },
});
const emit = defineEmits(['toggle-theme']);
const menuOpen = ref(false);
const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
const closeMenu = () => {
  menuOpen.value = false;
};
</script>

<template>
  <header class="navbar">
    <div class="nav-inner wrap">
      <a
        class="wordmark"
        href="#home"
        aria-label="Ros Monycheysattia, home"
        @click="closeMenu"
        >Personal Portfolio<span>.</span></a
      >
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen">
        <font-awesome-icon
          :icon="menuOpen ? ['fas', 'xmark'] : ['fas', 'bars']" />
      </button>
      <nav
        class="nav-links"
        :class="{ 'is-open': menuOpen }"
        aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ active: activeSection === link.id }"
          @click="closeMenu"
          >{{ link.label }}</a
        >
        <button
          class="theme-toggle"
          type="button"
          :aria-label="
            theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
          "
          @click="emit('toggle-theme')">
          <font-awesome-icon
            :icon="theme === 'light' ? ['fas', 'moon'] : ['fas', 'sun']" />
          <span>{{ theme === 'light' ? 'Dark' : 'Light' }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>
