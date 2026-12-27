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

  // `theme` may be 'system', so compare against what is actually shown
  const { resolvedTheme, setTheme } = useTheme()

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="flex size-8 items-center justify-center"
    >
      <span className="sr-only">Toggle mode</span>
      {resolvedTheme === 'dark' ? (
        <SunIcon className="size-6" />
      ) : (
        <MoonIcon className="size-6" />
      )}
    </button>
  )
}
