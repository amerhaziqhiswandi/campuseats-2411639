import { useState, useCallback } from 'react'

function readFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : fallback
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error)
    return fallback
  }
}

export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => ({
    key,
    value: readFromStorage(key, initialValue),
  }))

  let currentValue = state.value
  if (state.key !== key) {
    currentValue = readFromStorage(key, initialValue)
    setState({ key, value: currentValue })
  }

  const setStoredValue = useCallback(
    (newValue) => {
      // Always read the latest value directly from localStorage so separate
      // components (VendorPage & MenuList) never overwrite each other's updates
      const latestInStorage = readFromStorage(key, initialValue)
      const valueToStore =
        typeof newValue === 'function' ? newValue(latestInStorage) : newValue

      try {
        localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (err) {
        console.error('Failed to save to localStorage:', err)
      }

      setState({ key, value: valueToStore })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  )

  return [currentValue, setStoredValue]
}