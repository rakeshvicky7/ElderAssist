/* Explicit icon registry.
   `import * as Icons from 'lucide-react'` pulls the entire icon set into
   the bundle (~900 kB). Naming the icons we actually use keeps the
   data-driven `icon: 'Stethoscope'` pattern in content.ts while letting
   the bundler drop everything else. */
import {
  Activity,
  BadgeCheck,
  CalendarClock,
  CalendarPlus,
  CreditCard,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  IndianRupee,
  Landmark,
  PhoneCall,
  Pill,
  Plane,
  Radar,
  ShieldCheck,
  ShoppingBasket,
  Siren,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const ICONS: Record<string, LucideIcon> = {
  Activity,
  BadgeCheck,
  CalendarClock,
  CalendarPlus,
  CreditCard,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  IndianRupee,
  Landmark,
  PhoneCall,
  Pill,
  Plane,
  Radar,
  ShieldCheck,
  ShoppingBasket,
  Siren,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wrench,
}

export function icon(name: string): LucideIcon {
  return ICONS[name] ?? ShieldCheck
}
