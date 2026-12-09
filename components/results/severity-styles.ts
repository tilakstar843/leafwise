import type { SeverityLevel } from '@/lib/diseases'

export const SEVERITY_STYLES: Record<
  SeverityLevel,
  { text: string; bg: string; soft: string; border: string; blurb: string }
> = {
  Low: {
    text: 'text-severity-low',
    bg: 'bg-severity-low',
    soft: 'bg-severity-low/10',
    border: 'border-severity-low/30',
    blurb: 'Early-stage infection. Targeted removal and preventive care should contain it.',
  },
  Moderate: {
    text: 'text-accent-foreground',
    bg: 'bg-severity-moderate',
    soft: 'bg-severity-moderate/20',
    border: 'border-severity-moderate/50',
    blurb: 'Infection is established. Begin treatment within 48 hours to protect yield.',
  },
  High: {
    text: 'text-severity-high',
    bg: 'bg-severity-high',
    soft: 'bg-severity-high/10',
    border: 'border-severity-high/30',
    blurb: 'Extensive damage. Act today and isolate affected plants to limit spread.',
  },
}
