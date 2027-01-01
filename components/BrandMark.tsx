import { brand } from '@/lib/data/brand'

/** Shared mark for the site and auth headers and footer. Keep custom CMS branding intact. */
export default function BrandMark({ logo, className = 'h-10 w-10' }: { logo?: string | null; className?: string }) {
  const src = logo && logo !== '/logo.jpg' ? logo : brand.logo
  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white ${className}`}>
      <img src={src} alt="" width={40} height={40} className="h-full w-full object-contain" />
    </span>
  )
}
