import { Leaf } from 'lucide-react'
import { Detector } from '@/components/detector'

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
          <a href="/" className="flex items-center gap-2.5 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Leaf className="size-4" aria-hidden="true" />
            </span>
            LeafScan
          </a>
          <p className="hidden font-mono text-xs text-muted-foreground sm:block">
            On-device analysis · No account needed
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 md:gap-10 md:px-8 md:py-12">
        <div className="flex max-w-2xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            Diagnose crop leaf disease from a single photo.
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Identify the likely disease, see how much of the leaf is affected, and get a clear treatment plan — in
            seconds, right in the field.
          </p>
        </div>

        <Detector />
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm leading-relaxed text-muted-foreground md:px-8">
          Results are an estimate to support decisions, not a laboratory diagnosis. Confirm with your local
          agricultural extension service before large-scale treatment.
        </div>
      </footer>
    </div>
  )
}
