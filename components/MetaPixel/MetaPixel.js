"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

export default function MetaPixel() {
  const pathname = usePathname()
  const isFirstView = useRef(true)

  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false
      return
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView")
    }
  }, [pathname])

  return null
}
