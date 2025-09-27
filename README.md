# Obsidian Time Block Planner - 智能时间块规划器

## 📋 项目概述

这是一个为Obsidian设计的智能时间块规划插件，旨在帮助用户通过科学的时间管理方法，将一天的时间划分为灵活的时间单元，并智能安排任务，解决拖延症和完美主义问题。

## 🎯 核心需求

### 用户痛点
1. **拖延症问题** - 需要自动化安排，减少手动操作
2. **完美主义倾向** - 需要容错机制，应对计划中断
3. **时间管理困难** - 需要科学的时间块划分和任务匹配
4. **执行难度高** - 需要最小化用户操作，提高坚持性

### 核心功能需求
1. **灵活时间块管理** - 将时间划分为不同类型的时间单元
2. **智能任务分解** - 自动将大任务分解为可管理的小块
3. **智能调度系统** - 根据任务属性和时间块特性进行匹配
4. **容错与恢复** - 应对计划中断和完美主义倾向
5. **自动化程度高** - 最小化用户操作，提高使用便利性
6. **可视化展示** - 生成Mermaid图表，直观显示日程安排
7. **华为日历集成** - 同步到华为账号日历，利用系统提醒

## 🧠 心理学与行为学设计原则

### 时间管理理论应用
- **番茄工作法** - 25分钟专注+5分钟休息
- **时间块理论** - 不同类型任务需要不同长度的时间块
- **能量管理** - 根据个人生物钟安排不同类型任务

### 行为心理学策略
- **2分钟规则** - 任何2分钟内可完成的任务立即执行
- **最差可接受结果** - 设定最低完成标准，避免完美主义陷阱
- **重启机制** - 当计划被打乱时，提供快速恢复选项

## 🏗️ 系统架构设计

### 整体架构图
```
┌─────────────────────────────────────────────────────────────────┐
│                    Obsidian Time Block Planner                 │
├─────────────────────────────────────────────────────────────────┤
│  User Interface Layer (用户界面层)                              │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐      │
│  │ 主控制面板  │ 时间块配置  │ 任务管理    │ 日程可视化  │      │
│  │ MainPanel   │ ConfigModal │ TaskModal   │ ScheduleView│      │
│  └─────────────┴─────────────┴─────────────┴─────────────┘      │
├─────────────────────────────────────────────────────────────────┤
│  Core Business Logic Layer (核心业务逻辑层)                     │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐      │
│  │ 时间块引擎  │ 任务引擎    │ 调度引擎    │ 容错引擎    │      │
│  │TimeBlockMgr │ TaskManager │ Scheduler   │ FaultToler  │      │
│  └─────────────┴─────────────┴─────────────┴─────────────┘      │
├─────────────────────────────────────────────────────────────────┤
│  Data Processing Layer (数据处理层)                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐      │
│  │ 任务提取器  │ 时间记录器  │ 数据同步器  │ 华为集成    │      │
│  │TaskExtractor│TimeTracker  │DataSync     │HuaweiAPI    │      │
│  └─────────────┴─────────────┴─────────────┴─────────────┘      │
├─────────────────────────────────────────────────────────────────┤
│  Data Storage Layer (数据存储层)                                │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐      │
│  │ 配置存储    │ 任务存储    │ 时间记录    │ 缓存管理    │      │
│  │ConfigStore  │TaskStore    │TimeStore    │CacheManager │      │
│  └─────────────┴─────────────┴─────────────┴─────────────┘      │
├─────────────────────────────────────────────────────────────────┤
│  External Integration Layer (外部集成层)                        │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐      │
│  │ ObsidianAPI │ DataviewAPI │ HuaweiAPI   │ MermaidAPI  │      │
│  │             │ (预留)      │             │             │      │
│  └─────────────┴─────────────┴─────────────┴─────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 时间块设计

### 基于生物钟的时间块配置

**🌅 早晨时段 (6:00-12:00) - 高能量期**
- `focus_2h` - 2小时深度工作块（适合复杂任务、学习、创作）
- `focus_1h` - 1小时专注块（适合中等复杂度任务）
- `routine_30m` - 30分钟日常块（适合邮件、整理、计划）

**🌞 下午时段 (12:00-18:00) - 中等能量期**
- `work_45m` - 45分钟工作块（适合会议、协作任务）
- `task_30m` - 30分钟任务块（适合具体执行任务）
- `break_15m` - 15分钟休息块（适合短暂休息、简单任务）

**🌆 傍晚时段 (18:00-22:00) - 低能量期**
- `quick_10m` - 10分钟快速块（适合回复消息、简单整理）
- `review_15m` - 15分钟回顾块（适合总结、反思）
- `leisure_30m` - 30分钟休闲块（适合阅读、娱乐）

## 🔧 核心数据结构

### TypeScript接口定义

```typescript
// 时间块接口
interface TimeBlock {
  id: string;
  name: string;
  duration: number; // 分钟
  type: 'focus' | 'work' | 'task' | 'quick' | 'review' | 'leisure' | 'routine';
  startTime?: string; // HH:MM 格式
  endTime?: string;
  isFlexible: boolean; // 是否可以调整时间
  energyLevel: 1-5; // 所需能量等级
  taskId?: string; // 分配的任务ID
}

