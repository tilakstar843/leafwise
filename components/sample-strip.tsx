'use client'

import Image from 'next/image'
import type { Sample } from '@/lib/diseases'
import { cn } from '@/lib/utils'

export function SampleStrip({
  samples,
  activeId,
  onSelect,
  disabled,
}: {
  samples: Sample[]
  activeId: string | null
  onSelect: (sample: Sample) => void
  disabled?: boolean
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-sm font-medium">
        No photo handy? <span className="font-normal text-muted-foreground">Try a sample leaf.</span>
      </p>
      <ul className="grid grid-cols-3 gap-3">
        {samples.map((s) => {
          const active = activeId === s.id
          const [crop, disease] = s.label.split(' · ')
          return (
            <li key={s.id}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(s)}
                aria-pressed={active}
                aria-label={`Analyze sample: ${crop} leaf with ${disease}`}
                className={cn(
                  'group flex w-full flex-col overflow-hidden rounded-xl border bg-card text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60',
                  active ? 'border-primary ring-2 ring-primary' : 'hover:border-primary/50',
                )}
              >
                <span className="relative block aspect-square overflow-hidden bg-muted">
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 140px, 30vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-col gap-0.5 px-2.5 py-2">
                  <span className="text-xs font-semibold">{crop}</span>
                  <span className="truncate text-xs text-muted-foreground">{disease}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="text-xs text-muted-foreground">Sample photos via Wikimedia Commons.</p>
    </div>
  )
}
