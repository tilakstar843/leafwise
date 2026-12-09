import { Check, Loader2 } from 'lucide-react'
import { ANALYSIS_STEPS } from '@/lib/analyze'
import { cn } from '@/lib/utils'

const OUTPUTS = [
  { title: 'Disease identification', body: 'Crop, likely disease, pathogen and confidence score.' },
  { title: 'Severity estimation', body: 'Low, Moderate or High rating with affected leaf area.' },
  { title: 'Recommended actions', body: 'Immediate steps, organic and chemical options, prevention.' },
]

export function EmptyResults({ analyzing, step }: { analyzing: boolean; step: number }) {
  if (analyzing) {
    return (
      <div className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
        <p className="font-semibold">Analyzing leaf…</p>
        <ol className="flex flex-col gap-3">
          {ANALYSIS_STEPS.map((label, i) => {
            const done = i < step
            const active = i === step
            return (
              <li key={label} className="flex items-center gap-3">
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded-full border',
                    done && 'border-primary bg-primary text-primary-foreground',
                    active && 'border-primary text-primary',
                  )}
                  aria-hidden="true"
                >
                  {done ? (
                    <Check className="size-3.5" />
                  ) : active ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : null}
                </span>
                <span className={cn('text-sm', !done && !active && 'text-muted-foreground')}>{label}</span>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-col gap-3" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-dashed bg-card/60 p-6 md:p-8">
      <div className="flex flex-col gap-2">
        <p className="text-xl font-semibold text-balance">Your diagnosis will appear here</p>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          Upload a leaf photo or pick a sample. Analysis runs entirely in your browser — your images never leave this
          device.
        </p>
      </div>
      <ul className="flex flex-col divide-y rounded-xl border bg-card">
        {OUTPUTS.map((o) => (
          <li key={o.title} className="flex flex-col gap-0.5 px-4 py-3.5">
            <span className="text-sm font-medium">{o.title}</span>
            <span className="text-sm text-muted-foreground">{o.body}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
