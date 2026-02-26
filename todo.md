# 项目维护记录

## 📋 概述

本文档记录项目的二次开发、优化和修复工作，供后续维护和代码回溯参考。

---

## 📦 仓库信息

- **仓库地址**: https://github.com/kegeai888/kunkun-novel
- **Owner**: kegeai888
- **Email**: ihuangke222@gmail.com

---

## 📦 仓库信息

- **仓库地址**: https://github.com/kegeai888/kunkun-novel
- **Owner**: kegeai888
- **Email**: ihuangke222@gmail.com

## 🛠️ 开发工作记录

### 2024-02-26 - 项目初始化

**提交**: `806c509` - feat: init

**工作内容**:
- 初始化 Vue 3 + Vite 项目
- 集成 Naive UI、Tailwind CSS、Pinia 状态管理
- 实现雪花写作法核心流程
- 搭建基础 UI 组件架构

**技术栈**:
- Vue 3 + Vite
- Naive UI (UI 组件库)
- Tailwind CSS (样式)
- Pinia (状态管理)
- Vue Router (路由)

---

### 2024-02-26 - 体验优化

**提交**: `42e01b9` - 增加体验

**工作内容**:
- 优化用户首次使用体验
- 改进设置界面交互
- 调整默认配置

---

### 2025-02-27 - 人物关系图谱功能

**提交**: `a4590eb` - feat 增加人物关系关联图谱

**工作内容**:
- 新增 `src/components/compass/` 关系图谱可视化模块
- 集成 ECharts 实现人物关系图谱展示
- 新增关系图谱生成器 `src/api/compass-generator.js`
- 新增图谱提示词模块 `src/prompts/compass.js`

**新增组件**:
| 组件 | 功能 |
|------|------|
| `CompassGraph.vue` | 关系图谱主图 |
| `CompassSidebar.vue` | 侧边栏（人物列表） |
| `CompassTimeline.vue` | 时间线视图 |
| `CompassToolbar.vue` | 工具栏 |
| `ChapterRelationGraph.vue` | 章节关系图 |
| `InspirationCompass.vue` | 灵感罗盘主组件 |
| `RelationPopover.vue` | 关系弹出框 |
| `AuditPanel.vue` | 审核面板 |

---

## 📐 架构说明

### 核心模块

| 模块 | 路径 | 职责 |
|------|------|------|
| API 层 | `src/api/` | LLM 调用、生成逻辑 |
| 提示词 | `src/prompts/` | 模块化提示词管理 |
| 状态管理 | `src/stores/novel.js` | 项目数据持久化 |
| 组件 | `src/components/` | UI 组件 |
| 视图 | `src/views/` | 页面视图 |

### 数据流

```
用户输入 → API 配置 → 生成器 → LLM API → 响应解析 → 状态存储 → UI 更新
```

---

## 🔧 关键约束

1. **章节大纲格式**: 解析依赖 `第 N 章 - 标题` 固定格式
2. **Token 限制**:
   - 大纲生成: `tokensPerChapter = 200`
   - 前章结尾截取: 800 字
   - 大纲上下文: 最近 100 章
3. **数据持久化**: localStorage，键名 `novel_projects`
4. **路由 Base Path**: `/huobao-novel/`

---

## 🔄 添加新功能的流程

### 1. 添加新的生成阶段

1. 在 `src/prompts/` 添加提示词函数
2. 在 `src/api/generator.js` 添加生成函数
3. 在 `src/stores/novel.js` 的 `createProject()` 初始化字段
4. 在对应 Panel 组件调用生成函数

### 2. 修改提示词

直接编辑 `src/prompts/*.js`，使用模板字符串传参

### 3. 调整 Token 限制

修改 `src/api/generator.js` 中的:
- `tokensPerChapter`
- `limitChapterBlueprint()` 的 `limit` 参数
- `previousChapterExcerpt` 截取长度

---

## 🐛 常见问题

### Q: 生成中断后如何续传?
A: 架构/大纲生成支持断点续传，代码中通过检查已有内容是否存在来决定是否跳过该阶段

### Q: 如何调整生成章节数?
A: 修改项目创建时的 `numberOfChapters` 字段，生成时会自动续写新章节

### Q: 如何支持新的 LLM 提供商?
A: 修改 `src/api/llm.js` 中的 `chatCompletion` 函数，支持 OpenAI 兼容 API

---

## 📝 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| v1.0.0 | 2024-02-26 | 初始化版本 |
| v1.1.0 | 2024-02-26 | 体验优化 |
| v1.2.0 | 2025-02-27 | 新增人物关系图谱 |

---

*最后更新: 2025-02-27*
