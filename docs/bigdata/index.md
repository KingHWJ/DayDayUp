<ModuleHeader
  type="bigdata"
  title="大数据"
  tagline="Big Data"
  description="围绕离线与实时计算平台、数仓建模与湖仓体系，构建从组件到架构的整体理解。"
/>

<SectionTitle title="内容分区" variant="data" />

<div class="topic-grid">
  <a class="topic-card" href="/bigdata/hadoop/">
    <strong>Hadoop</strong>
    <span>Hadoop 是很多大数据平台的基础设施层，核心在存储和资源管理。</span>
  </a>
  <a class="topic-card" href="/bigdata/hive/">
    <strong>Hive</strong>
    <span>Hive 适合离线分析和数仓开发，重点在表模型、分区设计和 SQL 执行链路。</span>
  </a>
  <a class="topic-card" href="/bigdata/spark/">
    <strong>Spark</strong>
    <span>Spark 统一了多种计算模型，但真正的重点仍然是执行计划和数据移动成本。</span>
  </a>
  <a class="topic-card" href="/bigdata/flink/">
    <strong>Flink</strong>
    <span>Flink 的关键优势在流处理模型、状态管理和端到端实时链路能力。</span>
  </a>
  <a class="topic-card" href="/bigdata/kafka/">
    <strong>Kafka</strong>
    <span>Kafka 既是消息队列，也是很多数据平台的实时入口，核心在分区与副本模型。</span>
  </a>
  <a class="topic-card" href="/bigdata/hbase/">
    <strong>HBase</strong>
    <span>HBase 适合海量稀疏数据的随机读写，关键在表设计和热点控制。</span>
  </a>
  <a class="topic-card" href="/bigdata/warehouse/">
    <strong>数仓建模</strong>
    <span>数仓建模的重点在分层、主题域划分和指标口径统一，不只是表结构设计。</span>
  </a>
  <a class="topic-card" href="/bigdata/lakehouse/">
    <strong>湖仓体系</strong>
    <span>湖仓体系关注存储、元数据和计算引擎之间如何形成统一的数据平台能力。</span>
  </a>
</div>

<SectionTitle title="重点文章" variant="spark" />

<div class="article-grid">
  <a class="article-card" href="/bigdata/hadoop/大数据平台基础分层与组件职责">
    <span class="article-card__badge">Hadoop</span>
    <h3>大数据平台基础分层与组件职责</h3>
    <p>先建立平台分层认知，再理解 HDFS、YARN、Hive、Spark、Flink 各自的位置。</p>
  </a>
  <a class="article-card" href="/bigdata/hive/Hive表模型与分区分桶">
    <span class="article-card__badge">Hive</span>
    <h3>Hive表模型与分区分桶</h3>
    <p>把内部表、外部表、分区和分桶放回数据组织方式里统一理解。</p>
  </a>
  <a class="article-card" href="/bigdata/spark/Spark计算模型与DataFrame基础">
    <span class="article-card__badge">Spark</span>
    <h3>Spark计算模型与DataFrame基础</h3>
    <p>从 RDD 到 DataFrame，理解 Spark 为什么更适合以数据转换链来组织计算。</p>
  </a>
  <a class="article-card" href="/bigdata/flink/Flink流处理模型与时间语义">
    <span class="article-card__badge">Flink</span>
    <h3>Flink流处理模型与时间语义</h3>
    <p>从事件时间、处理时间到 Watermark，理解实时计算为何离不开时间语义。</p>
  </a>
</div>
