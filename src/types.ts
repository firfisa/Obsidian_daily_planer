/**
 * Time Block Planner - 核心数据类型定义
 * 
 * 这个文件包含了插件中使用的所有核心数据类型定义
 */

// 时间块类型枚举
export enum TimeBlockType {
  FOCUS = 'focus',
  WORK = 'work', 
  TASK = 'task',
  QUICK = 'quick',
  REVIEW = 'review',
  LEISURE = 'leisure',
  ROUTINE = 'routine'
}

// 任务优先级枚举
export enum TaskPriority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

// 任务来源枚举
export enum TaskSource {
  MANUAL = 'manual',
  DAILY_JOURNAL = 'daily_journal',
  DATAVIEW = 'dataview'
}

// 时间块状态枚举
export enum TimeBlockStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

// 时间块接口
export interface TimeBlock {
  id: string;
  name: string;
  duration: number; // 分钟
  type: TimeBlockType;
  startTime?: string; // HH:MM 格式
  endTime?: string;
  isFlexible: boolean; // 是否可以调整时间
  energyLevel: number; // 1-5 所需能量等级
  taskId?: string; // 分配的任务ID
  description?: string;
  color?: string; // 用于可视化的颜色
}

// 任务接口
export interface Task {
  id: string;
  title: string;
  description: string;
  estimatedDuration: number; // 分钟
  priority: TaskPriority;
  energyRequired: number; // 1-5
  canBreakDown: boolean;
  subtasks?: Task[];
  source: TaskSource;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  notes?: string;
}

// 调度的时间块接口
export interface ScheduledTimeBlock extends TimeBlock {
  task?: Task;
  status: TimeBlockStatus;
  actualStartTime?: string;
  actualEndTime?: string;
  notes?: string;
  efficiency?: number; // 0-1 效率评分
}

// 日程安排接口
export interface Schedule {
  date: string;
  timeBlocks: ScheduledTimeBlock[];
  tasks: Task[];
  conflicts: Conflict[];
  totalDuration: number;
  efficiency: number;
  createdAt: string;
  updatedAt: string;
}

// 冲突接口
export interface Conflict {
  id: string;
  type: 'time_overlap' | 'energy_mismatch' | 'duration_mismatch';
  description: string;
  timeBlockIds: string[];
  taskIds: string[];
  severity: 'low' | 'medium' | 'high';
  suggestedSolution?: string;
}

// 时间记录接口
export interface TimeRecord {
  id: string;
  taskId: string;
  timeBlockId: string;
  startTime: string;
  endTime: string;
  duration: number; // 实际持续时间（分钟）
  efficiency: number; // 0-1 效率评分
  notes?: string;
  createdAt: string;
}

// 时间报告接口
export interface TimeReport {
  date: string;
  totalFocusTime: number;
  totalTasksCompleted: number;
  averageEfficiency: number;
  timeBlocks: TimeRecord[];
  insights: string[];
  recommendations: string[];
}

// 插件设置接口
export interface PluginSettings {
  // 时间块配置
  defaultTimeBlocks: TimeBlock[];
  customTimeBlocks: TimeBlock[];
  
  // 任务配置
  autoExtractTasks: boolean;
  taskExtractionPattern: string;
  defaultTaskDuration: number;
  
  // 调度配置
  enableSmartScheduling: boolean;
  energyMatchingWeight: number; // 0-1
  timeMatchingWeight: number; // 0-1
  typeMatchingWeight: number; // 0-1
  
  // 容错配置
  enableFaultTolerance: boolean;
  autoRecoveryEnabled: boolean;
  minimalPlanEnabled: boolean;
  
  // 华为集成配置
  huaweiApiKey?: string;
  huaweiUserId?: string;
  enableHuaweiSync: boolean;
  
  // 时间记录配置
  enableTimeTracking: boolean;
  autoTimeTracking: boolean;
  timeTrackingMethod: 'manual' | 'automatic' | 'hybrid';
  
  // 可视化配置
  enableMermaidCharts: boolean;
  chartTheme: 'light' | 'dark' | 'auto';
  
  // 数据存储配置
  dataRetentionDays: number;
  enableDataSync: boolean;
}

// 华为日历事件接口
export interface HuaweiCalendarEvent {
  id?: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location?: string;
  reminder?: number; // 提前提醒时间（分钟）
  isAllDay: boolean;
}

// 任务分解结果接口
export interface TaskBreakdown {
  originalTask: Task;
  subtasks: Task[];
  totalEstimatedDuration: number;
  breakdownReason: string;
  confidence: number; // 0-1 分解置信度
}

// 调度结果接口
export interface SchedulingResult {
  schedule: Schedule;
  efficiency: number;
  conflicts: Conflict[];
  suggestions: string[];
  alternativeSchedules?: Schedule[];
}

// 用户行为数据接口
export interface UserBehaviorData {
  date: string;
  timeBlocksUsed: string[];
  tasksCompleted: string[];
  averageEfficiency: number;
  interruptions: number;
  recoveryActions: number;
  preferredTimeBlocks: string[];
  energyPatterns: { [hour: string]: number };
}

// 错误类型枚举
export enum ErrorType {
  VALIDATION_ERROR = 'validation_error',
  SCHEDULING_ERROR = 'scheduling_error',
  API_ERROR = 'api_error',
  STORAGE_ERROR = 'storage_error',
  NETWORK_ERROR = 'network_error'
}

// 错误接口
export interface AppError {
  type: ErrorType;
  message: string;
  details?: any;
  timestamp: string;
  stack?: string;
}

// 事件类型枚举
export enum EventType {
  TASK_CREATED = 'task_created',
  TASK_UPDATED = 'task_updated',
  TASK_COMPLETED = 'task_completed',
  TIME_BLOCK_STARTED = 'time_block_started',
  TIME_BLOCK_COMPLETED = 'time_block_completed',
  SCHEDULE_GENERATED = 'schedule_generated',
  CONFLICT_DETECTED = 'conflict_detected',
  PLAN_INTERRUPTED = 'plan_interrupted',
  RECOVERY_PLAN_GENERATED = 'recovery_plan_generated'
}

// 事件接口
export interface AppEvent {
  type: EventType;
  data: any;
  timestamp: string;
  userId?: string;
}
