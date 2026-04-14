import {defineConfig} from 'vitepress'

const sidebars = {
    '/programming/': [
        {
            text: '编程语言',
            items: [
                {text: 'Java', link: '/programming/java/'},
                {text: 'Python', link: '/programming/python/'},
                {text: 'Go', link: '/programming/go/'},
                {text: 'HTML & CSS', link: '/programming/html&css/'},
                {text: 'JavaScript / TypeScript', link: '/programming/js-ts/'},
                {text: 'SQL', link: '/programming/sql/'},
                {text: 'Shell', link: '/programming/shell/'},
                {text: 'Html / Css', link: '/programming/html&css/'},
            ]
        }
    ],
    '/cs-basic/': [
        {
            text: '计算机基础',
            items: [
                {text: '数据结构与算法', link: '/cs-basic/algorithm/'},
                {text: '计算机组成原理', link: '/cs-basic/organization/'},
                {text: '操作系统', link: '/cs-basic/os/'},
                {text: '计算机网络', link: '/cs-basic/network/'},
                {text: '数据库基础', link: '/cs-basic/database/'},
            ]
        }
    ],
    '/bigdata/': [
        {
            text: '大数据',
            items: [
                {text: 'Hadoop', link: '/bigdata/hadoop/'},
                {text: 'Hive', link: '/bigdata/hive/'},
                {text: 'Spark', link: '/bigdata/spark/'},
                {text: 'Flink', link: '/bigdata/flink/'},
                {text: 'Kafka', link: '/bigdata/kafka/'},
                {text: 'HBase', link: '/bigdata/hbase/'},
                {text: '数仓建模', link: '/bigdata/warehouse/'},
                {text: '湖仓体系', link: '/bigdata/lakehouse/'},
            ]
        }
    ],
    '/tools/': [
        {
            text: '开发工具',
            items: [
                {text: 'Git', link: '/tools/git/'},
                {text: 'Linux', link: '/tools/linux/'},
                {text: 'Docker', link: '/tools/docker/'},
                {text: 'Kubernetes', link: '/tools/kubernetes/'},
                {text: 'Maven / Gradle', link: '/tools/build-tools/'},
                {text: 'IDE 配置', link: '/tools/ide/'},
                {text: '环境搭建', link: '/tools/setup/'},
                {text: '常用脚本', link: '/tools/scripts/'},
            ]
        }
    ],

    '/programming/html&css/': [
        {
            text: 'Html / Css',
            items: [
                {text: 'Html基础语法与语义化', link: '/programming/html&css/快速学习'},
            ]
        }
    ],
    '/programming/java/': [
        {
            text: 'Java',
            items: [
                {text: 'Java基础语法与类型系统', link: '/programming/java/Java基础语法与类型系统'},
                {text: 'Java集合与泛型常用写法', link: '/programming/java/Java集合与泛型常用写法'},
                {text: 'Java项目基础模块拆分', link: '/programming/java/Java项目基础模块拆分'},
            ]
        }
    ],
    '/programming/python/': [
        {
            text: 'Python',
            items: [
                {text: 'Python基础语法与数据模型', link: '/programming/python/Python基础语法与数据模型'},
                {text: 'Python脚本与文件处理', link: '/programming/python/Python脚本与文件处理'},
            ]
        }
    ],
    '/programming/go/': [
        {
            text: 'Go',
            items: [
                {text: 'Go基础语法与工程布局', link: '/programming/go/Go基础语法与工程布局'},
                {text: 'Goroutine与Channel入门', link: '/programming/go/Goroutine与Channel入门'},
            ]
        }
    ],
    '/programming/html&css/': [
        {
            text: 'HTML & CSS',
            items: [
                {text: '30 分钟读懂 HTML + CSS', link: '/programming/html&css/快速学习'},
            ]
        }
    ],
    '/programming/js-ts/': [
        {
            text: 'JavaScript / TypeScript',
            items: [
                {text: 'JavaScript执行机制与异步模型', link: '/programming/js-ts/JavaScript执行机制与异步模型'},
                {text: 'TypeScript类型系统基础', link: '/programming/js-ts/TypeScript类型系统基础'},
            ]
        }
    ],
    '/programming/sql/': [
        {
            text: 'SQL',
            items: [
                {text: 'SQL基础查询与结果集整理', link: '/programming/sql/SQL基础查询与结果集整理'},
                {text: 'SQL连接聚合与窗口函数', link: '/programming/sql/SQL连接聚合与窗口函数'},
            ]
        }
    ],
    '/programming/shell/': [
        {
            text: 'Shell',
            items: [
                {text: 'Shell常用命令组合方式', link: '/programming/shell/Shell常用命令组合方式'},
                {text: 'Bash脚本与文本处理基础', link: '/programming/shell/Bash脚本与文本处理基础'},
            ]
        }
    ],
    '/cs-basic/algorithm/': [
        {
            text: '数据结构与算法',
            items: [
                {text: '数据结构入门：数组、链表与栈队列', link: '/cs-basic/algorithm/数据结构入门：数组、链表与栈队列'},
                {text: '排序查找与复杂度分析', link: '/cs-basic/algorithm/排序查找与复杂度分析'},
            ]
        }
    ],
    '/cs-basic/organization/': [
        {
            text: '计算机组成原理',
            items: [
                {text: '冯诺依曼结构与指令执行', link: '/cs-basic/organization/冯诺依曼结构与指令执行'},
                {text: '存储层次与缓存局部性', link: '/cs-basic/organization/存储层次与缓存局部性'},
                {text: '计算机组成原理笔记', link: '/cs-basic/organization/计算机组成原理笔记'},
            ]
        }
    ],
    '/cs-basic/os/': [
        {
            text: '操作系统',
            items: [
                {text: '进程线程与调度基础', link: '/cs-basic/os/进程线程与调度基础'},
                {text: '内存管理与文件系统入门', link: '/cs-basic/os/内存管理与文件系统入门'},
            ]
        }
    ],
    '/cs-basic/network/': [
        {
            text: '计算机网络',
            items: [
                {text: '网络分层与常见协议', link: '/cs-basic/network/网络分层与常见协议'},
                {text: 'TCP可靠传输与连接管理', link: '/cs-basic/network/TCP可靠传输与连接管理'},
            ]
        }
    ],
    '/cs-basic/database/': [
        {
            text: '数据库基础',
            items: [
                {text: '事务隔离级别与一致性', link: '/cs-basic/database/事务隔离级别与一致性'},
                {text: '索引结构与查询计划入门', link: '/cs-basic/database/索引结构与查询计划入门'},
            ]
        }
    ],
    '/bigdata/hadoop/': [
        {
            text: 'Hadoop',
            items: [
                {text: '大数据平台基础分层与组件职责', link: '/bigdata/hadoop/大数据平台基础分层与组件职责'},
                {text: 'HDFS存储模型与数据块机制', link: '/bigdata/hadoop/HDFS存储模型与数据块机制'},
            ]
        }
    ],
    '/bigdata/hive/': [
        {
            text: 'Hive',
            items: [
                {text: 'Hive表模型与分区分桶', link: '/bigdata/hive/Hive表模型与分区分桶'},
                {text: 'Hive执行流程与调优抓手', link: '/bigdata/hive/Hive执行流程与调优抓手'},
            ]
        }
    ],
    '/bigdata/spark/': [
        {
            text: 'Spark',
            items: [
                {text: 'Spark计算模型与DataFrame基础', link: '/bigdata/spark/Spark计算模型与DataFrame基础'},
                {text: 'SparkShuffle机制与性能优化', link: '/bigdata/spark/SparkShuffle机制与性能优化'},
            ]
        }
    ],
    '/bigdata/flink/': [
        {
            text: 'Flink',
            items: [
                {text: 'Flink流处理模型与时间语义', link: '/bigdata/flink/Flink流处理模型与时间语义'},
                {text: 'Flink状态管理与Checkpoint', link: '/bigdata/flink/Flink状态管理与Checkpoint'},
            ]
        }
    ],
    '/bigdata/kafka/': [
        {
            text: 'Kafka',
            items: [
                {text: 'Kafka存储模型与分区设计', link: '/bigdata/kafka/Kafka存储模型与分区设计'},
                {text: 'Kafka可靠性与消费语义', link: '/bigdata/kafka/Kafka可靠性与消费语义'},
            ]
        }
    ],
    '/bigdata/hbase/': [
        {
            text: 'HBase',
            items: [
                {text: 'HBase数据模型与RowKey设计', link: '/bigdata/hbase/HBase数据模型与RowKey设计'},
                {text: 'HBase读写路径与热点规避', link: '/bigdata/hbase/HBase读写路径与热点规避'},
            ]
        }
    ],
    '/bigdata/warehouse/': [
        {
            text: '数仓建模',
            items: [
                {text: '数仓分层：ODS到ADS', link: '/bigdata/warehouse/数仓分层：ODS到ADS'},
                {text: '维度建模与事实表设计', link: '/bigdata/warehouse/维度建模与事实表设计'},
            ]
        }
    ],
    '/bigdata/lakehouse/': [
        {
            text: '湖仓体系',
            items: [
                {text: '从数据湖到湖仓一体', link: '/bigdata/lakehouse/从数据湖到湖仓一体'},
                {text: '表格式与批流一体思路', link: '/bigdata/lakehouse/表格式与批流一体思路'},
            ]
        }
    ],
    '/tools/git/': [
        {
            text: 'Git',
            items: [
                {text: 'Git日常协作最小工作流', link: '/tools/git/Git日常协作最小工作流'},
                {text: 'Git冲突处理与回滚思路', link: '/tools/git/Git冲突处理与回滚思路'},
            ]
        }
    ],
    '/tools/linux/': [
        {
            text: 'Linux',
            items: [
                {text: 'Linux文件权限与目录操作', link: '/tools/linux/Linux文件权限与目录操作'},
                {text: 'Linux进程日志与网络排障', link: '/tools/linux/Linux进程日志与网络排障'},
            ]
        }
    ],
    '/tools/docker/': [
        {
            text: 'Docker',
            items: [
                {text: 'Docker镜像容器与生命周期', link: '/tools/docker/Docker镜像容器与生命周期'},
                {text: 'Docker网络数据卷与调试', link: '/tools/docker/Docker网络数据卷与调试'},
            ]
        }
    ],
    '/tools/kubernetes/': [
        {
            text: 'Kubernetes',
            items: [
                {text: 'Kubernetes核心对象入门', link: '/tools/kubernetes/Kubernetes核心对象入门'},
                {text: 'Kubernetes部署排障基本路径', link: '/tools/kubernetes/Kubernetes部署排障基本路径'},
            ]
        }
    ],
    '/tools/build-tools/': [
        {
            text: 'Maven / Gradle',
            items: [
                {text: 'Maven生命周期与依赖管理', link: '/tools/build-tools/Maven生命周期与依赖管理'},
                {text: 'Gradle任务模型与基础配置', link: '/tools/build-tools/Gradle任务模型与基础配置'},
            ]
        }
    ],
    '/tools/ide/': [
        {
            text: 'IDE 配置',
            items: [
                {text: 'IntelliJ IDEA效率配置清单', link: '/tools/ide/IntelliJ IDEA效率配置清单'},
                {text: 'VSCode工作区与插件建议', link: '/tools/ide/VSCode工作区与插件建议'},
            ]
        }
    ],
    '/tools/setup/': [
        {
            text: '环境搭建',
            items: [
                {text: 'Java与Node本地开发环境搭建', link: '/tools/setup/Java与Node本地开发环境搭建'},
                {text: 'Python开发环境与虚拟环境管理', link: '/tools/setup/Python开发环境与虚拟环境管理'},
            ]
        }
    ],
    '/tools/scripts/': [
        {
            text: '常用脚本',
            items: [
                {text: 'Bash脚本模板与参数处理', link: '/tools/scripts/Bash脚本模板与参数处理'},
                {text: '定时任务与排障脚本整理', link: '/tools/scripts/定时任务与排障脚本整理'},
            ]
        }
    ],
}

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
            {text: '<span class="nav-link-label nav-link-label--home">首页</span>', link: '/'},
            {
                text: '<span class="nav-link-label nav-link-label--programming">编程语言</span>',
                items: [
                    {text: 'Java', link: '/programming/java/'},
                    {text: 'Python', link: '/programming/python/'},
                    {text: 'Go', link: '/programming/go/'},
                    {text: 'HTML & CSS', link: '/programming/html&css/'},
                    {text: 'JavaScript / TypeScript', link: '/programming/js-ts/'},
                    {text: 'SQL', link: '/programming/sql/'},
                    {text: 'Shell', link: '/programming/shell/'},
                    {text: 'Html / Css', link: '/programming/html&css/'},
                ]
            },
            {
                text: '<span class="nav-link-label nav-link-label--cs-basic">计算机基础</span>',
                items: [
                    {text: '数据结构与算法', link: '/cs-basic/algorithm/'},
                    {text: '计算机组成原理', link: '/cs-basic/organization/'},
                    {text: '操作系统', link: '/cs-basic/os/'},
                    {text: '计算机网络', link: '/cs-basic/network/'},
                    {text: '数据库基础', link: '/cs-basic/database/'},
                ]
            },
            {
                text: '<span class="nav-link-label nav-link-label--bigdata">大数据</span>',
                items: [
                    {text: 'Hadoop', link: '/bigdata/hadoop/'},
                    {text: 'Hive', link: '/bigdata/hive/'},
                    {text: 'Spark', link: '/bigdata/spark/'},
                    {text: 'Flink', link: '/bigdata/flink/'},
                    {text: 'Kafka', link: '/bigdata/kafka/'},
                    {text: 'HBase', link: '/bigdata/hbase/'},
                    {text: '数仓建模', link: '/bigdata/warehouse/'},
                    {text: '湖仓体系', link: '/bigdata/lakehouse/'},
                ]
            },
            {
                text: '<span class="nav-link-label nav-link-label--tools">开发工具</span>',
                items: [
                    {text: 'Git', link: '/tools/git/'},
                    {text: 'Linux', link: '/tools/linux/'},
                    {text: 'Docker', link: '/tools/docker/'},
                    {text: 'Kubernetes', link: '/tools/kubernetes/'},
                    {text: 'Maven / Gradle', link: '/tools/build-tools/'},
                    {text: 'IDE 配置', link: '/tools/ide/'},
                    {text: '环境搭建', link: '/tools/setup/'},
                    {text: '常用脚本', link: '/tools/scripts/'},
                ]
            }
        ],
        sidebar: sidebars,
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
