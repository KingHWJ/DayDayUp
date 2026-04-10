import {defineConfig} from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "老杭的知识库",
    description: "天天向上",
    locale: "zh-CN",
    vite: {
        server: {
            watch: {
                // git worktree 下这台机器的原生文件事件不稳定，开发时改用轮询确保文档热更新。
                usePolling: true,
                interval: 120
            }
        }
    },
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        nav: [
            {text: 'Home', link: '/'},
            {text: '编程', link: '/markdown-examples'},
        ],

        sidebar: [
            {
                text: 'Java',
                items: [
                    {text: 'Java基础', link: '/markdown-examples'},
                    {text: 'Java高级', link: '/api-examples'}
                ]
            },
            {
                text: 'Python',
                items: [
                    {text: 'Python基础', link: '/cs-basic/计算机组成原理笔记'},
                    {text: 'Python高级', link: '/api-examples'}
                ]
            }
        ],

        socialLinks: [
            {icon: 'github', link: 'https://github.com/KingHWJ/DayDayUp'}
        ],

        search: {
            provider: 'local'
        }
    }
})