// 任务接口
interface Task {
  id: string;
  title: string;
  description: string;
  estimatedDuration: number; // 分钟
  priority: 'high' | 'medium' | 'low';
  energyRequired: 1-5;
  canBreakDown: boolean;
  subtasks?: Task[];
  source: 'manual' | 'daily_journal' | 'dataview';
  tags: string[];
}

// 日程安排接口
interface Schedule {
  date: string;
  timeBlocks: ScheduledTimeBlock[];
  tasks: Task[];
  conflicts: Conflict[];
  totalDuration: number;
  efficiency: number;
}

// 调度的时间块接口
interface ScheduledTimeBlock extends TimeBlock {
  task?: Task;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  actualStartTime?: string;
  actualEndTime?: string;
  notes?: string;
}
```

## 🚀 开发计划

### 阶段1：基础框架 (2-3周)

**Week 1: 核心数据结构**
- [ ] 定义TypeScript接口 (TimeBlock, Task, Schedule等)
- [ ] 实现基础数据存储 (ConfigStore, TaskStore)
- [ ] 创建插件主入口和基础设置

**Week 2: 基础UI组件**
- [ ] 实现主控制面板 (MainPanel)
- [ ] 创建时间块配置界面 (TimeBlockConfigModal)
- [ ] 实现基础的任务管理界面 (TaskManagerModal)

**Week 3: 核心功能**
- [ ] 实现时间块管理器 (TimeBlockManager)
- [ ] 实现基础任务管理器 (TaskManager)
- [ ] 实现任务提取器 (TaskExtractor)

### 阶段2：智能调度 (3-4周)

**Week 4: 调度算法**
- [ ] 实现智能调度器 (SmartScheduler)
- [ ] 实现任务-时间块匹配算法
- [ ] 实现基础冲突解决

**Week 5: 任务分解**
- [ ] 实现任务分解算法
- [ ] 实现时间估算系统
- [ ] 实现任务优先级管理

**Week 6: 可视化**
- [ ] 实现Mermaid图表生成 (MermaidGenerator)
- [ ] 实现日程可视化界面 (ScheduleViewModal)
- [ ] 实现基础的时间块可视化

**Week 7: 集成测试**
- [ ] 端到端测试
- [ ] 性能优化
- [ ] 用户体验优化

### 阶段3：高级功能 (4-5周)

**Week 8: 容错机制**
- [ ] 实现容错管理器 (FaultToleranceManager)
- [ ] 实现计划中断处理
- [ ] 实现快速恢复机制

**Week 9: 时间记录**
- [ ] 实现时间记录器 (TimeTracker)
- [ ] 实现自动时间记录
- [ ] 实现时间报告生成

**Week 10: 华为集成**
- [ ] 实现华为API集成 (HuaweiCalendarIntegration)
- [ ] 实现日历同步功能
- [ ] 实现事件管理

**Week 11: 数据同步**
- [ ] 实现数据同步器 (DataSync)
- [ ] 实现配置同步
- [ ] 实现冲突解决

**Week 12: 优化和测试**
- [ ] 性能优化
- [ ] 内存管理优化
- [ ] 全面测试

### 阶段4：扩展功能 (预留)

**Week 13-16: 高级功能**
- [ ] Dataview深度集成
- [ ] AI任务分解 (预留)
- [ ] 个性化学习算法 (预留)
- [ ] 高级可视化 (预留)

## 📝 用户使用流程

### 1. 初始设置阶段
```
用户启动插件 → 打开设置面板 → 配置时间块模板 → 保存配置
```

**插件执行流程：**
1. `MainPanel.onOpen()` → 显示主界面
2. `TimeBlockConfigModal.open()` → 显示配置界面
3. `TimeBlockManager.createDefaultConfig()` → 创建默认配置
4. `ConfigStore.saveTimeBlockConfig()` → 保存配置

### 2. 日常计划阶段
```
用户打开daily journal → 提取任务 → 生成日程安排 → 查看可视化图表
```

**插件执行流程：**
1. `TaskExtractor.extractFromDailyJournal()` → 提取任务
2. `TaskManager.processTasks()` → 处理任务
3. `SmartScheduler.generateSchedule()` → 生成调度
4. `MermaidGenerator.generateChart()` → 生成图表
5. `ScheduleViewModal.renderSchedule()` → 显示结果

### 3. 执行阶段
```
用户按时间块执行任务 → 自动记录时间 → 实时调整计划
```

**插件执行流程：**
1. `TimeTracker.startTracking()` → 开始记录
2. `FaultToleranceManager.monitorProgress()` → 监控进度
3. `TimeTracker.recordFocusTime()` → 记录时间
4. `DataSync.syncTimeRecords()` → 同步数据

### 4. 调整阶段
```
计划被打乱 → 快速调整 → 重新生成安排
```

**插件执行流程：**
1. `FaultToleranceManager.handlePlanInterruption()` → 处理中断
2. `SmartScheduler.generateRecoveryPlan()` → 生成恢复计划
3. `ScheduleViewModal.updateSchedule()` → 更新显示

### 5. 同步阶段
```
生成最终安排 → 同步到华为日历 → 设置提醒
```

**插件执行流程：**
1. `HuaweiCalendarIntegration.authenticate()` → 验证身份
2. `HuaweiCalendarIntegration.syncScheduleToCalendar()` → 同步日程
3. `HuaweiCalendarIntegration.createCalendarEvent()` → 创建事件

## 📋 Daily Journal模板

### 增强的模板设计

```markdown
---
date: <% tp.date.now("YYYY-MM-DD") %>
type: daily-note
mood: neutral
tags:
  - journal
  - daily
