export type CropName = 'Tomato' | 'Potato' | 'Rice' | 'Corn'

export type SeverityLevel = 'Low' | 'Moderate' | 'High'

export type Treatment = {
  name: string
  detail: string
}

export type Disease = {
  id: string
  crop: CropName
  name: string
  pathogen: string
  pathogenType: 'Fungal' | 'Oomycete' | 'None'
  summary: string
  symptoms: string[]
  immediate: string[]
  organic: Treatment[]
  chemical: Treatment[]
  prevention: string[]
}

export const DISEASES: Record<string, Disease> = {
  'tomato-early-blight': {
    id: 'tomato-early-blight',
    crop: 'Tomato',
    name: 'Early Blight',
    pathogen: 'Alternaria solani',
    pathogenType: 'Fungal',
    summary:
      'Dark brown lesions with concentric "target-board" rings, usually starting on older, lower leaves and surrounded by a yellow halo.',
    symptoms: ['Concentric ring lesions', 'Yellow chlorotic halo', 'Lower-canopy onset'],
    immediate: [
      'Remove and bag infected lower leaves; do not compost them.',
      'Stop overhead irrigation and water at the base in the morning.',
      'Prune lower branches to keep foliage at least 30 cm above the soil.',
      'Disinfect pruning tools with 70% alcohol between plants.',
    ],
    organic: [
      { name: 'Copper soap / copper hydroxide', detail: 'Spray every 7–10 days, covering both leaf surfaces.' },
      { name: 'Bacillus subtilis (QST 713)', detail: 'Biofungicide; apply preventively at first symptom.' },
      { name: 'Straw or plastic mulch', detail: 'Blocks soil-borne spores from splashing onto leaves.' },
    ],
    chemical: [
      { name: 'Chlorothalonil', detail: 'Protectant; 7–14 day interval. Observe pre-harvest interval on label.' },
      { name: 'Mancozeb', detail: 'Broad-spectrum protectant; rotate to limit resistance.' },
      { name: 'Azoxystrobin (FRAC 11)', detail: 'Systemic; max 2 consecutive sprays before rotating groups.' },
    ],
    prevention: [
      'Rotate away from tomato, potato and eggplant for 2–3 seasons.',
      'Choose tolerant varieties such as ‘Mountain Merit’ or ‘Defiant PHR’.',
      'Space plants for airflow and stake or cage them.',
      'Destroy crop debris at the end of the season.',
    ],
  },
  'rice-leaf-blast': {
    id: 'rice-leaf-blast',
    crop: 'Rice',
    name: 'Leaf Blast',
    pathogen: 'Magnaporthe oryzae',
    pathogenType: 'Fungal',
    summary:
      'Spindle- or diamond-shaped lesions with grey-white centres and brown margins that can merge and kill entire leaves.',
    symptoms: ['Spindle-shaped lesions', 'Grey necrotic centre', 'Brown to reddish margin'],
    immediate: [
      'Drain and re-flood fields to reduce leaf wetness duration.',
      'Pause or split nitrogen top-dressing until symptoms are contained.',
      'Scout neighbouring plots — blast spreads quickly in humid, cool nights.',
      'Remove heavily infected seedlings from nursery beds.',
    ],
    organic: [
      { name: 'Pseudomonas fluorescens', detail: 'Seed treatment at 10 g/kg and foliar spray at 0.2%.' },
      { name: 'Silicon amendment (rice husk ash)', detail: 'Strengthens cell walls against fungal penetration.' },
      { name: 'Trichoderma harzianum', detail: 'Apply to nursery soil to suppress inoculum.' },
    ],
    chemical: [
      { name: 'Tricyclazole 75 WP', detail: 'Melanin-inhibitor; spray at 0.6 g/L at first lesion appearance.' },
      { name: 'Isoprothiolane', detail: 'Systemic; effective for both leaf and neck blast.' },
      { name: 'Azoxystrobin + Difenoconazole', detail: 'Combination product; rotate with tricyclazole.' },
    ],
    prevention: [
      'Plant blast-resistant varieties carrying Pi genes (e.g. Pi-ta, Pi-9).',
      'Avoid excess nitrogen; apply in 3 split doses.',
      'Use certified, treated seed and burn infected straw.',
      'Maintain consistent water levels; avoid drought stress.',
    ],
  },
  'potato-late-blight': {
    id: 'potato-late-blight',
    crop: 'Potato',
    name: 'Late Blight',
    pathogen: 'Phytophthora infestans',
    pathogenType: 'Oomycete',
    summary:
      'Water-soaked, grey-green to purplish-brown patches that expand rapidly, often with white sporulation on the leaf underside in humid weather.',
    symptoms: ['Water-soaked patches', 'Pale green lesion border', 'White underside growth'],
    immediate: [
      'Destroy infected plants immediately — late blight can level a field in days.',
      'Alert neighbouring growers; spores travel kilometres on wind.',
      'Apply a protectant fungicide to all remaining healthy plants today.',
      'Hill soil over tubers to stop spores washing down to them.',
    ],
    organic: [
      { name: 'Copper hydroxide / Bordeaux mix', detail: 'Only organic option with real efficacy; spray every 5–7 days.' },
      { name: 'Haulm removal', detail: 'Cut and remove vines 2–3 weeks before harvest to protect tubers.' },
      { name: 'Bacillus amyloliquefaciens', detail: 'Supplementary biocontrol; not sufficient alone in high pressure.' },
    ],
    chemical: [
      { name: 'Cymoxanil + Mancozeb', detail: 'Curative + protectant; effective within 1–2 days of infection.' },
      { name: 'Metalaxyl-M + Mancozeb', detail: 'Systemic; check local resistance status first.' },
      { name: 'Mandipropamid', detail: 'Rainfast translaminar protection; 7–10 day interval.' },
    ],
    prevention: [
      'Plant certified disease-free seed tubers only.',
      'Eliminate cull piles and volunteer potatoes.',
      'Use resistant cultivars such as ‘Sarpo Mira’ or ‘Defender’.',
      'Follow a blight forecasting service (e.g. Hutton Criteria).',
    ],
  },
  'tomato-septoria': {
    id: 'tomato-septoria',
    crop: 'Tomato',
    name: 'Septoria Leaf Spot',
    pathogen: 'Septoria lycopersici',
    pathogenType: 'Fungal',
    summary:
      'Numerous small circular spots with dark borders and tan-grey centres, often speckled with tiny black fruiting bodies.',
    symptoms: ['Many small round spots', 'Tan centre, dark border', 'Rapid leaf yellowing'],
    immediate: [
      'Remove spotted leaves and keep foliage dry.',
      'Mulch around plants to prevent rain splash.',
      'Avoid working among wet plants.',
    ],
    organic: [
      { name: 'Copper fungicide', detail: 'Apply at 7–10 day intervals during wet periods.' },
      { name: 'Potassium bicarbonate', detail: 'Contact fungicide that raises leaf-surface pH.' },
    ],
    chemical: [
      { name: 'Chlorothalonil', detail: 'Highly effective protectant; follow label intervals.' },
      { name: 'Mancozeb', detail: 'Rotate with chlorothalonil to manage resistance.' },
    ],
    prevention: [
      'Rotate out of solanaceous crops for 2 years.',
      'Control horsenettle and nightshade weeds that host the fungus.',
      'Use drip irrigation instead of sprinklers.',
    ],
  },
  'corn-common-rust': {
    id: 'corn-common-rust',
    crop: 'Corn',
    name: 'Common Rust',
    pathogen: 'Puccinia sorghi',
    pathogenType: 'Fungal',
    summary:
      'Elongated, cinnamon-brown powdery pustules scattered on both leaf surfaces that release rust-coloured spores when rubbed.',
    symptoms: ['Powdery orange pustules', 'Both leaf surfaces', 'Elongated along veins'],
    immediate: [
      'Assess incidence on the ear leaf and above before spraying.',
      'Spray only if >50% of plants show pustules before tasselling.',
      'Monitor weather — cool, humid nights accelerate spread.',
    ],
    organic: [
      { name: 'Sulfur dust', detail: 'Limited efficacy; apply early on high-value sweet corn.' },
      { name: 'Neem oil', detail: 'Suppressive; reapply after rain.' },
    ],
    chemical: [
      { name: 'Pyraclostrobin', detail: 'Strobilurin; apply at first pustules on upper leaves.' },
      { name: 'Propiconazole', detail: 'Triazole; good curative activity.' },
    ],
    prevention: [
      'Plant hybrids with Rp resistance genes.',
      'Plant early to avoid peak spore periods.',
      'Balance nitrogen and potassium fertility.',
    ],
  },
  'healthy-leaf': {
    id: 'healthy-leaf',
    crop: 'Tomato',
    name: 'No Disease Detected',
    pathogen: 'Healthy tissue',
    pathogenType: 'None',
    summary:
      'Leaf tissue shows uniform green colour without significant lesions, chlorosis or necrotic patches.',
    symptoms: ['Uniform green colour', 'No visible lesions', 'Intact leaf margin'],
    immediate: [
      'No treatment needed right now.',
      'Keep scouting weekly, especially after warm, wet weather.',
      'Re-scan any leaf that develops spots or yellowing.',
    ],
    organic: [
      { name: 'Compost tea foliar spray', detail: 'Optional; supports a healthy leaf microbiome.' },
    ],
    chemical: [{ name: 'None required', detail: 'Avoid unnecessary sprays to preserve beneficial organisms.' }],
    prevention: [
      'Maintain crop rotation and field sanitation.',
      'Irrigate at the base of plants in the morning.',
      'Keep balanced fertility — avoid excess nitrogen.',
    ],
  },
}

export type Sample = {
  id: string
  label: string
  src: string
  diseaseId: string
  affectedArea: number
  confidence: number
  credit: string
}

export const SAMPLES: Sample[] = [
  {
    id: 'tomato',
    label: 'Tomato · Early Blight',
    src: '/samples/tomato-early-blight.jpg',
    diseaseId: 'tomato-early-blight',
    affectedArea: 18.4,
    confidence: 94.2,
    credit: 'Wikimedia Commons',
  },
  {
    id: 'rice',
    label: 'Rice · Leaf Blast',
    src: '/samples/rice-leaf-blast.jpg',
    diseaseId: 'rice-leaf-blast',
    affectedArea: 8.7,
    confidence: 91.6,
    credit: 'Wikimedia Commons',
  },
  {
    id: 'potato',
    label: 'Potato · Late Blight',
    src: '/samples/potato-late-blight.jpg',
    diseaseId: 'potato-late-blight',
    affectedArea: 31.5,
    confidence: 89.3,
    credit: 'Wikimedia Commons',
  },
]

export function severityFromArea(area: number): SeverityLevel {
  if (area < 10) return 'Low'
  if (area < 25) return 'Moderate'
  return 'High'
}
