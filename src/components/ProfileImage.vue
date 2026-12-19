<script setup>
import { ref } from 'vue'

const imageFailed = ref(false)
const imageLoaded = ref(false)
</script>

<template>
  <div class="portrait-frame">
    <div class="portrait-accent" aria-hidden="true"></div>
    <div class="portrait-image-wrap">
      <img v-if="!imageFailed" :src="'../public/images/my-pf.jpg'" alt="Portrait of Ros Monycheysattia" class="portrait-image" :class="{ loaded: imageLoaded }" @load="imageLoaded = true" @error="imageFailed = true" />
      <div v-if="imageFailed || !imageLoaded" class="portrait-placeholder" aria-label="Profile photo placeholder">
        <font-awesome-icon :icon="['fas', 'user']" />
        <span>ADD YOUR PORTRAIT</span>
      </div>
    </div>
    <div class="portrait-caption"><span class="status-dot"></span> Available to learn & collaborate</div>
    <div class="portrait-index"><i class="fa-solid fa-bars-staggered"></i></div>
  </div>
</template>
