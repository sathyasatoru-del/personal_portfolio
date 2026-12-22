<script setup>
import { ref } from 'vue';
import { certificates } from '../data/certificates.js';
import CertificateModal from './CertificateModal.vue';

const selectedCertificate = ref(null);
const imageErrors = ref(new Set());
const markImageError = (id) => {
  imageErrors.value = new Set([...imageErrors.value, id]);
};
</script>
<template>
  <section id="certificates" class="section section-white">
    <div class="wrap">
      <div class="section-topline">
        <span>04 / LEARNING</span><span>ONGOING DEVELOPMENT</span>
      </div>
      <div class="certificates-heading" data-reveal>
        <div>
          <p class="section-kicker">Certificates & learning</p>
          <h2>Always learning.<br /><span>Always moving.</span></h2>
        </div>
        <p class="body-copy">
          Professional courses and certifications I've completed during my
          learning journey.
        </p>
      </div>
      <div class="certificate-grid">
        <article
          v-for="certificate in certificates"
          :key="certificate.id"
          class="certificate-card flex flex-col"
          data-reveal>
          <div class="certificate-preview">
            <img
              v-if="!imageErrors.has(certificate.id)"
              :src="certificate.image"
              :alt="`${certificate.title} preview`"
              :class="{
                'certificate-image-contain':
                  certificate.id === 4 || certificate.id === 5,
              }"
              loading="lazy"
              @error="markImageError(certificate.id)"
              @click="selectedCertificate = certificate"
              style="cursor: pointer" />
          </div>
          <div class="certificate-copy flex flex-1 flex-col">
            <p class="certificate-provider">{{ certificate.institution }}</p>
            <h3>{{ certificate.title }}</h3>
            <p class="certificate-description">{{ certificate.description }}</p>
            <div class="certificate-meta">
              <span>{{ certificate.date }}</span>
              <button
                class="inline-flex min-h-9 items-center gap-2 rounded border border-[var(--accent)] bg-[var(--accent)] px-3 py-2 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                type="button"
                @click="selectedCertificate = certificate">
                Preview
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
    <CertificateModal
      v-if="selectedCertificate"
      :certificate="selectedCertificate"
      @close="selectedCertificate = null" />
  </section>
</template>
<!-- 
 <div class="certificate-meta">
              <span>{{ certificate.date }}</span
              ><button
                class="certificate-link"
                type="button"
                @click="selectedCertificate = certificate">
                Preview <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div> 


-->
