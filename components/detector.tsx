'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ANALYSIS_STEPS,
  type AnalysisResult,
  analyzeSample,
  analyzeUpload,
  extractFeatures,
  loadImage,
} from '@/lib/analyze'
import { type CropName, type Sample, SAMPLES } from '@/lib/diseases'
import { CropHint } from './crop-hint'
import { ActionsPanel } from './results/actions-panel'
import { EmptyResults } from './results/empty-results'
import { IdentificationPanel } from './results/identification-panel'
import { SeverityPanel } from './results/severity-panel'
import { SampleStrip } from './sample-strip'
import { SpecimenViewer } from './specimen-viewer'
import { UploadDropzone } from './upload-dropzone'

const STEP_MS = 520
const MAX_FILE_BYTES = 10 * 1024 * 1024

type Specimen = { src: string; name: string; sample: Sample | null }

export function Detector() {
  const [specimen, setSpecimen] = useState<Specimen | null>(null)
  const [cropHint, setCropHint] = useState<CropName | null>(null)
  const [step, setStep] = useState(-1)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const runId = useRef(0)
  const objectUrl = useRef<string | null>(null)
  const resultsRef = useRef<HTMLElement>(null)

  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
  }, [])

  const analyze = useCallback(async (next: Specimen, hint: CropName | null) => {
    const id = ++runId.current
    setSpecimen(next)
    setResult(null)
    setError(null)
    setStep(0)

    try {
      const img = await loadImage(next.src)
      const { features, maskUrl } = extractFeatures(img)
      const outcome = next.sample
        ? analyzeSample(next.sample, features, maskUrl)
        : analyzeUpload(features, maskUrl, hint)

      for (let i = 1; i <= ANALYSIS_STEPS.length; i++) {
        await new Promise((r) => setTimeout(r, STEP_MS))
        if (id !== runId.current) return
        setStep(i)
      }
      setResult(outcome)
      setStep(-1)
      if (window.matchMedia('(max-width: 1023px)').matches) {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } catch (e) {
      if (id !== runId.current) return
      setStep(-1)
      setError(e instanceof Error ? e.message : 'Analysis failed. Try another image.')
    }
  }, [])

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) {
        setError('Please choose an image file (JPG, PNG, WEBP or HEIC).')
        return
      }
      if (file.size > MAX_FILE_BYTES) {
        setError('That image is larger than 10 MB. Please use a smaller photo.')
        return
      }
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
      const src = URL.createObjectURL(file)
      objectUrl.current = src
      analyze({ src, name: file.name, sample: null }, cropHint)
    },
    [analyze, cropHint],
  )

  const handleSample = useCallback(
    (sample: Sample) => analyze({ src: sample.src, name: sample.label, sample }, null),
    [analyze],
  )

  const handleCropHint = (hint: CropName | null) => {
    setCropHint(hint)
    if (specimen && !specimen.sample && step === -1) analyze(specimen, hint)
  }

  const reset = () => {
    runId.current++
    setSpecimen(null)
    setResult(null)
    setStep(-1)
    setError(null)
  }

  const analyzing = step >= 0

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <section aria-labelledby="specimen-heading" className="flex flex-col gap-5 lg:col-span-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="specimen-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Specimen
          </h2>
          {specimen && !analyzing && (
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:underline"
            >
              New scan
            </button>
          )}
        </div>

        {specimen ? (
          <SpecimenViewer
            src={specimen.src}
            name={specimen.name}
            analyzing={analyzing}
            step={step}
            maskUrl={result?.maskUrl ?? null}
            onReplace={handleFile}
          />
        ) : (
          <UploadDropzone onFile={handleFile} />
        )}

        {error && (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </p>
        )}

        <CropHint value={cropHint} onChange={handleCropHint} disabled={analyzing} />

        <SampleStrip
          samples={SAMPLES}
          activeId={specimen?.sample?.id ?? null}
          onSelect={handleSample}
          disabled={analyzing}
        />
      </section>

      <section
        ref={resultsRef}
        aria-labelledby="results-heading"
        aria-live="polite"
        aria-busy={analyzing}
        className="flex scroll-mt-6 flex-col gap-5 lg:col-span-7"
      >
        <h2 id="results-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Diagnosis
        </h2>
        {result ? (
          <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <IdentificationPanel result={result} />
            <SeverityPanel result={result} />
            <ActionsPanel key={result.disease.id + result.affectedArea} result={result} />
          </div>
        ) : (
          <EmptyResults analyzing={analyzing} step={step} />
        )}
      </section>
    </div>
  )
}
