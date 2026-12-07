import { useState } from 'react'
import { ChipGroup } from '@/components/ui/chip-group'
import { DescriptionList } from '@/components/ui/description-list'
import { Image } from '@/components/ui/image'
import { Segmented } from '@/components/ui/segmented'
import walnutLinen from './chair/walnut-linen.webp'
import walnutWool from './chair/walnut-wool.webp'
import oakLinen from './chair/oak-linen.webp'
import oakWool from './chair/oak-wool.webp'

const frames = [
  { id: 'walnut', en: 'Walnut', zh: '胡桃木', price: 1680, images: [walnutLinen, walnutWool] },
  { id: 'oak', en: 'Oak', zh: '白橡木', price: 1480, images: [oakLinen, oakWool] },
]
const seats = [
  { id: 'linen', en: 'Natural linen', zh: '本色亚麻', extra: 0 },
  { id: 'wool', en: 'Forest wool', zh: '深绿羊毛', extra: 180 },
]

/** Sample chair catalogue. All four finishes use the same product and dimensions. */
export function MaterialSelector01({ lang = 'en' }: { lang?: 'en' | 'zh' }) {
  const [frameId, setFrame] = useState('walnut')
  const [seatId, setSeat] = useState('linen')
  const [view, setView] = useState<'chair' | 'detail'>('chair')
  const frame = frames.find((item) => item.id === frameId)!
  const seatIndex = seats.findIndex((item) => item.id === seatId)
  const seat = seats[seatIndex]
  const zh = lang === 'zh'
  const name = zh ? '弧背餐椅' : 'Arc dining chair'
  const finish = [frame[lang], seat[lang]].join(' / ')
  const price = new Intl.NumberFormat(zh ? 'zh-CN' : 'en-US', {
    style: 'currency', currency: 'CNY', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  }).format(frame.price + seat.extra)

  return (
    <section data-slot="material-selector" aria-label={name}>
      <div data-slot="material-layout">
        <figure data-slot="material-gallery">
          <div data-slot="material-photo" data-view={view}>
            <Image key={frame.images[seatIndex]} ratio="square" src={frame.images[seatIndex]}
              alt={[name, finish, view === 'detail' ? (zh ? '座面与靠背特写' : 'Seat and backrest detail') : ''].filter(Boolean).join(' · ')} />
          </div>
          <figcaption>
            <Segmented size="sm" aria-label={zh ? '商品视图' : 'Product view'} value={view} onValueChange={setView}
              options={[{ value: 'chair', label: zh ? '整椅' : 'Full chair' }, { value: 'detail', label: zh ? '材质特写' : 'Detail' }]} />
          </figcaption>
        </figure>
        <div data-slot="material-info">
          <div><h2>{name}</h2><p aria-live="polite">{finish} · <strong>{price}</strong></p></div>
          <fieldset><legend>{zh ? '木材' : 'Frame'}</legend>
            <ChipGroup aria-label={zh ? '木材' : 'Frame'} value={frameId} onValueChange={setFrame}
              options={frames.map((f) => ({ value: f.id, label: <><i data-material={f.id} />{f[lang]}</> }))} />
          </fieldset>
          <fieldset><legend>{zh ? '面料' : 'Upholstery'}</legend>
            <ChipGroup aria-label={zh ? '面料' : 'Upholstery'} value={seatId} onValueChange={setSeat}
              options={seats.map((s) => ({ value: s.id, label: <><i data-material={s.id} />{s[lang]}</> }))} />
          </fieldset>
          <DescriptionList items={[
            { term: zh ? '宽 × 深 × 高' : 'W × D × H', value: '54 × 52 × 76 cm' },
            { term: zh ? '座高' : 'Seat height', value: '45 cm' },
            { term: zh ? '预计发货' : 'Dispatch', value: seat.id === 'wool' ? (zh ? '10–14 天' : '10–14 days') : (zh ? '3–5 天' : '3–5 days') },
          ]} />
        </div>
      </div>
    </section>
  )
}
