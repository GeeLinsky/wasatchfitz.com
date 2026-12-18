import ReactGA from "react-ga4"
import env from "./env"

export const initGA = () => {
  if (env.googleAnalyticsId) {
    ReactGA.initialize(env.googleAnalyticsId)
  }
}

export const logPageView = (path: string) => {
  if (env.googleAnalyticsId) {
    ReactGA.send({ hitType: "pageview", page: path })
  }
}

// Records a click (for example a booking or phone link) in Google Analytics. Does nothing until an analytics ID is set.
export const logEvent = (name: string, params: Record<string, string> = {}) => {
  if (env.googleAnalyticsId) {
    ReactGA.event(name, params)
  }
}
