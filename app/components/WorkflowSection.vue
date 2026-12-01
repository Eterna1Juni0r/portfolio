<script setup lang="ts">
import { workflow } from '~/data/workflow'
</script>
<template>
  <section id="workflow" class="section workflow-section" aria-labelledby="workflow-title"><div class="shell"><div class="section-heading"><span class="eyebrow">04 / Подход</span><h2 id="workflow-title">От идеи<br>до запуска</h2></div><ol class="workflow-list"><li v-for="(step, index) in workflow" :key="step.title"><span class="row-index">0{{ index + 1 }}</span><div><h3>{{ step.title }}</h3><p>{{ step.description }}</p></div></li></ol></div></section>
</template>
