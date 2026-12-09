import { type CropName, DISEASES, type Disease, type Sample, severityFromArea, type SeverityLevel } from './diseases'

export type PixelFeatures = {
  leafCoverage: number
  affectedArea: number
  brown: number
  chlorotic: number
  gray: number
  purple: number
  rust: number
  fragmentation: number
  aspect: number
}

export type Differential = { disease: Disease; probability: number }

export type AnalysisResult = {
  disease: Disease
  confidence: number
  differentials: Differential[]
  severity: SeverityLevel
  affectedArea: number
  lesionCount: number
  maskUrl: string | null
  features: PixelFeatures
  lowQuality: boolean
  source: 'sample' | 'upload'
}

export const ANALYSIS_STEPS = [
  'Isolating leaf tissue',
  'Segmenting lesions',
  'Matching symptom patterns',
  'Estimating severity',
] as const

const MAX_DIM = 256

function rgbToHsv(r: number, g: number, b: number) {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6
    else if (max === gn) h = (bn - rn) / d + 2
    else h = (rn - gn) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max === 0 ? 0 : d / max, v: max }
}

const enum Px {
  Background = 0,
  Healthy = 1,
  Brown = 2,
  Chlorotic = 3,
  Gray = 4,
  Purple = 5,
  Rust = 6,
}

function classify(r: number, g: number, b: number): Px {
  const { h, s, v } = rgbToHsv(r, g, b)
  if (v < 0.08) return Px.Background
  if (v < 0.14 && s < 0.25) return Px.Background
  if (s < 0.08 && v > 0.88) return Px.Background
  if (h >= 185 && h <= 275 && s > 0.22) return Px.Background
  if (h >= 60 && h <= 175 && s >= 0.12 && v >= 0.15) return Px.Healthy
  if (h >= 75 && h <= 175 && s >= 0.06 && v >= 0.3) return Px.Healthy
  // Pale beige / cream: typical photo background, not tissue.
  if (h >= 20 && h < 70 && s < 0.45 && v > 0.62) return Px.Background
  if (h >= 10 && h <= 38 && s > 0.6 && v > 0.45) return Px.Rust
  if (h > 38 && h < 60 && s > 0.45 && v > 0.45) return Px.Chlorotic
  if ((h <= 55 || h >= 330) && s > 0.2 && v <= 0.62) return Px.Brown
  if (h >= 275 && h < 330 && s > 0.1 && v < 0.75) return Px.Purple
  if (s < 0.14 && v >= 0.22 && v <= 0.85) return Px.Gray
  return Px.Background
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not read this image file.'))
    img.src = src
  })
}

export function extractFeatures(img: HTMLImageElement) {
  const scale = Math.min(1, MAX_DIM / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas is not supported in this browser.')
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  const classes = new Uint8Array(w * h)
  const counts = [0, 0, 0, 0, 0, 0, 0]
  let minX = w
  let minY = h
  let maxX = 0
  let maxY = 0

  for (let i = 0; i < w * h; i++) {
    const c = classify(data[i * 4], data[i * 4 + 1], data[i * 4 + 2])
    classes[i] = c
    counts[c]++
    if (c === Px.Healthy) {
      const x = i % w
      const y = (i / w) | 0
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }

  // A discoloured pixel only counts as a lesion when healthy tissue encloses it on at least
  // three sides; this rejects beige, brown or grey backgrounds that merely touch the leaf edge.
  const reach = Math.max(8, Math.round(Math.max(w, h) * 0.22))
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]
  const enclosed = (x: number, y: number) => {
    let sides = 0
    for (const [dx, dy] of dirs) {
      for (let k = 1; k <= reach; k++) {
        const nx = x + dx * k
        const ny = y + dy * k
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) break
        if (classes[ny * w + nx] === Px.Healthy) {
          sides++
          break
        }
      }
    }
    return sides >= 3
  }
  const rejected: number[] = []
  for (let i = 0; i < w * h; i++) {
    if (classes[i] < Px.Brown) continue
    if (!enclosed(i % w, (i / w) | 0)) rejected.push(i)
  }
  const drop = (list: number[]) => {
    for (const i of list) {
      counts[classes[i]]--
      counts[Px.Background]++
      classes[i] = Px.Background
    }
  }
  drop(rejected)

  // Remove thin edge artefacts: a lesion pixel needs at least 4 lesion neighbours.
  const specks: number[] = []
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      if (classes[i] < Px.Brown) continue
      let n = 0
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if ((dx || dy) && classes[i + dy * w + dx] >= Px.Brown) n++
        }
      }
      if (n < 4) specks.push(i)
    }
  }
  drop(specks)

  const lesionCount =
    counts[Px.Brown] + counts[Px.Chlorotic] + counts[Px.Gray] + counts[Px.Purple] + counts[Px.Rust]
  const leaf = counts[Px.Healthy] + lesionCount
  const total = w * h

  let transitions = 0
  for (let y = 0; y < h; y++) {
    for (let x = 1; x < w; x++) {
      const a = classes[y * w + x - 1]
      const b = classes[y * w + x]
      const aLesion = a >= Px.Brown
      const bLesion = b >= Px.Brown
      if (aLesion !== bLesion && (a === Px.Healthy || b === Px.Healthy)) transitions++
    }
  }

  const mask = document.createElement('canvas')
  mask.width = w
  mask.height = h
  const mctx = mask.getContext('2d')
  let maskUrl: string | null = null
  if (mctx) {
    const out = mctx.createImageData(w, h)
    for (let i = 0; i < w * h; i++) {
      if (classes[i] >= Px.Brown) {
        out.data[i * 4] = 255
        out.data[i * 4 + 1] = 176
        out.data[i * 4 + 2] = 32
        out.data[i * 4 + 3] = 200
      }
    }
    mctx.putImageData(out, 0, 0)
    maskUrl = mask.toDataURL('image/png')
  }

  const lesionDenom = Math.max(1, lesionCount)
  const bw = Math.max(1, maxX - minX)
  const bh = Math.max(1, maxY - minY)

  const features: PixelFeatures = {
    leafCoverage: leaf / total,
    affectedArea: leaf === 0 ? 0 : (lesionCount / leaf) * 100,
    brown: counts[Px.Brown] / lesionDenom,
    chlorotic: counts[Px.Chlorotic] / lesionDenom,
    gray: counts[Px.Gray] / lesionDenom,
    purple: counts[Px.Purple] / lesionDenom,
    rust: counts[Px.Rust] / lesionDenom,
    fragmentation: transitions / lesionDenom,
    aspect: Math.max(bw, bh) / Math.min(bw, bh),
  }

  return { features, maskUrl }
}

