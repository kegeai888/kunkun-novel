// 存储适配器：自动检测环境，选择 electron-store 或 localStorage
const isElectron = typeof window !== 'undefined' && window.electronAPI !== undefined

export const storage = {
  async get(key) {
    if (isElectron) {
      return await window.electronAPI.store.get(key)
    } else {
      const value = localStorage.getItem(key)
      return value ? JSON.parse(value) : null
    }
  },

  async set(key, value) {
    if (isElectron) {
      await window.electronAPI.store.set(key, value)
    } else {
      localStorage.setItem(key, JSON.stringify(value))
    }
  },

  async delete(key) {
    if (isElectron) {
      await window.electronAPI.store.delete(key)
    } else {
      localStorage.removeItem(key)
    }
  },

  async encryptApiKey(apiKey) {
    if (isElectron) {
      return await window.electronAPI.safeStorage.encrypt(apiKey)
    }
    return apiKey
  },

  async decryptApiKey(encrypted) {
    if (isElectron) {
      return await window.electronAPI.safeStorage.decrypt(encrypted)
    }
    return encrypted
  }
}

export const isElectronEnv = isElectron
