import * as React from "react"

const MOBILE_BREAKPOINT = 768 // px — correspond à Tailwind "md" par défaut

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    if (typeof window === "undefined") return // sécurité SSR (Next.js)

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)

    // Fonction de mise à jour unique (utilise mql.matches pour cohérence)
    const update = () => setIsMobile(mql.matches)

    // Écouteur moderne (et fallback pour Safari ancien)
    mql.addEventListener?.("change", update)
    mql.addListener?.(update) // fallback vieux navigateurs iOS

    // Initialisation immédiate
    update()

    return () => {
      mql.removeEventListener?.("change", update)
      mql.removeListener?.(update)
    }
  }, [])

  return isMobile
}
