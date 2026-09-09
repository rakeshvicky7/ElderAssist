/* Explicit icon registry.
   `import * as Icons from 'lucide-react'` pulls the entire icon set into
   the bundle (~900 kB). Naming the icons we actually use keeps the
   data-driven `icon: 'Droplets'` pattern in content.ts while letting the
   bundler drop everything else. */
import {
  Bike,
  Briefcase,
  Building2,
  Droplets,
  Flame,
  GraduationCap,
  Hammer,
  HardHat,
  Pill,
  Receipt,
  Refrigerator,
  ScrollText,
  ShieldCheck,
  ShoppingBasket,
  Siren,
  Smartphone,
  Stethoscope,
  TrainFront,
  Wrench,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const ICONS: Record<string, LucideIcon> = {
  Bike,
  Briefcase,
  Building2,
  Droplets,
  Flame,
  GraduationCap,
  Hammer,
  HardHat,
  Pill,
  Receipt,
  Refrigerator,
  ScrollText,
  ShieldCheck,
  ShoppingBasket,
  Siren,
  Smartphone,
  Stethoscope,
  TrainFront,
  Wrench,
  Zap,
}

export function icon(name: string): LucideIcon {
  return ICONS[name] ?? Wrench
}
