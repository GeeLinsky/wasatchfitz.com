import { useState, useContext, createContext, useCallback } from "react"
import type { Dispatch, SetStateAction } from "react"

interface ConfigContextType {
  isDark: boolean
  setIsDark: Dispatch<SetStateAction<boolean>>
}

const ConfigContext = createContext<ConfigContextType | null>(null)

export const useConfigContext = () => {
  const context = useContext(ConfigContext)
  if (!context) {
    throw new Error("useConfigContext must be used within a ConfigProvider")
  }
  return context
}

const getInitialIsDark = () => {
  if (typeof window === "undefined") return false
  // No saved choice: default to light
  return localStorage.getItem("color") === "dark"
}

export const ConfigProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDarkState] = useState(getInitialIsDark)

  // Only an explicit choice is saved
  const setIsDark: Dispatch<SetStateAction<boolean>> = useCallback((value) => {
    setIsDarkState((prev) => {
      const next = typeof value === "function" ? value(prev) : value
      localStorage.setItem("color", next ? "dark" : "light")
      return next
    })
  }, [])

  return (
    <ConfigContext.Provider
      value={{
        isDark,
        setIsDark,
      }}
    >
      {children}
    </ConfigContext.Provider>
  )
}
