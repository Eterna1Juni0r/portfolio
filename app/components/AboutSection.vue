<script setup lang="ts">
import { site } from '~/data/site'
import { technologies } from '~/data/technologies'
</script>
<template>
  <section id="about" class="section shell about-section" aria-labelledby="about-title"><div class="section-heading"><span class="eyebrow">03 / Обо мне</span><h2 id="about-title">Внимание<br>к деталям<span class="accent">.</span></h2></div><div class="about-copy"><p class="about-main">{{ site.about }}</p><p class="muted">{{ site.experience }}</p></div>
    <div class="tech-block"><h3>Технологии</h3><ul class="tech-list"><li v-for="technology in technologies" :key="technology">{{ technology }}</li></ul></div>
  </section>
</template>
