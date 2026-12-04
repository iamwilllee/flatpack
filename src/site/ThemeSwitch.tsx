import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/site/i18n'
import { THEMES } from '@/lib/preset'

const read = (): string => {
  const m = window.location.hash.match(/[?&]theme=(\w+)/)
  return m && THEMES.some((item) => item.value === m[1]) ? m[1] : 'flatpack'
}

/** The theme chosen for a gallery page. It lives in the URL (#/blocks?theme=bauhaus) so a view can be shared. */
export function useFpTheme() {
  const [theme, setThemeState] = useState(read)
  const setTheme = (next: string) => {
    setThemeState(next)
    const [path, query = ''] = window.location.hash.split('?')
    const params = new URLSearchParams(query)
    if (next === 'flatpack') params.delete('theme')
    else params.set('theme', next)
    const qs = params.toString()
    history.replaceState(null, '', `${path}${qs ? `?${qs}` : ''}`)
  }
  return [theme, setTheme] as const
}

/** Attributes that put a subtree in a theme. The default theme needs none. */
export const themeScope = (theme: string) => (theme === 'flatpack' ? {} : { 'data-fp-theme': theme })

export function ThemeSwitch({ value, onChange }: { value: string; onChange: (theme: string) => void }) {
  const { t, lang } = useI18n()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--fp-space-3)', maxWidth: '100%', minWidth: 0, overflowX: 'auto' }}>
      <span className="fp-label">{t('theme.label')}</span>
      <Segmented size="sm" aria-label={t('theme.label')} value={value} onValueChange={onChange} options={THEMES.map((item) => ({ value: item.value, label: item[lang] }))} />
    </div>
  )
}
