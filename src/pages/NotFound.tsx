import { useNavigate } from 'react-router-dom'

import PhosphorCrt404 from '@/components/ui/phosphor-crt-404'
import { useLang } from '@/i18n/LanguageProvider'

/**
 * The catch-all route. The CRT set keeps its Latin channel lettering
 * (the bitmap font on the glass only draws A–Z), so the copy around it
 * carries the language instead.
 */
export default function NotFound() {
  const { t, lang } = useLang()
  const navigate = useNavigate()

  return (
    <div className="bg-[#12000a]">
      <PhosphorCrt404
        code="404"
        eyebrow="PAGE NOT FOUND"
        messages={['SIGNAL LOST', 'THIS STITCH SLIPPED', 'NOTHING ON THIS CHANNEL', 'HEAD BACK HOME']}
        homeLabel="TAKE ME HOME"
        homeHref="/"
        onHome={(e) => {
          e.preventDefault()
          navigate('/')
        }}
        phosphor="#f0c49a"
        brand={lang === 'ar' ? 'غرزة' : 'GHORZA'}
        hint={t.notFound.hint}
        height="calc(100svh - 64px)"
      />
    </div>
  )
}
