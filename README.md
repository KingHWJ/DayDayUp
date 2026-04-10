# DayDayUp

基于 VitePress 搭建的个人知识库，用于沉淀编程语言、计算机基础、大数据和开发工具相关笔记。

## 当前信息架构

- `docs/programming/`：编程语言
- `docs/cs-basic/`：计算机基础
- `docs/bigdata/`：大数据
- `docs/tools/`：开发工具

## 导航维护约定

- 顶部导航只保留一级栏目，并通过下拉菜单承接高频专题入口。
- 左侧侧边栏按栏目前缀拆分，新增笔记时优先归入现有栏目目录。
- 目录路径统一使用英文，页面标题和正文说明使用中文，便于长期维护。
- 每个一级栏目都保留 `index.md`，用于维护学习路线、专题索引和推荐阅读顺序。

## 本地开发

```bash
pnpm install
pnpm docs:dev
pnpm docs:build
```
