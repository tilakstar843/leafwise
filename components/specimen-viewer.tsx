'use client'

import { Layers, RefreshCw } from 'lucide-react'
import { useId, useState } from 'react'
import { ANALYSIS_STEPS } from '@/lib/analyze'
import { cn } from '@/lib/utils'

export function SpecimenViewer({
  src,
  name,
  analyzing,
  step,
  maskUrl,
  onReplace,
}: {
  src: string
  name: string
  analyzing: boolean
  step: number
  maskUrl: string | null
  onReplace: (file: File) => void
}) {
  const [showMask, setShowMask] = useState(true)
  const replaceId = useId()

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-2xl border bg-foreground">
        {/* eslint-disable-next-line @next/next/no-img-element -- blob: URLs from user uploads can't use next/image */}
        <img src={src} alt={`Leaf specimen: ${name}`} className="block max-h-[28rem] w-full object-contain" />

        {maskUrl && !analyzing && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={maskUrl}
            alt=""
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 block size-full object-contain transition-opacity duration-500',
              showMask ? 'opacity-80' : 'opacity-0',
            )}
            style={{ imageRendering: 'pixelated' }}
          />
        )}

        {analyzing && (
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-primary/15" />
            <div className="animate-scan absolute inset-x-0 h-full">
              <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-accent/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
            </div>
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(to right, var(--primary-foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--primary-foreground) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
          </div>
        )}

        {analyzing && (
          <div className="absolute inset-x-3 bottom-3 rounded-lg bg-card/95 px-3 py-2 font-mono text-xs text-card-foreground shadow-sm backdrop-blur">
            <span className="text-muted-foreground">
              {String(Math.min(step + 1, ANALYSIS_STEPS.length)).padStart(2, '0')}/
              {String(ANALYSIS_STEPS.length).padStart(2, '0')}
            </span>{' '}
            {ANALYSIS_STEPS[Math.min(step, ANALYSIS_STEPS.length - 1)]}…
          </div>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{name}</span>
        <div className="flex items-center gap-2">
          {maskUrl && !analyzing && (
            <button
              type="button"
              aria-pressed={showMask}
              onClick={() => setShowMask((v) => !v)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                showMask ? 'border-accent bg-accent text-accent-foreground' : 'bg-card hover:bg-secondary',
              )}
            >
              <Layers className="size-3.5" aria-hidden="true" />
              Lesion map
            </button>
          )}
          {!analyzing && (
            <label
              htmlFor={replaceId}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border bg-card px-2.5 text-xs font-medium transition-colors hover:bg-secondary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              Replace
              <input
                id={replaceId}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) onReplace(file)
                  e.target.value = ''
                }}
              />
            </label>
          )}
        </div>
      </figcaption>
    </figure>
  )
}
