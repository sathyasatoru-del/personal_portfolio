<script setup>
import { reactive, ref } from 'vue';

const formspreeEndpoint = 'https://formspree.io/f/mwlbrykz';
const form = reactive({ name: '', email: '', subject: '', message: '' });
const errors = reactive({});
const status = ref('');
const isSubmitting = ref(false);
const openTelegramQr = (event) => {
  window.dispatchEvent(
    new CustomEvent('open-telegram-qr', { detail: event.currentTarget }),
  );
};
const validate = () => {
  Object.keys(errors).forEach((key) => delete errors[key]);
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Please enter a valid email address.';
  if (!form.subject.trim()) errors.subject = 'Please add a subject.';
  if (!form.message.trim()) errors.message = 'Please write a message.';
  return Object.keys(errors).length === 0;
};
const submitForm = async (event) => {
  status.value = '';
  if (!validate()) {
    status.value = 'Please review the highlighted fields and try again.';
    return;
  }

  isSubmitting.value = true;
  try {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      body: new FormData(event.currentTarget),
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error('Formspree submission failed');

    Object.assign(form, { name: '', email: '', subject: '', message: '' });
    status.value = 'Thanks for reaching out. Your message has been sent.';
  } catch {
    status.value =
      'Your message could not be sent. Please try again or email sathyasatoru@gmail.com.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section id="contact" class="section section-cobalt">
    <div class="wrap">
      <div class="section-topline contact-topline">
        <span>06 / SAY HELLO</span><span>CONTACT</span>
      </div>
      <div class="contact-grid">
        <div class="contact-copy" data-reveal>
          <p class="section-kicker">Let's work together</p>
          <h2>
            Have an idea?<br />
            <p style="color: chartreuse">Let's talk.</p>
          </h2>
          <p class="contact-lead">
            I'm always open to meeting new people, exploring ideas, and learning
            about opportunities to grow.
          </p>
          <div class="contact-details">
            <div class="contact-detail">
              <span>EMAIL</span
              ><a href="mailto:sathyasatoru@gmail.com" title="Send me an email">
                sathyasatoru@gmail.com
                <font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
              />
              </a>
            </div>
            <div class="contact-detail">
              <span>TELEGRAM & Phone Number</span
              ><a
                href="https://t.me/SATHYADONO"
                title="Show Telegram QR code"
                aria-haspopup="dialog"
                aria-controls="telegram-qr-dialog"
                @click.prevent="openTelegramQr"
                >012 829 114
                <font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
              /></a>
            </div>
            <div class="contact-detail">
              <span>GITHUB</span
              ><a
                href="https://github.com/sathyasatoru-del"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                >sathyasatoru-del
                <font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
              /></a>
            </div>
            <div class="contact-detail">
              <span>FACEBOOK</span
              ><a
                href="https://www.facebook.com/share/19Gveg2ivD/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                >SaThya dono<font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
              /></a>
            </div>
          </div>
        </div>
        <form
          class="contact-form"
          novalidate
          @submit.prevent="submitForm"
          :aria-busy="isSubmitting"
          data-reveal>
          <div class="form-row">
            <label for="contact-name">Full name</label
            ><input
              id="contact-name"
              v-model="form.name"
              name="name"
              autocomplete="name"
              placeholder="Your name"
              :aria-invalid="!!errors.name"
              aria-describedby="error-name" /><small
              v-if="errors.name"
              id="error-name"
              class="field-error"
              >{{ errors.name }}</small
            >
          </div>
          <div class="form-row">
            <label for="contact-email">Email address</label
            ><input
              id="contact-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              :aria-invalid="!!errors.email"
              aria-describedby="error-email" /><small
              v-if="errors.email"
              id="error-email"
              class="field-error"
              >{{ errors.email }}</small
            >
          </div>
          <div class="form-row">
            <label for="contact-subject">Subject</label
            ><input
              id="contact-subject"
              v-model="form.subject"
              name="subject"
              placeholder="What would you like to discuss?"
              :aria-invalid="!!errors.subject"
              aria-describedby="error-subject" /><small
              v-if="errors.subject"
              id="error-subject"
              class="field-error"
              >{{ errors.subject }}</small
            >
          </div>
          <div class="form-row">
            <label for="contact-message">Message</label
            ><textarea
              id="contact-message"
              v-model="form.message"
              name="message"
              rows="4"
              placeholder="Tell me a little about it..."
              :aria-invalid="!!errors.message"
              aria-describedby="error-message"></textarea
            ><small
              v-if="errors.message"
              id="error-message"
              class="field-error"
              >{{ errors.message }}</small
            >
          </div>
          <p v-if="status" class="form-status" role="status">{{ status }}</p>
          <button
            class="button button-primary form-submit"
            type="submit"
            :disabled="isSubmitting">
            {{ isSubmitting ? 'Sending…' : 'Send message' }}
            <font-awesome-icon v-if="!isSubmitting" :icon="['fas', 'arrow-right']" />
          </button>
          <p class="form-note">
            Messages are delivered to my inbox through Formspree.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
