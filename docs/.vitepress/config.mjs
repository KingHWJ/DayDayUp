import {defineConfig} from 'vitepress'

const programmingSidebar = [
    {
        text: '编程语言总览',
        items: [
            {text: '栏目首页', link: '/programming/'},
            {text: 'Java', link: '/programming/java/'},
            {text: 'Python', link: '/programming/python/'},
            {text: 'Go', link: '/programming/go/'},
            {text: 'JavaScript / TypeScript', link: '/programming/js-ts/'},
            {text: 'SQL', link: '/programming/sql/'},
            {text: 'Shell', link: '/programming/shell/'}
        ]
    },
    {
        text: '起步文章',
        items: [
            {text: 'Java 项目基础模块拆分', link: '/programming/java/Java项目基础模块拆分'}
        ]
    }
]

const csBasicSidebar = [
    {
        text: '计算机基础总览',
        items: [
            {text: '栏目首页', link: '/cs-basic/'},
            {text: '数据结构与算法', link: '/cs-basic/algorithm/'},
            {text: '计算机组成原理', link: '/cs-basic/organization/'},
            {text: '操作系统', link: '/cs-basic/os/'},
            {text: '计算机网络', link: '/cs-basic/network/'},
            {text: '数据库基础', link: '/cs-basic/database/'}
        ]
    },
    {
        text: '起步文章',
        items: [
            {text: '数据结构入门：数组、链表与栈队列', link: '/cs-basic/algorithm/数据结构入门：数组、链表与栈队列'}
        ]
    },
    {
        text: '现有笔记',
        items: [
            {text: '计算机组成原理笔记', link: '/cs-basic/organization/计算机组成原理笔记'}
        ]
    }
]

const bigdataSidebar = [
    {
        text: '大数据总览',
        items: [
            {text: '栏目首页', link: '/bigdata/'},
            {text: 'Hadoop', link: '/bigdata/hadoop/'},
            {text: 'Hive', link: '/bigdata/hive/'},
            {text: 'Spark', link: '/bigdata/spark/'},
            {text: 'Flink', link: '/bigdata/flink/'},
            {text: 'Kafka', link: '/bigdata/kafka/'},
            {text: 'HBase', link: '/bigdata/hbase/'},
            {text: '数仓建模', link: '/bigdata/warehouse/'},
            {text: '湖仓体系', link: '/bigdata/lakehouse/'}
        ]
    },
    {
        text: '起步文章',
        items: [
            {text: '大数据平台基础分层与组件职责', link: '/bigdata/hadoop/大数据平台基础分层与组件职责'}
        ]
    }
]

const toolsSidebar = [
    {
        text: '开发工具总览',
        items: [
            {text: '栏目首页', link: '/tools/'},
            {text: 'Git', link: '/tools/git/'},
            {text: 'Linux', link: '/tools/linux/'},
            {text: 'Docker', link: '/tools/docker/'},
            {text: 'Kubernetes', link: '/tools/kubernetes/'},
            {text: 'Maven / Gradle', link: '/tools/build-tools/'},
            {text: 'IDE 配置', link: '/tools/ide/'},
            {text: '环境搭建', link: '/tools/setup/'},
            {text: '常用脚本', link: '/tools/scripts/'}
        ]
    },
    {
        text: '起步文章',
        items: [
            {text: 'Git 日常协作最小工作流', link: '/tools/git/Git日常协作最小工作流'}
        ]
    }
]

export default defineConfig({
    title: '老杭的知识库',
    description: '按主题沉淀编程、基础学科、大数据与开发工具笔记',
    lang: 'zh-CN',
    locale: 'zh-CN',
    head: [
        ['meta', { name: 'theme-color', content: '#0066cc' }],
        ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }]
    ],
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
        logo: '/logo.svg',
        siteTitle: '老杭的知识库',
        outline: {
            level: [2, 3],
            label: '本页导航'
        },
        nav: [
            {text: '首页', link: '/'},
            {
                text: '编程语言',
                items: [
                    {text: '栏目首页', link: '/programming/'},
                    {text: 'Java', link: '/programming/java/'},
                    {text: 'Python', link: '/programming/python/'},
                    {text: 'Go', link: '/programming/go/'},
                    {text: 'JavaScript / TypeScript', link: '/programming/js-ts/'},
                    {text: 'SQL', link: '/programming/sql/'},
                    {text: 'Shell', link: '/programming/shell/'}
                ]
            },
            {
                text: '计算机基础',
                items: [
                    {text: '栏目首页', link: '/cs-basic/'},
                    {text: '数据结构与算法', link: '/cs-basic/algorithm/'},
                    {text: '计算机组成原理', link: '/cs-basic/organization/'},
                    {text: '操作系统', link: '/cs-basic/os/'},
                    {text: '计算机网络', link: '/cs-basic/network/'},
                    {text: '数据库基础', link: '/cs-basic/database/'}
                ]
            },
            {
                text: '大数据',
                items: [
                    {text: '栏目首页', link: '/bigdata/'},
                    {text: 'Hadoop', link: '/bigdata/hadoop/'},
                    {text: 'Hive', link: '/bigdata/hive/'},
                    {text: 'Spark', link: '/bigdata/spark/'},
                    {text: 'Flink', link: '/bigdata/flink/'},
                    {text: 'Kafka', link: '/bigdata/kafka/'},
                    {text: 'HBase', link: '/bigdata/hbase/'},
                    {text: '数仓建模', link: '/bigdata/warehouse/'},
                    {text: '湖仓体系', link: '/bigdata/lakehouse/'}
                ]
            },
            {
                text: '开发工具',
                items: [
                    {text: '栏目首页', link: '/tools/'},
                    {text: 'Git', link: '/tools/git/'},
                    {text: 'Linux', link: '/tools/linux/'},
                    {text: 'Docker', link: '/tools/docker/'},
                    {text: 'Kubernetes', link: '/tools/kubernetes/'},
                    {text: 'Maven / Gradle', link: '/tools/build-tools/'},
                    {text: 'IDE 配置', link: '/tools/ide/'},
                    {text: '环境搭建', link: '/tools/setup/'},
                    {text: '常用脚本', link: '/tools/scripts/'}
                ]
            }
        ],
        // 按栏目前缀匹配侧边栏，后续新增文档时只需要往对应目录追加页面即可。
        sidebar: {
            '/programming/': programmingSidebar,
            '/cs-basic/': csBasicSidebar,
            '/bigdata/': bigdataSidebar,
            '/tools/': toolsSidebar
        },
        socialLinks: [
            {icon: 'github', link: 'https://github.com/KingHWJ/DayDayUp'}
        ],
        search: {
            provider: 'local'
        },
        docFooter: {
            prev: '上一篇',
            next: '下一篇'
        },
        lastUpdated: {
            text: '最近更新于'
        },
        footer: {
            message: '基于 VitePress 构建的个人知识库',
            copyright: 'Copyright © 2024-present'
        }
    },
    appearance: 'dark'
})
