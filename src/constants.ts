/**
 * Time Block Planner - 常量定义
 * 
 * 这个文件包含了插件中使用的所有常量定义
 */

import { TimeBlock, TimeBlockType, PluginSettings } from './types';

// 重新导出类型
export type { PluginSettings };

// 默认时间块配置
export const DEFAULT_TIME_BLOCKS: TimeBlock[] = [
  // 早晨时段 - 高能量期
  {
    id: 'focus_2h_morning',
    name: '深度工作 (2小时)',
    duration: 120,
    type: TimeBlockType.FOCUS,
    startTime: '08:00',
    endTime: '10:00',
    isFlexible: true,
    energyLevel: 5,
    description: '适合复杂任务、学习、创作',
    color: '#4CAF50'
  },
  {
    id: 'focus_1h_morning',
    name: '专注工作 (1小时)',
    duration: 60,
    type: TimeBlockType.FOCUS,
    startTime: '10:00',
    endTime: '11:00',
    isFlexible: true,
    energyLevel: 4,
    description: '适合中等复杂度任务',
    color: '#8BC34A'
  },
  {
    id: 'routine_30m_morning',
    name: '日常事务 (30分钟)',
    duration: 30,
    type: TimeBlockType.ROUTINE,
    startTime: '11:00',
    endTime: '11:30',
    isFlexible: true,
    energyLevel: 3,
    description: '适合邮件、整理、计划',
    color: '#CDDC39'
  },

  // 下午时段 - 中等能量期
  {
    id: 'work_45m_afternoon',
    name: '协作工作 (45分钟)',
    duration: 45,
    type: TimeBlockType.WORK,
    startTime: '14:00',
    endTime: '14:45',
    isFlexible: true,
    energyLevel: 3,
    description: '适合会议、协作任务',
    color: '#FF9800'
  },
  {
    id: 'task_30m_afternoon',
    name: '具体任务 (30分钟)',
    duration: 30,
    type: TimeBlockType.TASK,
    startTime: '15:00',
    endTime: '15:30',
    isFlexible: true,
    energyLevel: 3,
    description: '适合具体执行任务',
    color: '#FFC107'
  },
  {
    id: 'break_15m_afternoon',
    name: '短暂休息 (15分钟)',
    duration: 15,
    type: TimeBlockType.QUICK,
    startTime: '15:30',
    endTime: '15:45',
    isFlexible: true,
    energyLevel: 2,
    description: '适合短暂休息、简单任务',
    color: '#FFEB3B'
  },

  // 傍晚时段 - 低能量期
  {
    id: 'quick_10m_evening',
    name: '快速处理 (10分钟)',
    duration: 10,
    type: TimeBlockType.QUICK,
    startTime: '19:00',
    endTime: '19:10',
    isFlexible: true,
    energyLevel: 2,
    description: '适合回复消息、简单整理',
    color: '#9C27B0'
  },
  {
    id: 'review_15m_evening',
    name: '回顾总结 (15分钟)',
    duration: 15,
    type: TimeBlockType.REVIEW,
    startTime: '20:00',
    endTime: '20:15',
    isFlexible: true,
    energyLevel: 2,
    description: '适合总结、反思',
    color: '#673AB7'
  },
  {
    id: 'leisure_30m_evening',
    name: '休闲时间 (30分钟)',
    duration: 30,
    type: TimeBlockType.LEISURE,
    startTime: '20:15',
    endTime: '20:45',
    isFlexible: true,
    energyLevel: 1,
    description: '适合阅读、娱乐',
    color: '#E91E63'
  }
];

// 时间块类型配置
export const TIME_BLOCK_TYPE_CONFIG = {
  [TimeBlockType.FOCUS]: {
    name: '专注时间',
    description: '需要高度集中注意力的深度工作',
    minDuration: 30,
    maxDuration: 180,
    defaultDuration: 60,
    energyLevel: 4,
    color: '#4CAF50'
  },
  [TimeBlockType.WORK]: {
    name: '工作协作',
    description: '需要与他人协作的工作任务',
    minDuration: 15,
    maxDuration: 90,
    defaultDuration: 45,
    energyLevel: 3,
    color: '#FF9800'
  },
  [TimeBlockType.TASK]: {
    name: '具体任务',
    description: '具体的执行性任务',
    minDuration: 15,
    maxDuration: 60,
    defaultDuration: 30,
    energyLevel: 3,
    color: '#FFC107'
  },
  [TimeBlockType.QUICK]: {
    name: '快速处理',
    description: '快速完成的简单任务',
    minDuration: 5,
    maxDuration: 20,
    defaultDuration: 10,
    energyLevel: 2,
    color: '#9C27B0'
  },
  [TimeBlockType.REVIEW]: {
    name: '回顾总结',
    description: '总结、反思、回顾',
    minDuration: 10,
    maxDuration: 30,
    defaultDuration: 15,
    energyLevel: 2,
    color: '#673AB7'
  },
  [TimeBlockType.LEISURE]: {
    name: '休闲时间',
    description: '放松、娱乐、阅读',
    minDuration: 15,
    maxDuration: 60,
    defaultDuration: 30,
    energyLevel: 1,
    color: '#E91E63'
  },
  [TimeBlockType.ROUTINE]: {
    name: '日常事务',
    description: '日常的例行事务',
    minDuration: 10,
    maxDuration: 45,
    defaultDuration: 30,
    energyLevel: 3,
    color: '#CDDC39'
  }
};

