<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import TechnicalSkills from './components/TechnicalSkills.vue'
import Projects from './components/Projects.vue'
import Certificates from './components/Certificates.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import { useTheme } from './composables/useTheme.js'

const { theme, toggleTheme } = useTheme()
const activeSection = ref('home')
let sectionObserver
let revealObserver

onMounted(() => {
  const sections = document.querySelectorAll('main section[id]')
  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) activeSection.value = entry.target.id
    })
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 })
  sections.forEach((section) => sectionObserver.observe(section))

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))
  } else {
    document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'))
  }
})

onUnmounted(() => {
  sectionObserver?.disconnect()
  revealObserver?.disconnect()
})
</script>

<template>
  <div class="site-shell" :data-theme="theme">
    <Navbar :active-section="activeSection" :theme="theme" @toggle-theme="toggleTheme" />
    <main>
      <Hero />
      <About />
      <Skills />
      <TechnicalSkills />
      <Projects />
      <Certificates />
      <Education />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
