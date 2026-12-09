import { AlertTriangle, CheckCircle2, Microscope } from 'lucide-react'
import type { AnalysisResult } from '@/lib/analyze'

export function IdentificationPanel({ result }: { result: AnalysisResult }) {
  const { disease, confidence, differentials, lowQuality } = result
  const healthy = disease.id === 'healthy-leaf'

  return (
    <article className="overflow-hidden rounded-2xl border bg-card">
      <header className="flex items-center gap-2 border-b px-5 py-3 text-sm font-medium text-muted-foreground">
        <Microscope className="size-4 text-primary" aria-hidden="true" />
        <h3>Possible disease identification</h3>
      </header>

      <div className="flex flex-col gap-6 p-5 md:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                {disease.crop}
              </span>
              {disease.pathogenType !== 'None' && (
                <span className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {disease.pathogenType}
                </span>
              )}
            </div>
            <p className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              {healthy && <CheckCircle2 className="size-7 shrink-0 text-primary" aria-hidden="true" />}
              {disease.name}
            </p>
            <p className="font-mono text-sm italic text-muted-foreground">{disease.pathogen}</p>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Confidence</span>
            <span className="font-mono text-4xl font-semibold tabular-nums text-primary">
              {confidence.toFixed(1)}
              <span className="text-xl">%</span>
            </span>
            <div
              className="h-1.5 w-32 overflow-hidden rounded-full bg-muted"
              role="meter"
              aria-label="Model confidence"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={confidence}
            >
              <div className="h-full rounded-full bg-primary" style={{ width: `${confidence}%` }} />
            </div>
          </div>
        </div>

        <p className="leading-relaxed text-pretty">{disease.summary}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Detected symptoms">
          {disease.symptoms.map((s) => (
            <li key={s} className="rounded-md bg-muted px-2.5 py-1 text-sm">
              {s}
            </li>
          ))}
        </ul>

        {lowQuality && (
          <p className="flex items-start gap-2 rounded-lg border border-accent/60 bg-accent/15 px-3 py-2.5 text-sm leading-relaxed text-accent-foreground">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Very little leaf tissue was detected. For a reliable result, retake the photo closer to a single leaf in
            even daylight.
          </p>
        )}

        {differentials.length > 0 && (
          <div className="flex flex-col gap-3 border-t pt-5">
            <h4 className="text-sm font-medium">Other possibilities</h4>
            <ul className="flex flex-col gap-2.5">
              {differentials.map((d) => {
                const pct = Math.max(0.1, d.probability * 100)
                return (
                  <li key={d.disease.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1">
                    <span className="truncate text-sm">
                      {d.disease.crop} {d.disease.name}
                    </span>
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">{pct.toFixed(1)}%</span>
                    <div className="col-span-2 h-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                      <div className="h-full rounded-full bg-chart-4" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}
