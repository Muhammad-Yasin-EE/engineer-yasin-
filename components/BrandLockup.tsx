import { brand } from '@/lib/data/brand'
import BrandMark from './BrandMark'

type Props = {
  logo?: string | null
  name?: string | null
  tagline?: string | null
  footer?: boolean
}

/** Full approved artwork; older default CMS paths also use the new lockup. */
export default function BrandLockup({ logo, name, tagline, footer = false }: Props) {
  const isDefault = !logo || ['/logo.jpg', '/brand-mark.png', '/brand-lockup.webp', brand.logo, brand.logoLockup].includes(logo)
  if (isDefault) {
    return (
      <img
        src={brand.logoLockup}
        alt="Engineer Yasin — Education & Career Guidance"
        width={512}
        height={512}
        className={footer
          ? 'h-auto w-48 max-w-full rounded-lg bg-white object-contain sm:w-52'
          : 'h-[80px] w-[80px] max-w-full shrink-0 object-contain sm:h-[96px] sm:w-[96px]'}
      />
    )
  }
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <BrandMark logo={logo} className="h-10 w-10" />
      <span className="flex min-w-0 flex-col">
        <span className={`truncate text-sm font-black uppercase tracking-tight ${footer ? 'text-white' : 'text-[#0A192F]'}`}>{name || brand.name}</span>
        <span className={`truncate text-[10px] font-semibold uppercase tracking-wider ${footer ? 'text-slate-300' : 'text-slate-600'}`}>{tagline || 'Armed Forces Prep'}</span>
      </span>
    </span>
  )
}
