import { Routes, Route, useLocation } from "react-router-dom"
import HomePage from "./pages/HomePage"
import PageNotFound from "./pages/PageNotFoundPage"
import { useConfigContext } from "./context/ConfigContext"
import { useEffect } from "react"
import { initGA } from "./utils/analytics"
import { logPageView } from "./utils/analytics"
import ComponentShowcasePage from "./pages/ComponentShowcasePage"
import CalendarPage from "./pages/CalendarPage"
import DesignsPage from "./pages/designs/DesignsPage"
import SummitDesign from "./pages/designs/SummitDesign"
import EditorialDesign from "./pages/designs/EditorialDesign"
import BentoDesign from "./pages/designs/BentoDesign"
import { ToastContainer } from "react-toastify"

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

    if (isDark) {
      root.classList.add("dark")
      localStorage.setItem("color", "dark")
    } else {
      root.classList.remove("dark")
      localStorage.setItem("color", "light")
    }
  }, [isDark])

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/component-showcase" element={<ComponentShowcasePage />} />
        <Route path="/designs" element={<DesignsPage />} />
        <Route path="/designs/summit" element={<SummitDesign />} />
        <Route path="/designs/editorial" element={<EditorialDesign />} />
        <Route path="/designs/bento" element={<BentoDesign />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/book-appointment" element={<CalendarPage />} />
        <Route path="/schedule" element={<CalendarPage />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>

      <ToastContainer theme="colored" />
    </>
  )
}

export default App
