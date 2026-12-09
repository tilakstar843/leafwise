'use client'

import { Camera, ImageUp } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '@/lib/utils'

export function UploadDropzone({ onFile }: { onFile: (file: File) => void }) {
  const inputId = useId()
  const cameraId = useId()
  const [dragging, setDragging] = useState(false)

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const file = e.dataTransfer.files?.[0]
        if (file) onFile(file)
      }}
      className={cn(
        'relative flex aspect-[4/3] flex-col items-center justify-center gap-5 rounded-2xl border-2 border-dashed bg-card p-6 text-center transition-colors',
        dragging ? 'border-primary bg-secondary' : 'border-border',
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
        <ImageUp className="size-6" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-lg font-semibold text-balance">
          {dragging ? 'Drop the leaf photo to scan' : 'Drag a leaf photo here'}
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          Photograph one leaf in daylight, filling most of the frame. JPG, PNG or WEBP up to 10 MB.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <label
          htmlFor={inputId}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2"
        >
          Browse files
          <input
            id={inputId}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) onFile(file)
              e.target.value = ''
            }}
          />
        </label>
        <label
          htmlFor={cameraId}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 md:hidden"
        >
          <Camera className="size-4" aria-hidden="true" />
          Take photo
          <input
            id={cameraId}
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) onFile(file)
              e.target.value = ''
            }}
          />
        </label>
      </div>
    </div>
  )
}
