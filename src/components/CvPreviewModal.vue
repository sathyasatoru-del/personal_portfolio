<script setup>
import { onMounted, onUnmounted } from 'vue';

const emit = defineEmits(['close']);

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
  <div
    class="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-2 sm:p-5"
    role="presentation"
    @click.self="emit('close')">
    <section
      class="flex max-h-[96dvh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title">
      <header
        class="flex shrink-0 items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-6">
        <div>
          <!-- <p class="text-xs font-bold tracking-[0.14em] text-[var(--muted)]">
            CV PREVIEW
          </p> -->
        </div>
        <button
          class="grid size-10 shrink-0 place-items-center rounded border border-[var(--border)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          type="button"
          aria-label="Close CV preview"
          @click="emit('close')">
          <font-awesome-icon :icon="['fas', 'xmark']" />
        </button>
      </header>

      <div
        class="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--soft)] p-2 sm:p-4">
        <img
          src="/images/cv.jpg"
          alt="Preview of Ros Monycheysattia's CV"
          class="h-auto max-h-[calc(100dvh_-_14rem)] w-auto max-w-full object-contain sm:max-h-[calc(100dvh_-_11rem)]" />
      </div>

      <footer
        class="flex shrink-0 flex-col gap-2 border-t border-[var(--border)] p-3 sm:flex-row sm:justify-end sm:gap-3 sm:p-4">
        <a
          class="button button-primary w-full justify-center sm:w-auto"
          href="
          /images/Ros_Monycheysattia_cv.pdf"
          download="Ros_Monycheysattia_cv.pdf">
          Download CV
          <font-awesome-icon :icon="['fas', 'download']" />
        </a>
      </footer>
    </section>
  </div>
</template>
