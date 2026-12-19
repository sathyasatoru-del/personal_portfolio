<script setup>
import { ref } from 'vue'
import { certificates } from '../data/certificates.js'
import CertificateModal from './CertificateModal.vue'

const selectedCertificate = ref(null)
const imageErrors = ref(new Set())
const markImageError = (id) => { imageErrors.value = new Set([...imageErrors.value, id]) }
</script>

<template>
  <section id="certificates" class="section section-white">
    <div class="wrap">
      <div class="section-topline"><span>04 / LEARNING</span><span>ONGOING DEVELOPMENT</span></div>
      <div class="certificates-heading" data-reveal><div><p class="section-kicker">Certificates & learning</p><h2>Always learning.<br /><span>Always moving.</span></h2></div><p class="body-copy">Professional courses and certifications I've completed during my learning journey.</p></div>
      <div class="certificate-grid">
        <article v-for="certificate in certificates" :key="certificate.id" class="certificate-card" data-reveal>
          <div class="certificate-preview">
             <img v-if="!imageErrors.has(certificate.id)" :src="certificate.image" :alt="`${certificate.title} preview`" :class="{ 'certificate-image-contain': certificate.id === 4 || certificate.id === 5 }" loading="lazy" @error="markImageError(certificate.id)" />
            <div v-if="imageErrors.has(certificate.id)" class="certificate-placeholder"><font-awesome-icon :icon="['fas', 'certificate']" /><span>Add Your Certificate</span></div>
            <!-- <span class="certificate-number">0{{ certificate.id }}</span> -->
          </div>
          <div class="certificate-copy"><p class="certificate-provider">{{ certificate.institution }}</p><h3>{{ certificate.title }}</h3><p class="certificate-description">{{ certificate.description }}</p><div class="certificate-meta"><span>{{ certificate.date }}</span><button class="certificate-link" type="button" @click="selectedCertificate = certificate">View certificate <font-awesome-icon :icon="['fas', 'arrow-right']" /></button></div></div>
        </article>
      </div>
    </div>
    <CertificateModal v-if="selectedCertificate" :certificate="selectedCertificate" @close="selectedCertificate = null" />
  </section>
</template>
