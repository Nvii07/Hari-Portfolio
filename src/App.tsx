import { useCallback, useEffect, useState } from "react"
import EaselShowcaseTemplate from "@/components/ui/easel-showcase-template"
import WorksPage from "@/components/ui/works-page"
import { PROFILE } from "@/data/portfolio"

type Route = "home" | "works"

function readRoute(): Route {
  return window.location.hash.startsWith("#/works") ? "works" : "home"
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const goWorks = useCallback(() => {
    if (window.location.hash !== "#/works") {
      window.location.hash = "#/works"
    }
    setRoute("works")
    window.scrollTo({ top: 0 })
  }, [])

  const goHome = useCallback((sectionId?: string) => {
    if (window.location.hash !== "#/") {
      window.location.hash = "#/"
    }
    setRoute("home")
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
      }, 60)
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [])

  if (route === "works") {
    return (
      <WorksPage
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onNavigateHome={goHome}
      />
    )
  }

  return (
    <EaselShowcaseTemplate
      email={PROFILE.email}
      dark={dark}
      onToggleDark={() => setDark((d) => !d)}
      onNavigateWorks={goWorks}
    />
  )
}
