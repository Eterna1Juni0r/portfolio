<script setup lang="ts">
import { navigation } from '~/data/site'
const menuOpen = ref(false)
</script>
<template>
  <header class="site-header shell">
    <a class="wordmark" href="#top" aria-label="SIGACHEV — наверх" @click="menuOpen = false">SIGACHEV<span>.</span></a>
    <nav class="desktop-nav" aria-label="Основная навигация"><a v-for="item in navigation" :key="item.href" :href="item.href">{{ item.label }}</a></nav>
    <div class="header-actions"><a class="header-contact" href="#contacts" @click="menuOpen = false">Контакты <span aria-hidden="true">↗</span></a><button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="mobile-nav" :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'" @click="menuOpen = !menuOpen"><span></span><span></span></button></div>
    <nav v-show="menuOpen" id="mobile-nav" class="mobile-nav" aria-label="Мобильная навигация"><a v-for="item in navigation" :key="item.href" :href="item.href" @click="menuOpen = false">{{ item.label }}</a></nav>
  </header>
</template>
