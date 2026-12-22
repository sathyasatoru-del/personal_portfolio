<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const props = defineProps({ certificate: { type: Object, required: true } });
const emit = defineEmits(['close']);
const imageFailed = ref(false);
const isPdf =
  props.certificate.type === 'pdf' ||
  props.certificate.file?.toLowerCase().endsWith('.pdf');
const closeOnEscape = (event) => {
  if (event.key === 'Escape') emit('close');
};

onMounted(() => {
  window.addEventListener('keydown', closeOnEscape);
  document.body.classList.add('modal-open');
});
onUnmounted(() => {
  window.removeEventListener('keydown', closeOnEscape);
  document.body.classList.remove('modal-open');
});
</script>

<template>
  <div class="modal-backdrop" role="presentation" @click.self="emit('close')">
    <section
      class="certificate-modal"
      role="dialog"
      aria-modal="true"
      :aria-label="certificate.title">
      <header class="modal-header">
        <div>
          <p class="section-kicker">CERTIFICATE / 0{{ certificate.id }}</p>
          <h2>{{ certificate.title }}</h2>
        </div>
        <button
          class="modal-close"
          type="button"
          aria-label="Close certificate preview"
          @click="emit('close')">
          <font-awesome-icon :icon="['fas', 'xmark']" />
        </button>
      </header>
      <div class="modal-viewer">
        <iframe
          v-if="isPdf"
          :src="certificate.file"
          :title="`${certificate.title} PDF preview`"
          class="pdf-viewer"></iframe>
        <img
          v-else-if="!imageFailed"
          :src="certificate.file"
          :alt="certificate.title"
          class="modal-certificate-image"
          @error="imageFailed = true" />
        <div v-else class="modal-image-placeholder">
          <font-awesome-icon :icon="['fas', 'certificate']" />
          <p>Add your certificate file to <code>public/certificates/</code>.</p>
        </div>
      </div>
      <footer class="modal-actions">
        <!-- <a
          class="button button-outline"
          :href="certificate.file"
          target="_blank"
          rel="noopener noreferrer"
          >Open in new tab
          <font-awesome-icon :icon="['fas', 'arrow-up-right-from-square']" /></a
        > -->
        <!-- <a class="button button-primary" :href="certificate.file" download
          >Download certificate <font-awesome-icon :icon="['fas', 'download']"
        /></a> -->
      </footer>
    </section>
  </div>
</template>
