import { Routes, Route, useLocation } from "react-router-dom"
import HomePage from "./pages/HomePage"
import PageNotFound from "./pages/PageNotFoundPage"
import { useConfigContext } from "./context/ConfigContext"
import { Suspense, lazy, useEffect } from "react"
import { initGA } from "./utils/analytics"
import { logPageView } from "./utils/analytics"

// Loaded on demand so the home page does not ship code for pages most visitors never open
const ComponentShowcasePage = lazy(() => import("./pages/ComponentShowcasePage"))
const CalendarPage = lazy(() => import("./pages/CalendarPage"))
const NewDesignPage = lazy(() => import("./pages/new-design/NewDesignPage"))

const App = () => {
  const { isDark } = useConfigContext()
  const location = useLocation()

  useEffect(() => {
    initGA()
  }, [])

  useEffect(() => {
    logPageView(location.pathname + location.search)
  }, [location])

  useEffect(() => {
    const root = window.document.documentElement

    root.classList.toggle("dark", isDark)
  }, [isDark])

  return (
    <>
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/component-showcase" element={<ComponentShowcasePage />} />
          <Route path="/new-design" element={<NewDesignPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/book-appointment" element={<CalendarPage />} />
          <Route path="/schedule" element={<CalendarPage />} />

          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
