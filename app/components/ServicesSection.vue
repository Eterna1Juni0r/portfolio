<script setup lang="ts">
import { services } from '~/data/services'
</script>
<template>
  <section id="services" class="section shell" aria-labelledby="services-title">
    <div class="section-heading"><span class="eyebrow">01 / Услуги</span><h2 id="services-title">Чем могу<br>помочь</h2></div>
    <div class="service-list"><article v-for="(service, index) in services" :key="service.title" class="service-row"><span class="row-index">0{{ index + 1 }}</span><h3>{{ service.title }}</h3><p>{{ service.description }}</p></article></div>
  </section>
</template>
