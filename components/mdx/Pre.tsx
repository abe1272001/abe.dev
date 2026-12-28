'use client'

import { useEffect, useRef, useState } from 'react'
import { copyToClipboard } from '@/utils/copyToClipboard'
import { Check, Copy } from 'lucide-react'

import { cn } from '@/lib/utils'

type Props = React.ComponentPropsWithoutRef<'pre'>

export const CustomPre = (props: Props) => {
  const preRef = useRef<HTMLPreElement>(null)

  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)

    return () => clearTimeout(timer)
  }, [copied])

  const onClick = async () => {
    // Not innerText, which can add line breaks depending on how lines are laid out
    const code = preRef.current?.textContent
    if (!code) return
    await copyToClipboard(code)
    setCopied(true)
  }

  const Icon = copied ? Check : Copy

  return (
    <div className="group relative my-7">
      <pre {...props} ref={preRef} />
      {/* Shown on hover or focus, and always on touch screens */}
      <button
        type="button"
        aria-label={copied ? 'Copied' : 'Copy to Clipboard'}
        onClick={onClick}
        className={cn(
          'absolute top-2 right-2 rounded-md bg-code p-2 text-gray-400 opacity-0 transition group-hover:opacity-100 hover:text-white focus-visible:opacity-100 pointer-coarse:opacity-100',
          copied && 'text-green-400 opacity-100 hover:text-green-400'
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