// 任务优先级配置
export const TASK_PRIORITY_CONFIG = {
  high: {
    name: '高优先级',
    color: '#F44336',
    weight: 3,
    description: '重要且紧急的任务'
  },
  medium: {
    name: '中优先级',
    color: '#FF9800',
    weight: 2,
    description: '重要但不紧急的任务'
  },
  low: {
    name: '低优先级',
    color: '#4CAF50',
    weight: 1,
    description: '不重要但可能需要完成的任务'
  }
};

// 能量等级配置
export const ENERGY_LEVEL_CONFIG = {
  1: {
    name: '低能量',
    description: '适合简单、轻松的任务',
    color: '#E91E63',
    recommendedTasks: ['阅读', '整理', '简单回复']
  },
  2: {
    name: '较低能量',
    description: '适合中等难度的任务',
    color: '#9C27B0',
    recommendedTasks: ['回顾', '总结', '简单创作']
  },
  3: {
    name: '中等能量',
    description: '适合常规工作任务',
    color: '#FF9800',
    recommendedTasks: ['协作', '执行', '日常事务']
  },
  4: {
    name: '较高能量',
    description: '适合需要专注的任务',
    color: '#4CAF50',
    recommendedTasks: ['学习', '创作', '复杂任务']
  },
  5: {
    name: '高能量',
    description: '适合最复杂、最需要专注的任务',
    color: '#2196F3',
    recommendedTasks: ['深度思考', '复杂创作', '重要决策']
  }
};

// 调度算法权重配置
export const SCHEDULING_WEIGHTS = {
  ENERGY_MATCH: 0.4,      // 能量匹配权重
  TIME_MATCH: 0.3,        // 时间匹配权重
  TYPE_MATCH: 0.2,        // 类型匹配权重
  PRIORITY_MATCH: 0.1     // 优先级匹配权重
};

// 时间匹配阈值
export const TIME_MATCH_THRESHOLDS = {
  PERFECT_MATCH: 0.9,     // 完美匹配
  GOOD_MATCH: 0.7,        // 良好匹配
  ACCEPTABLE_MATCH: 0.5,  // 可接受匹配
  POOR_MATCH: 0.3         // 较差匹配
};

// 任务分解配置
export const TASK_BREAKDOWN_CONFIG = {
  MAX_SUBTASK_DURATION: 60,    // 子任务最大持续时间（分钟）
  MIN_SUBTASK_DURATION: 10,    // 子任务最小持续时间（分钟）
  MAX_SUBTASKS: 5,             // 最大子任务数量
  BREAKDOWN_PATTERNS: [        // 分解模式
    '按步骤分解',
    '按时间分解',
    '按优先级分解',
    '按类型分解'
  ]
};

// 容错配置
export const FAULT_TOLERANCE_CONFIG = {
  MAX_DELAY_MINUTES: 30,       // 最大可接受延迟（分钟）
  RECOVERY_TIME_BUFFER: 15,    // 恢复时间缓冲（分钟）
  MINIMAL_PLAN_RATIO: 0.6,     // 最小计划比例
  AUTO_RECOVERY_ENABLED: true, // 是否启用自动恢复
  QUICK_RESTART_ENABLED: true  // 是否启用快速重启
};

// 华为API配置
export const HUAWEI_API_CONFIG = {
  BASE_URL: 'https://calendar-api.cloud.huawei.com',
  API_VERSION: 'v1',
  TIMEOUT: 10000,              // 请求超时时间（毫秒）
  MAX_RETRIES: 3,              // 最大重试次数
  RETRY_DELAY: 1000            // 重试延迟（毫秒）
};

// 时间记录配置
export const TIME_TRACKING_CONFIG = {
  AUTO_TRACKING_ENABLED: true, // 是否启用自动记录
  TRACKING_INTERVAL: 60000,    // 记录间隔（毫秒）
  MIN_TRACKING_DURATION: 5,    // 最小记录时长（分钟）
  MAX_TRACKING_DURATION: 240,  // 最大记录时长（分钟）
  EFFICIENCY_THRESHOLD: 0.7    // 效率阈值
};

