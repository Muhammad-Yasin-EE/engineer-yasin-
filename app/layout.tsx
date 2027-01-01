import type { Metadata, Viewport } from 'next'
import { brand } from '@/lib/data/brand'
import './globals.css'
import { Suspense } from 'react'
import { CartProvider } from '@/lib/context/CartContext'
import { AppHeader, AppFooter } from '@/components/AppNavigation'
import SiteCmsProvider from '@/components/cms/SiteCmsProvider'
import PrivacyAnalytics from '@/components/PrivacyAnalytics'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0A192F',
}

export const metadata: Metadata = {
  metadataBase: new URL(brand.site),
  title: {
    default: 'Engineer Yasin | Pakistan Armed Forces Preparation Hub',
    template: '%s | Engineer Yasin',
  },
  description: brand.description,
  keywords: [
    'Pakistan Armed Forces test preparation',
    'PMA Long Course initial test',
    'Pakistan Army preparation',
    'Pakistan Navy PN Cadet test',
    'PAF GD Pilot preparation',
    'ISSB preparation Pakistan',
    'WAT SCT TAT GTO practice',
    'verbal non-verbal intelligence test',
  ],
  authors: [{ name: brand.name, url: brand.site }],
  creator: brand.name,
  publisher: brand.name,
  openGraph: {
    title: 'Engineer Yasin | Pakistan Armed Forces Preparation Hub',
    description: brand.description,
    siteName: brand.name,
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/images/hero-armed-forces.jpg', alt: 'Pakistan Armed Forces Preparation Hub' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineer Yasin | Pakistan Armed Forces Preparation Hub',
    description: brand.description,
    images: ['/images/hero-armed-forces.jpg'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': brand.site + '/#organization',
        name: brand.name,
        url: brand.site,
        description: brand.description,
        logo: brand.site + brand.logoLockup,
      },
      {
        '@type': 'WebSite',
        '@id': brand.site + '/#website',
        name: brand.name,
        url: brand.site,
        description: brand.description,
        publisher: { '@id': brand.site + '/#organization' },
      },
    ],
  }

  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-[#B8212E] selection:text-white antialiased">
        <CartProvider>
          <SiteCmsProvider>
            <Suspense fallback={<div className="h-[88px] sm:h-[104px] bg-white border-b border-slate-200" />}>
              <AppHeader />
            </Suspense>
            <main className="min-w-0 flex-grow flex flex-col">{children}</main>
            <AppFooter />
            <PrivacyAnalytics />
          </SiteCmsProvider>
        </CartProvider>
      </body>
    </html>
  )
}
