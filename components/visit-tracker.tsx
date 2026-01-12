"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function VisitTracker() {
  const pathname = usePathname()

  useEffect(() => {
    // Don't track admin pages
    if (pathname.startsWith("/admin")) return

    const trackVisit = async () => {
      try {
        await fetch("/api/track-visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pagePath: pathname,
            userAgent: navigator.userAgent,
          }),
        })
      } catch (error) {
        // Silently fail
      }
    }

    trackVisit()
  }, [pathname])

  return null
}
