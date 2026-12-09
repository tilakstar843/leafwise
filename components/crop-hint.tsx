'use client'

import type { CropName } from '@/lib/diseases'
import { cn } from '@/lib/utils'

const OPTIONS: { label: string; value: CropName | null }[] = [
  { label: 'Auto-detect', value: null },
  { label: 'Tomato', value: 'Tomato' },
  { label: 'Potato', value: 'Potato' },
  { label: 'Rice', value: 'Rice' },
  { label: 'Corn', value: 'Corn' },
]

export function CropHint({
  value,
  onChange,
  disabled,
}: {
  value: CropName | null
  onChange: (value: CropName | null) => void
  disabled?: boolean
}) {
  return (
    <fieldset className="flex flex-col gap-2.5" disabled={disabled}>
      <legend className="mb-2.5 text-sm font-medium">
        Crop <span className="font-normal text-muted-foreground">(optional, improves accuracy for uploads)</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {OPTIONS.map((o) => {
          const active = value === o.value
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={cn(
                'h-9 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:bg-secondary',
              )}
            >
              {o.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
