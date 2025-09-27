/**
 * Time Block Planner - 主入口文件
 * 
 * 这是插件的入口文件，负责初始化插件和注册命令
 */

import { App, Plugin, PluginSettingTab, Setting, Notice } from 'obsidian';
import { PluginSettings, DEFAULT_SETTINGS } from './src/constants';

export default class TimeBlockPlannerPlugin extends Plugin {
  settings: PluginSettings;

  async onload() {
    await this.loadSettings();

    // 添加命令
    this.addCommand({
      id: 'open-time-block-config',
      name: '打开时间块配置',
      callback: () => {
        new Notice('时间块配置功能开发中...');
      }
    });

    this.addCommand({
      id: 'generate-schedule',
      name: '生成今日日程',
      callback: () => {
        new Notice('日程生成功能开发中...');
      }
    });

    this.addCommand({
      id: 'extract-tasks',
      name: '提取今日任务',
      callback: () => {
        new Notice('任务提取功能开发中...');
      }
    });

    // 添加设置标签页
    this.addSettingTab(new TimeBlockPlannerSettingTab(this.app, this));

    // 添加状态栏
    this.addStatusBarItem().setText('时间块规划器已加载');
  }

  onunload() {
    // 清理资源
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}

class TimeBlockPlannerSettingTab extends PluginSettingTab {
  plugin: TimeBlockPlannerPlugin;

  constructor(app: App, plugin: TimeBlockPlannerPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl('h2', { text: '时间块规划器设置' });

    new Setting(containerEl)
      .setName('启用智能调度')
      .setDesc('是否启用智能任务-时间块匹配算法')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableSmartScheduling)
        .onChange(async (value) => {
          this.plugin.settings.enableSmartScheduling = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('自动提取任务')
      .setDesc('是否自动从daily journal中提取任务')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.autoExtractTasks)
        .onChange(async (value) => {
          this.plugin.settings.autoExtractTasks = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('启用容错机制')
      .setDesc('是否启用计划中断的自动恢复功能')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableFaultTolerance)
        .onChange(async (value) => {
          this.plugin.settings.enableFaultTolerance = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('启用时间记录')
      .setDesc('是否启用自动时间记录功能')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableTimeTracking)
        .onChange(async (value) => {
          this.plugin.settings.enableTimeTracking = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('启用Mermaid图表')
      .setDesc('是否在daily journal中生成Mermaid时间安排图表')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableMermaidCharts)
        .onChange(async (value) => {
          this.plugin.settings.enableMermaidCharts = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('华为日历同步')
      .setDesc('是否启用华为日历同步功能')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableHuaweiSync)
        .onChange(async (value) => {
          this.plugin.settings.enableHuaweiSync = value;
          await this.plugin.saveSettings();
        }));

    // 华为API配置
    if (this.plugin.settings.enableHuaweiSync) {
      new Setting(containerEl)
        .setName('华为API密钥')
        .setDesc('华为开发者API密钥')
        .addText(text => text
          .setPlaceholder('请输入华为API密钥')
          .setValue(this.plugin.settings.huaweiApiKey || '')
          .onChange(async (value) => {
            this.plugin.settings.huaweiApiKey = value;
            await this.plugin.saveSettings();
          }));

      new Setting(containerEl)
        .setName('华为用户ID')
        .setDesc('华为账号用户ID')
        .addText(text => text
          .setPlaceholder('请输入华为用户ID')
          .setValue(this.plugin.settings.huaweiUserId || '')
          .onChange(async (value) => {
            this.plugin.settings.huaweiUserId = value;
            await this.plugin.saveSettings();
          }));
    }

    // 调度算法权重配置
    containerEl.createEl('h3', { text: '调度算法权重配置' });

    new Setting(containerEl)
      .setName('能量匹配权重')
      .setDesc('任务能量需求与时间块能量等级的匹配权重')
      .addSlider(slider => slider
        .setLimits(0, 1, 0.1)
        .setValue(this.plugin.settings.energyMatchingWeight)
        .setDynamicTooltip()
        .onChange(async (value) => {
          this.plugin.settings.energyMatchingWeight = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('时间匹配权重')
      .setDesc('任务预估时间与时间块时长的匹配权重')
      .addSlider(slider => slider
        .setLimits(0, 1, 0.1)
        .setValue(this.plugin.settings.timeMatchingWeight)
        .setDynamicTooltip()
        .onChange(async (value) => {
          this.plugin.settings.timeMatchingWeight = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('类型匹配权重')
      .setDesc('任务类型与时间块类型的匹配权重')
      .addSlider(slider => slider
        .setLimits(0, 1, 0.1)
        .setValue(this.plugin.settings.typeMatchingWeight)
        .setDynamicTooltip()
        .onChange(async (value) => {
          this.plugin.settings.typeMatchingWeight = value;
          await this.plugin.saveSettings();
        }));

    // 数据管理
    containerEl.createEl('h3', { text: '数据管理' });

    new Setting(containerEl)
      .setName('数据保留天数')
      .setDesc('历史数据保留的天数')
      .addText(text => text
        .setPlaceholder('30')
        .setValue(this.plugin.settings.dataRetentionDays.toString())
        .onChange(async (value) => {
          const num = parseInt(value);
          if (!isNaN(num) && num > 0) {
            this.plugin.settings.dataRetentionDays = num;
            await this.plugin.saveSettings();
          }
        }));

    new Setting(containerEl)
      .setName('启用数据同步')
      .setDesc('是否启用跨设备数据同步')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enableDataSync)
        .onChange(async (value) => {
          this.plugin.settings.enableDataSync = value;
          await this.plugin.saveSettings();
        }));

    // 重置设置
    new Setting(containerEl)
      .setName('重置所有设置')
      .setDesc('将所有设置重置为默认值')
      .addButton(button => button
        .setButtonText('重置')
        .setWarning()
        .onClick(async () => {
          this.plugin.settings = Object.assign({}, DEFAULT_SETTINGS);
          await this.plugin.saveSettings();
          this.display(); // 重新显示设置界面
          new Notice('设置已重置为默认值');
        }));
  }
}
