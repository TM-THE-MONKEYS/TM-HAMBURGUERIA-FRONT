"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"

type AfterLogin = () => void | Promise<void>

export type LoginModalContextValue = {
  isOpen: boolean
  openLogin: (options?: { onLoggedIn?: AfterLogin }) => void
  closeLogin: () => void
  /** Consumido pelo `LoginModal` após login bem-sucedido. */
  afterLoginRef: MutableRefObject<AfterLogin | undefined>
}

const LoginModalContext = createContext<LoginModalContextValue | null>(null)

export function LoginModalProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useDeliveryAuth()
  const [isOpen, setIsOpen] = useState(false)
  const afterLoginRef = useRef<AfterLogin | undefined>(undefined)

  const closeLogin = useCallback(() => {
    setIsOpen(false)
    afterLoginRef.current = undefined
  }, [])

  const openLogin = useCallback(
    (options?: { onLoggedIn?: AfterLogin }) => {
      const next = options?.onLoggedIn
      if (isAuthenticated) {
        void Promise.resolve(next?.())
        return
      }
      afterLoginRef.current = next
      setIsOpen(true)
    },
    [isAuthenticated],
  )

  const value = useMemo<LoginModalContextValue>(
    () => ({
      isOpen,
      openLogin,
      closeLogin,
      afterLoginRef,
    }),
    [isOpen, openLogin, closeLogin],
  )

  return <LoginModalContext.Provider value={value}>{children}</LoginModalContext.Provider>
}

export function useLoginModal(): LoginModalContextValue {
  const ctx = useContext(LoginModalContext)
  if (!ctx) throw new Error("useLoginModal deve estar dentro de LoginModalProvider")
  return ctx
}
