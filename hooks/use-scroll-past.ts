"use client"

import { useEffect, useState } from "react"

/** True when `window.scrollY` is strictly greater than `yPx`. */
export function useScrollPast(yPx: number) {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > yPx)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [yPx])

  return past
}