// 数据存储配置
export const STORAGE_CONFIG = {
  MAX_CACHE_SIZE: 100,         // 最大缓存大小
  CACHE_TTL: 3600000,          // 缓存生存时间（毫秒）
  MAX_HISTORY_DAYS: 30,        // 最大历史记录天数
  BACKUP_INTERVAL: 86400000,   // 备份间隔（毫秒）
  COMPRESSION_ENABLED: true    // 是否启用数据压缩
};

// 用户界面配置
export const UI_CONFIG = {
  MODAL_WIDTH: 800,            // 模态框宽度
  MODAL_HEIGHT: 600,           // 模态框高度
  CHART_HEIGHT: 400,           // 图表高度
  ANIMATION_DURATION: 300,     // 动画持续时间（毫秒）
  DEBOUNCE_DELAY: 500,         // 防抖延迟（毫秒）
  TOAST_DURATION: 3000         // 提示持续时间（毫秒）
};

// 正则表达式模式
export const REGEX_PATTERNS = {
  TASK_EXTRACTION: /^[-*]\s*\[[\sx]\]\s*(.+)$/gm,  // 任务提取模式
  TIME_FORMAT: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, // 时间格式
  DATE_FORMAT: /^\d{4}-\d{2}-\d{2}$/,              // 日期格式
  DURATION_FORMAT: /^(\d+)([hm])$/,                // 持续时间格式
  EMAIL_FORMAT: /^[^\s@]+@[^\s@]+\.[^\s@]+$/       // 邮箱格式
};

// 错误消息
export const ERROR_MESSAGES = {
  INVALID_TIME_FORMAT: '时间格式无效，请使用 HH:MM 格式',
  INVALID_DURATION: '持续时间无效，请使用数字+单位格式（如：30m, 2h）',
  TASK_EXTRACTION_FAILED: '任务提取失败，请检查daily journal格式',
  SCHEDULING_FAILED: '调度生成失败，请检查任务和时间块配置',
  API_CONNECTION_FAILED: 'API连接失败，请检查网络连接',
  STORAGE_ERROR: '数据存储错误，请检查文件权限',
  VALIDATION_ERROR: '数据验证失败，请检查输入数据',
  PERMISSION_DENIED: '权限不足，请检查插件权限设置'
};

// 成功消息
export const SUCCESS_MESSAGES = {
  TASK_CREATED: '任务创建成功',
  TASK_UPDATED: '任务更新成功',
  TASK_DELETED: '任务删除成功',
  SCHEDULE_GENERATED: '日程安排生成成功',
  TIME_BLOCK_CREATED: '时间块创建成功',
  TIME_BLOCK_UPDATED: '时间块更新成功',
  TIME_BLOCK_DELETED: '时间块删除成功',
  CONFIG_SAVED: '配置保存成功',
  DATA_SYNCED: '数据同步成功',
  CALENDAR_SYNCED: '日历同步成功'
};

// 默认设置
export const DEFAULT_SETTINGS = {
  // 时间块配置
  defaultTimeBlocks: DEFAULT_TIME_BLOCKS,
  customTimeBlocks: [] as TimeBlock[],
  
  // 任务配置
  autoExtractTasks: true,
  taskExtractionPattern: REGEX_PATTERNS.TASK_EXTRACTION.source,
  defaultTaskDuration: 30,
  
  // 调度配置
  enableSmartScheduling: true,
  energyMatchingWeight: SCHEDULING_WEIGHTS.ENERGY_MATCH,
  timeMatchingWeight: SCHEDULING_WEIGHTS.TIME_MATCH,
  typeMatchingWeight: SCHEDULING_WEIGHTS.TYPE_MATCH,
  
  // 容错配置
  enableFaultTolerance: true,
  autoRecoveryEnabled: FAULT_TOLERANCE_CONFIG.AUTO_RECOVERY_ENABLED,
  minimalPlanEnabled: true,
  
  // 华为集成配置
  enableHuaweiSync: false,
  
  // 时间记录配置
  enableTimeTracking: true,
  autoTimeTracking: TIME_TRACKING_CONFIG.AUTO_TRACKING_ENABLED,
  timeTrackingMethod: 'hybrid' as const,
  
  // 可视化配置
  enableMermaidCharts: true,
  chartTheme: 'auto' as const,
  
  // 数据存储配置
  dataRetentionDays: STORAGE_CONFIG.MAX_HISTORY_DAYS,
  enableDataSync: true
};