focus: research
energy: 5
weather:
sleep-time:
time-blocks: [] # 自动生成的时间块配置
---

# <% tp.date.now("YYYY-MM-DD") %> 日志

## 🎯 今日时间安排
```mermaid
gantt
    title 今日时间安排
    dateFormat HH:mm
    axisFormat %H:%M
    
    section 早晨
    深度工作    :focus1, 08:00, 2h
    日常任务    :routine1, 10:00, 30m
    
    section 下午
    工作协作    :work1, 14:00, 45m
    具体任务    :task1, 15:00, 30m
    
    section 傍晚
    快速处理    :quick1, 19:00, 10m
    回顾总结    :review1, 20:00, 15m
```

## 📅 今日计划
- [ ] 

## 📊 今日数据
- **专注时间**: 小时
- **完成任务**: 个
- **学习内容**: 
- **运动情况**: 

## ✅ 今日完成
- 

## 🎯 今日重点
- 

## 💭 今日反思
- **收获**: 
- **困难**: 
- **改进**: 

## 📅 明日计划
- [ ] 
- [ ] 
- [ ] 

## 🔗 相关链接
- 今日研究笔记: 
- 今日阅读: 
- 今日灵感: 
```

## 🔍 技术可行性分析

### 高可行性 (90%+)
- 基础时间块管理
- 任务提取和编辑
- 基础调度算法
- Mermaid图表生成
- 插件设置和配置

### 中等可行性 (70-90%)
- 智能任务-时间块匹配
- 华为API集成
- 自动时间记录
- 复杂冲突解决

### 低可行性 (50-70%)
- 图形化拖拽界面 (需要复杂的前端技术)
- 实时时间记录 (需要系统级权限)
- 复杂的AI集成 (需要外部API)

## ⚙️ 技术配置

### 开发环境
- Node.js 16+
- TypeScript 4.7+
- Obsidian 0.15.0+
- esbuild (构建工具)

### 依赖包
- obsidian (Obsidian API)
- @types/node (Node.js类型定义)
- tslib (TypeScript运行时库)

### 构建配置
- esbuild.config.mjs - 构建配置
- tsconfig.json - TypeScript配置
- package.json - 项目配置

## 📱 平台支持

### 主要平台
- **Windows** - 完全支持
- **macOS** - 完全支持
- **Linux** - 完全支持

### 移动端
- **Android** - 基础支持 (通过remotely_save同步)
- **iOS** - 基础支持 (通过remotely_save同步)

## 🔐 数据安全

### 数据存储
- 所有数据存储在本地Obsidian vault中
- 通过remotely_save插件实现跨设备同步
- 华为日历集成使用官方API，数据安全有保障

### 隐私保护
- 不收集用户个人数据
- 所有计算在本地进行
- 华为API仅用于日历同步，不存储敏感信息

## 🚀 快速开始

### 安装步骤
1. 克隆项目到本地
2. 运行 `npm install` 安装依赖
3. 运行 `npm run build` 构建插件
4. 将插件文件夹复制到Obsidian插件目录
5. 在Obsidian中启用插件

### 开发模式
```bash
# 安装依赖
npm install

# 开发模式 (监听文件变化)
npm run dev

# 构建生产版本
npm run build

# 版本更新
npm run version
```

## 📞 技术支持

### 问题反馈
- 通过GitHub Issues提交问题
- 提供详细的错误信息和复现步骤
- 包含Obsidian版本和插件版本信息

### 功能建议
- 欢迎提交功能建议
- 详细描述使用场景和预期效果
- 考虑实现的复杂度和优先级

## 📄 许可证

MIT License - 详见LICENSE文件

## 🙏 致谢

- Obsidian团队提供的优秀平台
- 华为开发者平台提供的API支持
- 开源社区的技术支持

---

**注意**: 此插件需要Obsidian 0.15.0或更高版本，以及华为开发者账号用于日历同步功能。