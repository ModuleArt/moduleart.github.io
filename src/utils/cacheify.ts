interface CacheEntry<T> {
  value: T
  expiresAt?: number
}

interface CacheOptions {
  ttlMs?: number
  forceRefresh?: boolean
}

export async function cacheify<T>(key: string, fetcher: () => Promise<T> | T, options: CacheOptions = {}): Promise<T> {
  const { ttlMs, forceRefresh = false } = options

  if (typeof window === 'undefined' || !window.localStorage) {
    return await fetcher()
  }

  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) {
        const parsed = JSON.parse(raw) as CacheEntry<T>
        const isExpired = typeof parsed.expiresAt === 'number' && Date.now() > parsed.expiresAt

        if (!isExpired) {
          return parsed.value
        }

        localStorage.removeItem(key)
      }
    } catch {
      localStorage.removeItem(key)
    }
  }

  const value = await fetcher()

  const entry: CacheEntry<T> = {
    value,
    ...(typeof ttlMs === 'number' ? { expiresAt: Date.now() + ttlMs } : {}),
  }

  try {
    localStorage.setItem(key, JSON.stringify(entry))
  } catch (error) {
    console.warn(`Failed to write cache entry for key "${key}":`, error)
  }

  return value
}
