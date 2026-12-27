'use client'

import { useSyncExternalStore } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'

const subscribe = () => () => {}

export function ThemeSwitcher() {
  // false on the server and during hydration, true afterwards
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )

  const { theme, setTheme } = useTheme()

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="flex size-8 items-center justify-center"
    >
      <span className="sr-only">Toggle mode</span>
      {theme === 'dark' ? (
        <SunIcon className="size-6" />
      ) : (
        <MoonIcon className="size-6" />
      )}
    </button>
  )
}
