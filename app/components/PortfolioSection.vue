<script setup lang="ts">
import { projects } from '~/data/projects'
</script>
<template>
  <section id="projects" class="section projects-section" aria-labelledby="projects-title"><div class="shell">
    <div class="section-heading"><span class="eyebrow">02 / Портфолио</span><h2 id="projects-title">Избранные<br>проекты</h2></div>
    <p class="section-lead">Кейсы появятся здесь после добавления подтверждённых проектов.</p>
    <div class="project-grid"><article v-for="(project, index) in projects" :key="index" class="project-card"><div class="project-visual" aria-hidden="true"><span>Кейс {{ String(index + 1).padStart(2, '0') }}</span><span class="visual-shape"></span></div><div class="project-body"><span class="project-status">{{ project.status }}</span><h3>{{ project.title }}</h3><dl><div><dt>Задача</dt><dd>{{ project.task }}</dd></div><div><dt>Технологии</dt><dd>{{ project.technologies.length ? project.technologies.join(', ') : 'Будут указаны после публикации кейса' }}</dd></div><div><dt>Результат</dt><dd>{{ project.result }}</dd></div></dl></div></article></div>
  </div></section>
</template>
