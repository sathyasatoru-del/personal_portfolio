<script setup>
const highlights = [
  { number: '01', icon: ['fas', 'graduation-cap'], title: 'Computer Science Student', text: 'Building a strong foundation in computing at Royal University of Phnom Penh.' },
  { number: '02', icon: ['fas', 'code'], title: 'Web Development Enthusiast', text: 'Exploring the tools and ideas behind useful, thoughtful web experiences.' },
  { number: '03', icon: ['fas', 'layer-group'], title: 'Future Full-Stack Developer', text: 'Working toward the skills to take a product from interface to backend.' },
]
</script>

<template>
  <div class="bg-"></div>
  <section id="about" class="section section-paper">
    <div class="wrap">
      <div class="section-topline"><span>01 / ABOUT</span><span>GET TO KNOW ME</span></div>
      <div class="about-grid">
        <div class="about-heading" data-reveal>
          <p class="section-kicker">about me</p>
          <h2>Curious by nature.<br /><span>Builder by choice.</span></h2>
          <p class="about-lead">I'm a third-year Computer Science student at <strong>ROYAL UNIVERSITY OF PHNOM PENH</strong> with a growing interest in <strong>web development</strong> and <strong>software technology</strong>.</p>
          <p class="body-copy"> programming journey is driven by curiosity: I like understanding how things work, trying new tools, and turning ideas into responsive, useful websites. I'm focused on growing into a professional Full-Stack Web Developer and contributing to meaningful projects along the way.</p>
        </div>
        <div class="about-highlights" data-reveal>
          <article v-for="item in highlights" :key="item.number" class="highlight-row">
            <span class="highlight-number">{{ item.number }}</span>
            <span class="highlight-icon"><font-awesome-icon :icon="item.icon" /></span>
            <div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div>
            <!-- <font-awesome-icon class="highlight-arrow" :icon="['fas', 'arrow-up-right-from-square']" /> -->
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
