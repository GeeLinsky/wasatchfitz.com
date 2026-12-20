import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import HomePage from "./pages/home/HomePage"
import PageNotFound from "./pages/PageNotFoundPage"
import { useConfigContext } from "./context/ConfigContext"
import { Suspense, lazy, useEffect } from "react"
import { initGA } from "./utils/analytics"
import { logPageView } from "./utils/analytics"

// Loaded on demand so the home page does not ship code for pages most visitors never open
const ComponentShowcasePage = lazy(() => import("./pages/ComponentShowcasePage"))
const CalendarPage = lazy(() => import("./pages/CalendarPage"))

// The redesign was shared at /new-design while it was being reviewed, so that link (and any #section on it) still works
const OldPreviewLink = () => {
  const { hash, search } = useLocation()
  return <Navigate to={{ pathname: "/", search, hash }} replace />
}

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
          <Route path="/new-design" element={<OldPreviewLink />} />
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
