export function createSafeStorage(resolveStorage) {
  const getStorage = () => {
    try {
      return resolveStorage()
    } catch {
      return null
    }
  }

  return {
    getItem(key, fallback = null) {
      try {
        return getStorage()?.getItem(key) ?? fallback
      } catch {
        return fallback
      }
    },
    getJSON(key, fallback) {
      try {
        const raw = getStorage()?.getItem(key)
        return raw == null ? fallback : JSON.parse(raw)
      } catch {
        return fallback
      }
    },
    setItem(key, value) {
      try {
        const storage = getStorage()
        if (!storage) return false
        storage.setItem(key, String(value))
        return true
      } catch {
        return false
      }
    },
    setJSON(key, value) {
      try {
        const storage = getStorage()
        if (!storage) return false
        storage.setItem(key, JSON.stringify(value))
        return true
      } catch {
        return false
      }
    },
    removeItem(key) {
      try {
        const storage = getStorage()
        if (!storage) return false
        storage.removeItem(key)
        return true
      } catch {
        return false
      }
    }
  }
}

export const localStore = createSafeStorage(() => globalThis.localStorage)
export const sessionStore = createSafeStorage(() => globalThis.sessionStorage)
