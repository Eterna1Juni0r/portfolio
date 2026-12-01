<script setup lang="ts">
import { site } from '~/data/site'
</script>
<template>
  <section id="top" class="hero shell" aria-labelledby="hero-title">
    <div class="hero-topline"><span class="eyebrow">Независимый веб-разработчик</span><span class="hero-marker" aria-hidden="true">✳</span></div>
    <h1 id="hero-title">Разрабатываю<br><em>сайты</em> и веб-<br class="desktop-break">приложения<span class="accent">.</span></h1>
    <div class="hero-bottom"><p>{{ site.intro }}</p><a class="text-link" href="#projects">Смотреть проекты <span aria-hidden="true">↓</span></a></div>
  </section>
</template>
