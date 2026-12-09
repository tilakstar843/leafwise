import { Gauge } from 'lucide-react'
import type { AnalysisResult } from '@/lib/analyze'
import { cn } from '@/lib/utils'
import { SEVERITY_STYLES } from './severity-styles'

const SCALE_MAX = 50

const ZONES = [
  { label: 'Low', from: 0, to: 10, className: 'bg-severity-low/25' },
  { label: 'Moderate', from: 10, to: 25, className: 'bg-severity-moderate/35' },
  { label: 'High', from: 25, to: SCALE_MAX, className: 'bg-severity-high/25' },
] as const

export function SeverityPanel({ result }: { result: AnalysisResult }) {
  const { severity, affectedArea, lesionCount, disease } = result
  const style = SEVERITY_STYLES[severity]
  const healthy = disease.id === 'healthy-leaf'
  const position = Math.min(affectedArea, SCALE_MAX) / SCALE_MAX

  return (
    <article className="overflow-hidden rounded-2xl border bg-card">
      <header className="flex items-center gap-2 border-b px-5 py-3 text-sm font-medium text-muted-foreground">
        <Gauge className="size-4 text-primary" aria-hidden="true" />
        <h3>Severity estimation</h3>
      </header>

      <div className="flex flex-col gap-6 p-5 md:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Severity level</span>
            <span
              className={cn(
                'inline-flex w-fit items-center gap-2 rounded-lg border px-3 py-1 text-2xl font-semibold',
                style.soft,
                style.border,
                style.text,
              )}
            >
              <span className={cn('size-2.5 rounded-full', style.bg)} aria-hidden="true" />
              {healthy ? 'None' : severity}
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
            {healthy ? 'No meaningful lesion area detected on this leaf.' : style.blurb}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div
            className="relative h-4"
            role="meter"
            aria-label="Affected leaf area"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={affectedArea}
            aria-valuetext={`${affectedArea}% of leaf area affected, ${severity} severity`}
          >
            <div className="absolute inset-0 flex overflow-hidden rounded-full">
              {ZONES.map((z) => (
                <div
                  key={z.label}
                  className={z.className}
                  style={{ width: `${((z.to - z.from) / SCALE_MAX) * 100}%` }}
                />
              ))}
            </div>
            <div
              className={cn('absolute inset-y-0 left-0 rounded-full transition-[width] duration-1000 ease-out', style.bg)}
              style={{ width: `max(${position * 100}%, 0.5rem)` }}
            />
            <div
              className="absolute -top-1 -bottom-1 w-1 -translate-x-1/2 rounded-full bg-foreground"
              style={{ left: `${Math.max(position * 100, 1)}%` }}
              aria-hidden="true"
            />
          </div>
          <div className="relative h-4 font-mono text-xs text-muted-foreground" aria-hidden="true">
            {[0, 10, 25].map((t) => (
              <span key={t} className="absolute" style={{ left: `${(t / SCALE_MAX) * 100}%` }}>
                {t}%
              </span>
            ))}
            <span className="absolute right-0">{SCALE_MAX}%+</span>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x rounded-xl border bg-muted/50">
          <div className="flex flex-col gap-1 p-3 md:p-4">
            <dt className="text-xs text-muted-foreground">Affected area</dt>
            <dd className="font-mono text-xl font-semibold tabular-nums md:text-2xl">{affectedArea.toFixed(1)}%</dd>
          </div>
          <div className="flex flex-col gap-1 p-3 md:p-4">
            <dt className="text-xs text-muted-foreground">Healthy tissue</dt>
            <dd className="font-mono text-xl font-semibold tabular-nums md:text-2xl">
              {(100 - affectedArea).toFixed(1)}%
            </dd>
          </div>
          <div className="flex flex-col gap-1 p-3 md:p-4">
            <dt className="text-xs text-muted-foreground">Est. lesions</dt>
            <dd className="font-mono text-xl font-semibold tabular-nums md:text-2xl">{lesionCount}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
