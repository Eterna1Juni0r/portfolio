<script setup lang="ts">
import { contacts } from '~/data/site'
</script>
<template>
  <section id="contacts" class="section contact-section shell" aria-labelledby="contacts-title"><span class="eyebrow">05 / Контакты</span><h2 id="contacts-title">Обсудим<br><em>ваш проект?</em></h2><p>Напишите в Telegram или на почту, чтобы обсудить задачу.</p><ul class="contact-list"><li v-for="contact in contacts" :key="contact.label"><span>{{ contact.label }}</span><a :href="contact.href" :target="contact.href.startsWith('http') ? '_blank' : undefined" :rel="contact.href.startsWith('http') ? 'noopener noreferrer' : undefined">{{ contact.value }}</a></li></ul></section>
</template>
