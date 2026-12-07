import { scenes, sceneForTheme } from './workshopScenes'
import { Check } from 'lucide-react'
import { THEMES } from '@/lib/preset'
import { useI18n } from '@/site/i18n'

export function CreateThemePicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { lang, t } = useI18n()
  return (
    <div className="fp-theme-picker">
      <div className="fp-theme-cards" role="group" aria-label={t('create.themes')}>
        {THEMES.map((item) => {
          const palette = item.swatches!
          const accent = item.light?.accent ?? palette[0]
          return (
            <button type="button" key={item.value} className="fp-theme-card" style={{ backgroundColor: item.light?.bg, color: item.light?.ink }} aria-pressed={value === item.value} onClick={() => onChange(item.value)}>
              <img src={`${import.meta.env.BASE_URL}themes/${item.value}.webp`} alt="" width="160" height="112" loading="lazy" />
              {value === item.value && <span className="fp-theme-check"><Check size={13} aria-hidden="true" /></span>}
              <span className="fp-theme-name">{item[lang]}</span>
              <span className="work-theme-scene">{scenes[sceneForTheme(item.value)][lang]}</span>
              <span className="fp-theme-accent"><i style={{ backgroundColor: accent }} />{accent.toUpperCase()}</span>
              <span className="fp-theme-swatches" aria-hidden="true">{palette.map((color, i) => <i key={i} style={{ backgroundColor: color }} />)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
