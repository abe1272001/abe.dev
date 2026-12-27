'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

import { SilkScene } from './silk-scene'

const STEPS = ['Reasoning', 'Retrieval', 'Function Call', 'Evals']

/** The line that opens into silk, and the four agent steps it runs through. */
export default function Silk() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<SilkScene>(null)
  const [stage, setStage] = useState(0)
  const [pinned, setPinned] = useState(-1)

  useEffect(() => {
    if (!canvas.current) return
    const silk = new SilkScene(canvas.current, setStage)
    scene.current = silk
    return () => silk.destroy()
  }, [])

  const point = (step: number) => scene.current?.point(step)
  const letGo = () => point(pinned)

  return (
    <>
      <canvas
        ref={canvas}
        role="img"
        aria-label="一條細線展開成一塊翻動的絲，再收回成一條"
        className="silk -mt-2 block h-[clamp(300px,44vw,640px)] w-full lg:-mt-7"
      />
      {/* Each name is centred under its own fold, at 1/8, 3/8, 5/8 and 7/8 */}
      <ul className="relative -mt-6 grid grid-cols-4 md:-mt-12">
        {STEPS.map((name, step) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={pinned === step}
              onPointerEnter={() => point(step)}
              onPointerLeave={letGo}
              onFocus={() => point(step)}
              onBlur={letGo}
              onClick={() => {
                const next = pinned === step ? -1 : step
                setPinned(next)
                point(next)
              }}
              className={cn(
                'w-full px-1 py-3 text-center text-[clamp(0.875rem,2.3vw,2rem)] leading-tight font-extrabold tracking-[-0.03em] transition-[color,scale] duration-200 active:scale-98',
                stage === step ? 'text-ink' : 'text-soft'
              )}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
