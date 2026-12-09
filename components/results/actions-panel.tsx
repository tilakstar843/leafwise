'use client'

import { FlaskConical, Leaf, ListChecks, ShieldCheck, Sprout } from 'lucide-react'
import { useState } from 'react'
import type { AnalysisResult } from '@/lib/analyze'
import { cn } from '@/lib/utils'

type TreatmentMode = 'organic' | 'chemical'

export function ActionsPanel({ result }: { result: AnalysisResult }) {
  const { disease, severity } = result
  const [mode, setMode] = useState<TreatmentMode>('organic')
  const treatments = mode === 'organic' ? disease.organic : disease.chemical
  const urgent = severity === 'High' && disease.id !== 'healthy-leaf'

  return (
    <article className="overflow-hidden rounded-2xl border bg-card">
      <header className="flex items-center gap-2 border-b px-5 py-3 text-sm font-medium text-muted-foreground">
        <ListChecks className="size-4 text-primary" aria-hidden="true" />
        <h3>Recommended actions</h3>
      </header>

      <div className="flex flex-col divide-y">
        <section className="flex flex-col gap-4 p-5 md:p-6" aria-labelledby="immediate-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 id="immediate-heading" className="font-semibold">
              Immediate steps
            </h4>
            {urgent && (
              <span className="rounded-full bg-destructive px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                Act today
              </span>
            )}
          </div>
          <ol className="flex flex-col gap-3">
            {disease.immediate.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="leading-relaxed text-pretty">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4 p-5 md:p-6" aria-labelledby="treatment-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 id="treatment-heading" className="font-semibold">
              Treatment options
            </h4>
            <div className="inline-flex rounded-lg bg-muted p-1" role="group" aria-label="Treatment type">
              {(
                [
                  { value: 'organic', label: 'Organic', Icon: Leaf },
                  { value: 'chemical', label: 'Chemical', Icon: FlaskConical },
                ] as const
              ).map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={mode === value}
                  onClick={() => setMode(value)}
                  className={cn(
                    'inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    mode === value ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {treatments.map((t) => (
              <li key={t.name} className="flex flex-col gap-1 rounded-xl border bg-background p-4">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{t.detail}</span>
              </li>
            ))}
          </ul>
          {mode === 'chemical' && disease.id !== 'healthy-leaf' && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Always follow the product label, local regulations and pre-harvest intervals. Wear protective equipment
              when spraying.
            </p>
          )}
        </section>

        <section className="flex flex-col gap-4 p-5 md:p-6" aria-labelledby="prevention-heading">
          <h4 id="prevention-heading" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            Future prevention
          </h4>
          <ul className="grid gap-x-6 gap-y-3 md:grid-cols-2">
            {disease.prevention.map((tip) => (
              <li key={tip} className="flex gap-2.5">
                <Sprout className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-pretty">{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}
