import { useConfigContext } from "@/context/ConfigContext"
import { IMAGE_URLS } from "@/utils/constants"

interface SnowmanLogoProps {
  className?: string
  alt?: string
  /**
   * What the logo sits on. "auto" (default) follows the site's light/dark theme.
   * Use "dark" or "light" when the background stays the same in both themes.
   */
  surface?: "auto" | "dark" | "light"
}

const SnowmanLogo = ({ className = "h-8 w-8", alt = "Snowman logo", surface = "auto" }: SnowmanLogoProps) => {
  const { isDark } = useConfigContext()

  const onDark = surface === "auto" ? isDark : surface === "dark"
  // Dark-surface version for dark backgrounds, light-surface version otherwise
  const snowmanSrc = onDark ? IMAGE_URLS.SNOWCLOUD_ORANGE_DARK : IMAGE_URLS.SNOWCLOUD_ORANGE_LIGHT

  return <img src={snowmanSrc} alt={alt} className={className} />
}

export default SnowmanLogo
