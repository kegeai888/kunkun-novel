import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'
import { storage } from '@/utils/storage-adapter'

// Default model config - 默认模型配置
const DEFAULT_MODEL = 'gemini-3-flash-preview'

// Settings store - 设置状态管理
export const useSettingsStore = defineStore('settings', () => {
  // State
  const isDark = ref(false)
  const apiConfig = ref({
    channel: 'aikegeai',
    baseUrl: 'https://ai.kegeai.top',
    apiKey: '',
    model: DEFAULT_MODEL,
    temperature: 0.7,
    maxTokens: 8192,
    timeout: 600
  })
  const stageModels = ref({
    architecture: '',
    blueprint: '',
    chapter: '',
    finalize: '',
    enrich: ''
  })

  // 初始化：从存储加载数据
  const initialized = ref(false)
  async function initialize() {
    if (!initialized.value) {
      // 加载主题
      const theme = await storage.get('theme')
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        isDark.value = true
      }

      // 加载 API 配置
      const savedApiConfig = await storage.get('api_config')
      if (savedApiConfig) {
        // 解密 API Key
        if (savedApiConfig.apiKey) {
          savedApiConfig.apiKey = await storage.decryptApiKey(savedApiConfig.apiKey)
        }
        apiConfig.value = savedApiConfig
      }

      // 加载环节模型配置
      const savedStageModels = await storage.get('stage_models')
      if (savedStageModels) {
        stageModels.value = savedStageModels
      }

      initialized.value = true
    }
  }
  initialize()

  // Get config for specific stage - 获取特定环节的配置
  function getStageConfig(stage) {
    const stageModel = stageModels.value[stage]
    if (stageModel) {
      return { ...apiConfig.value, model: stageModel }
    }
    return apiConfig.value
  }

  // Watch theme changes and apply - 监听主题变化并应用
  watch(isDark, async (newValue) => {
    if (newValue) {
      document.documentElement.classList.add('dark')
      await storage.set('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      await storage.set('theme', 'light')
    }
  }, { immediate: true })

  // Actions
  // Toggle dark mode - 切换深色模式
  function toggleDark() {
    isDark.value = !isDark.value
  }

  // Update API config - 更新 API 配置
  async function updateApiConfig(config) {
    // 加密 API Key
    if (config.apiKey) {
      config.apiKey = await storage.encryptApiKey(config.apiKey)
    }
    apiConfig.value = { ...apiConfig.value, ...config }
    await storage.set('api_config', apiConfig.value)
  }

  // Update stage models - 更新环节模型配置
  async function updateStageModels(models) {
    stageModels.value = { ...stageModels.value, ...models }
    await storage.set('stage_models', stageModels.value)
  }

  return {
    isDark,
    apiConfig,
    stageModels,
    toggleDark,
    updateApiConfig,
    updateStageModels,
    getStageConfig
  }
})
