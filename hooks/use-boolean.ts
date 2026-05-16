"use client"

import { useCallback, useState } from "react"

export function useBoolean(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue((v) => !v), [])
  const setTrue = useCallback(() => setValue(true), [])
  const setFalse = useCallback(() => setValue(false), [])
  return { value, setValue, toggle, setTrue, setFalse }
}
