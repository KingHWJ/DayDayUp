<script setup>
import ModuleLogo from './ModuleLogo.vue'

const modules = [
    {
        type: 'programming',
        title: '编程语言',
        link: '/programming/',
        description: '从语法基础到工程实践，沉淀跨语言可复用的知识卡片。'
    },
    {
        type: 'cs-basic',
        title: '计算机基础',
        link: '/cs-basic/',
        description: '覆盖算法、计组、操作系统、网络与数据库基础，帮助建立系统视角。'
    },
    {
        type: 'bigdata',
        title: '大数据',
        link: '/bigdata/',
        description: '梳理离线与实时计算组件、数仓建模方法和湖仓体系理解。'
    },
    {
        type: 'tools',
        title: '开发工具',
        link: '/tools/',
        description: '记录环境搭建、Git 协作、容器化和高频命令的实践经验。'
    }
]
</script>

<template>
  <section class="home-module-grid">
    <article v-for="item in modules" :key="item.title" class="home-module-card">
      <div class="home-module-card__logo">
        <ModuleLogo :type="item.type" />
      </div>
      <div class="home-module-card__content">
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
        <a :href="item.link">进入栏目</a>
      </div>
    </article>
  </section>
</template>
