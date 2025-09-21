export const storage = {
  get: (key: string): string | null => {
    if (typeof window === 'undefined') return null
    
    try {
      return localStorage.getItem(key)
    } catch (error) {
      console.warn('Failed to get item from localStorage:', error)
      return null
    }
  },

  set: (key: string, value: string): boolean => {
    if (typeof window === 'undefined') return false
    
    try {
      localStorage.setItem(key, value)
      return true
    } catch (error) {
      console.warn('Failed to set item in localStorage:', error)
      return false
    }
  },

  remove: (key: string): boolean => {
    if (typeof window === 'undefined') return false
    
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.warn('Failed to remove item from localStorage:', error)
      return false
    }
  },

  clear: (): boolean => {
    if (typeof window === 'undefined') return false
    
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.warn('Failed to clear localStorage:', error)
      return false
    }
  }
}

export const getStorageItem = <T>(key: string, defaultValue: T): T => {
  const item = storage.get(key)
  
  if (item === null) {
    return defaultValue
  }
  
  try {
    return JSON.parse(item)
  } catch (error) {
    console.warn('Failed to parse localStorage item:', error)
    return defaultValue
  }
}

export const setStorageItem = <T>(key: string, value: T): boolean => {
  try {
    return storage.set(key, JSON.stringify(value))
  } catch (error) {
    console.warn('Failed to stringify and store item:', error)
    return false
  }
}
