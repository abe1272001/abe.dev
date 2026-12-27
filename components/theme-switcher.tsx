'use client'

import { useTheme } from 'next-themes'

export function ThemeSwitcher() {
  // `theme` may be 'system', so compare against what is actually shown
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle mode"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="-mr-2.5 grid size-11 place-items-center transition-transform active:scale-94"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5.5">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  )
}
