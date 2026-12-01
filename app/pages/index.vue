<script setup lang="ts">
import { site } from '~/data/site'
const baseURL = useRuntimeConfig().app.baseURL
useSeoMeta({
  title: site.title,
  description: site.description,
  ogTitle: site.title,
  ogDescription: site.description,
  ogType: 'website',
  ogLocale: 'ru_RU',
  twitterCard: 'summary',
  themeColor: '#141614'
})
useHead({ link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }] })
</script>
<template><div><a class="skip-link" href="#main">Перейти к содержимому</a><SiteHeader /><main id="main"><HeroSection /><ServicesSection /><PortfolioSection /><AboutSection /><WorkflowSection /><ContactsSection /></main><SiteFooter /></div></template>
