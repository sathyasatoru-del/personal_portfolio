<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const showTelegramQr = ref(false);
const telegramTrigger = ref(null);
const telegramReturnTarget = ref(null);
const telegramCloseButton = ref(null);

const openTelegramQr = async (returnTarget = telegramTrigger.value) => {
  telegramReturnTarget.value = returnTarget;
  showTelegramQr.value = true;
  document.body.classList.add('modal-open');
  await nextTick();
  telegramCloseButton.value?.focus();
};

const closeTelegramQr = () => {
  showTelegramQr.value = false;
  document.body.classList.remove('modal-open');
  nextTick(() => telegramReturnTarget.value?.focus());
};

const handleDialogKeydown = (event) => {
  if (event.key === 'Escape' && showTelegramQr.value) closeTelegramQr();
};
const handleExternalTelegramQrOpen = (event) =>
  openTelegramQr(event.detail);

onMounted(() => {
  window.addEventListener('keydown', handleDialogKeydown);
  window.addEventListener('open-telegram-qr', handleExternalTelegramQrOpen);
});
onUnmounted(() => {
  window.removeEventListener('keydown', handleDialogKeydown);
  window.removeEventListener('open-telegram-qr', handleExternalTelegramQrOpen);
  document.body.classList.remove('modal-open');
});
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-main">
        <div class="footer-brand">
          <a href="#home" class="footer-wordmark"
            ><span style="color: whitesmoke">ROS MONYCHEYSATTIA</span></a
          >
          <p>Computer Science student<br />building toward the web.</p>
        </div>
        <div class="footer-nav">
          <span>EXPLORE</span>
          <nav aria-label="Footer navigation">
            <a v-for="link in links" :key="link.id" :href="`#${link.id}`">{{
              link.label
            }}</a>
          </nav>
        </div>
        <div class="footer-socials">
          <!-- GitHub -->
          <a
            href="https://github.com/sathyasatoru-del"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub in new tab">
            <font-awesome-icon :icon="['fab', 'github']" />
          </a>

          <!-- Facebook -->
          <a
            href="https://www.facebook.com/share/19Gveg2ivD/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Facebook in new tab">
            <font-awesome-icon :icon="['fab', 'facebook-f']" />
          </a>

          <!-- Telegram -->
          <button
            ref="telegramTrigger"
            type="button"
            aria-label="Show Telegram QR code"
            aria-haspopup="dialog"
            aria-controls="telegram-qr-dialog"
            @click="openTelegramQr">
            <font-awesome-icon :icon="['fab', 'telegram']" />
          </button>
        </div>
        <a class="back-top" href="#home"
          >Back to top <font-awesome-icon :icon="['fas', 'arrow-up']"
        /></a>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} Ros Monycheysattia</span
        ><span>DESIGNED WITH INTENTION <i></i></span>
      </div>
    </div>
  </footer>

  <div
    v-if="showTelegramQr"
    class="modal-backdrop"
    role="presentation"
    @click.self="closeTelegramQr">
    <section
      id="telegram-qr-dialog"
      class="telegram-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="telegram-dialog-title"
      aria-describedby="telegram-dialog-description">
      <button
        ref="telegramCloseButton"
        class="modal-close telegram-modal-close"
        type="button"
        aria-label="Close Telegram QR code"
        @click="closeTelegramQr">
        <font-awesome-icon :icon="['fas', 'xmark']" />
      </button>
      <p class="section-kicker">LET'S CONNECT</p>
      <h2 id="telegram-dialog-title">Find me on Telegram</h2>
      <p id="telegram-dialog-description" class="telegram-modal-copy">
        Scan this QR code to open my Telegram profile.
      </p>
      <img
        class="telegram-qr"
        src="/images/telegram-qr.jpg"
        alt="Telegram QR code for @SATHYADONO" />
      <a
        class="telegram-profile-link"
        href="https://t.me/SATHYADONO"
        target="_blank"
        rel="noopener noreferrer">
        @SATHYADONO
      </a>
    </section>
  </div>
</template>
