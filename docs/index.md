---
layout: home

hero:
  name: "老杭的知识库"
  text: "按主题沉淀，长期积累"
  tagline: "围绕编程语言、计算机基础、大数据与开发工具，整理可以持续复用的个人知识库。"
  actions:
    - theme: brand
      text: 编程语言
      link: /programming/
    - theme: alt
      text: 计算机基础
      link: /cs-basic/
    - theme: alt
      text: 大数据
      link: /bigdata/
    - theme: alt
      text: 开发工具
      link: /tools/
---

<HomeModuleGrid />

<SectionTitle title="内容分区" variant="map" />

<div class="topic-grid">
  <a class="topic-card" href="/programming/">
    <strong>编程语言</strong>
    <span>Java、Python、Go、JavaScript / TypeScript</span>
  </a>
  <a class="topic-card" href="/cs-basic/">
    <strong>计算机基础</strong>
    <span>数据结构与算法、计算机组成原理、操作系统、计算机网络</span>
  </a>
  <a class="topic-card" href="/bigdata/">
    <strong>大数据</strong>
    <span>Hadoop、Hive、Spark、Flink</span>
  </a>
  <a class="topic-card" href="/tools/">
    <strong>开发工具</strong>
    <span>Git、Linux、Docker、Kubernetes</span>
  </a>
</div>

<SectionTitle title="最新文章" variant="spark" />

<div class="article-grid">
  <a class="article-card" href="/programming/java/Java项目基础模块拆分">
    <span class="article-card__badge">编程语言</span>
    <h3>Java 项目基础模块拆分</h3>
    <p>从 controller、service、repository 到 model，梳理一个可长期演进的 Java 项目基础结构。</p>
  </a>
  <a class="article-card" href="/cs-basic/algorithm/数据结构入门：数组、链表与栈队列">
    <span class="article-card__badge">计算机基础</span>
    <h3>数据结构入门：数组、链表与栈队列</h3>
    <p>从访问方式、操作成本和问题模型切入，建立对基础数据结构的选择直觉。</p>
  </a>
  <a class="article-card" href="/bigdata/hadoop/大数据平台基础分层与组件职责">
    <span class="article-card__badge">大数据</span>
    <h3>大数据平台基础分层与组件职责</h3>
    <p>用分层视角理解 HDFS、YARN、Hive、Spark、Flink 等组件分别解决什么问题。</p>
  </a>
  <a class="article-card" href="/tools/git/Git日常协作最小工作流">
    <span class="article-card__badge">开发工具</span>
    <h3>Git 日常协作最小工作流</h3>
    <p>围绕同步主线、功能分支、小步提交和受控合并建立稳定节奏。</p>
  </a>
</div>
