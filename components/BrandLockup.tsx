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
  const isDefault = !logo || ['/logo.jpg', brand.logo, brand.logoLockup].includes(logo)
  if (isDefault) {
    return (
      <img
        src={brand.logoLockup}
        alt="Engineer Yasin — Armed Forces Prep"
        width={768}
        height={512}
        className={footer
          ? 'h-auto w-64 max-w-full rounded-lg bg-white object-contain'
          : 'h-auto max-h-[84px] w-[126px] max-w-full object-contain sm:max-h-[100px] sm:w-[150px]'}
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