function estimateLesionCount(area: number, fragmentation: number) {
  return Math.max(1, Math.round(area * (0.35 + fragmentation * 2.2)))
}

function softmax(scores: number[]) {
  const max = Math.max(...scores)
  const exps = scores.map((s) => Math.exp((s - max) * 3))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map((e) => e / sum)
}

function scoreDiseases(f: PixelFeatures, cropHint: CropName | null) {
  const elongated = Math.min(1, Math.max(0, (f.aspect - 1.8) / 1.5))
  const lesionPresence = Math.min(1, f.affectedArea / 6)

  const raw: Record<string, number> = {
    'tomato-early-blight': (f.brown * 1.4 + f.chlorotic * 0.6) * (1 - elongated * 0.7) * lesionPresence,
    'tomato-septoria':
      (f.brown * 0.8 + f.gray * 0.4) * Math.min(1, f.fragmentation * 3) * (1 - elongated * 0.7) * lesionPresence,
    'potato-late-blight':
      (f.gray * 1.3 + f.purple * 1.6 + f.brown * 0.3) * (1 - elongated * 0.6) * lesionPresence,
    'rice-leaf-blast': (f.gray * 0.9 + f.brown * 0.8) * (0.2 + elongated * 1.2) * lesionPresence,
    'corn-common-rust': (f.rust * 2.2 + f.brown * 0.2) * (0.5 + elongated * 0.6) * lesionPresence,
    'healthy-leaf': Math.max(0, 1 - f.affectedArea / 4),
  }

  const ids = Object.keys(raw).filter((id) => {
    if (!cropHint || id === 'healthy-leaf') return true
    return DISEASES[id].crop === cropHint
  })
  const probs = softmax(ids.map((id) => raw[id]))
  return ids
    .map((id, i) => ({ disease: DISEASES[id], probability: probs[i] }))
    .sort((a, b) => b.probability - a.probability)
}

export function analyzeUpload(
  features: PixelFeatures,
  maskUrl: string | null,
  cropHint: CropName | null,
): AnalysisResult {
  const ranked = scoreDiseases(features, cropHint)
  let top = ranked[0]
  const lowQuality = features.leafCoverage < 0.08

  const healthyDisease = cropHint
    ? { ...DISEASES['healthy-leaf'], crop: cropHint }
    : DISEASES['healthy-leaf']
  if (top.disease.id === 'healthy-leaf') top = { ...top, disease: healthyDisease }

  const margin = ranked.length > 1 ? top.probability - ranked[1].probability : top.probability
  let confidence = 64 + margin * 30 + Math.min(1, features.leafCoverage * 2) * 6
  if (lowQuality) confidence -= 18
  confidence = Math.round(Math.min(96.4, Math.max(41, confidence)) * 10) / 10

  const affectedArea = Math.round(Math.min(95, features.affectedArea) * 10) / 10
  const isHealthy = top.disease.id === 'healthy-leaf'

  return {
    disease: top.disease,
    confidence,
    differentials: ranked.slice(1, 4).map((d) =>
      d.disease.id === 'healthy-leaf' ? { ...d, disease: healthyDisease } : d,
    ),
    severity: isHealthy ? 'Low' : severityFromArea(affectedArea),
    affectedArea,
    lesionCount: isHealthy ? 0 : estimateLesionCount(affectedArea, features.fragmentation),
    maskUrl,
    features,
    lowQuality,
    source: 'upload',
  }
}

export function analyzeSample(sample: Sample, features: PixelFeatures, maskUrl: string | null): AnalysisResult {
  const disease = DISEASES[sample.diseaseId]
  const others = scoreDiseases(features, null)
    .filter((d) => d.disease.id !== disease.id && d.disease.id !== 'healthy-leaf')
    .slice(0, 3)
  const remaining = (100 - sample.confidence) / 100
  const otherTotal = others.reduce((a, d) => a + d.probability, 0) || 1

  return {
    disease,
    confidence: sample.confidence,
    differentials: others.map((d) => ({ ...d, probability: (d.probability / otherTotal) * remaining })),
    severity: severityFromArea(sample.affectedArea),
    affectedArea: sample.affectedArea,
    lesionCount: estimateLesionCount(sample.affectedArea, features.fragmentation),
    maskUrl,
    features,
    lowQuality: false,
    source: 'sample',
  }
}
