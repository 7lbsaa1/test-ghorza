import * as React from 'react'

import PushpinTearFooter from '@/components/ui/pushpin-tear-footer'
import { asset } from '@/lib/asset'
import { useLang } from '@/i18n/LanguageProvider'
import { useTheme } from '@/theme/ThemeProvider'

const INSTAGRAM = 'https://www.instagram.com/ghor_za6/'
const TIKTOK = 'https://www.tiktok.com/@ghorza6'

/**
 * The torn-poster footer, re-cut for Ghorza: burgundy sheet, cream stock,
 * two social links (Instagram and TikTok), no newsletter and no email.
 */
export function Footer() {
  const { t, lang } = useLang()
  const { theme } = useTheme()
  const dark = theme === 'dark'

  return (
    <PushpinTearFooter
      brand={lang === 'ar' ? 'غرزة' : 'Ghorza'}
      name="Ghorza"
      logo={<img src={asset('/images/logo-on-dark.webp')} alt="غرزة" width={194} height={160} />}
      logoHref={import.meta.env.BASE_URL}
      socials={[
        { icon: 'ig', label: 'Instagram', href: INSTAGRAM },
        { icon: 'tiktok', label: 'TikTok', href: TIKTOK },
      ]}
      newsletter={null}
      status={{ label: t.footer.handmade, href: INSTAGRAM }}
      mark="GHORZA / 2026"
      timeZone="Africa/Cairo"
      timeLabel={lang === 'ar' ? 'القاهرة' : 'CAI'}
      columns={[
        {
          title: t.footer.shop,
          links: [
            { label: t.footer.shopAll, href: '/#products' },
            { label: t.footer.sizes, href: '/size-chart' },
          ],
          cta: { label: t.footer.makeIt, href: INSTAGRAM },
        },
        {
          title: t.footer.policies,
          links: [
            { label: t.footer.order, href: '/policies/order-payment' },
            { label: t.footer.shipping, href: '/policies/shipping' },
            { label: t.footer.exchange, href: '/policies/exchange-refund' },
          ],
        },
      ]}
      chat={null}
      sideLinks={[]}
      copyright={t.footer.copyright}
      credit=""
      handle={{ label: t.footer.handle, href: INSTAGRAM }}
      sheet="#48020D"
      paper={dark ? '#24030a' : '#faf3e8'}
      sheetInk="#faf3e8"
      paperInk={dark ? '#faf3e8' : '#48020d'}
      seed={11}
      height="min(860px, 96svh)"
      fontSans="'IBM Plex Sans Arabic', system-ui, sans-serif"
    />
  )
}
