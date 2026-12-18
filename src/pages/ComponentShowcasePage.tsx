import { ToastContainer } from "react-toastify"
import ComponentShowcase from "../components/component-showcase/ComponentShowcase"

const ComponentShowcasePage = () => {
  return (
    <div className="p-6">
      <ComponentShowcase />
      {/* Only the showcase uses toasts, so the container lives here and stays out of the main bundle */}
      <ToastContainer theme="colored" />
    </div>
  )
}

export default ComponentShowcasePage
