import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, KeyRound, Mail, Eye, EyeOff } from 'lucide-react'
import { Button, buttonProps } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Segmented } from '@/components/ui/segmented'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { CodeBlock } from '@/components/ui/code-block'
import { MaterialSelector01 } from '@/components/blocks/material-selector-01'
import { THEMES } from '@/lib/preset'
import { REGISTRY_ORIGIN } from '@/site/origin'
import { useI18n } from '@/site/i18n'
import { Card } from '@/components/ui/card'
import tokens from '../../tokens/flatpack.tokens.json'
import './home.css'

function Assembly() {
  const { lang } = useI18n()
  const zh = lang === 'zh'
  const [view, setView] = useState<'assembled' | 'exploded'>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'exploded' : 'assembled')
  const introTimer = useRef<number | undefined>(undefined)
  const [sent, setSent] = useState(false)
  const [visible, setVisible] = useState(false)
  const stopIntro = () => window.clearTimeout(introTimer.current)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!motion.matches) introTimer.current = window.setTimeout(() => setView('exploded'), 950)
    motion.addEventListener('change', stopIntro)
    return () => { stopIntro(); motion.removeEventListener('change', stopIntro) }
  }, [])
  return (
    <div className="assembly" data-view={view} onFocusCapture={stopIntro} onPointerDownCapture={stopIntro}>
      <div className="assembly-stage">
        <div className="assembly-base" aria-hidden="true"><i /><i /><i /><i /></div>
        <form className="assembly-form" autoComplete="off" onChange={() => setSent(false)} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <div className="assembly-id"><b aria-hidden="true">F</b><div><strong>{zh ? '登录工作台' : 'Studio sign-in'}</strong><small>Flatpack Studio</small></div></div>
          <div className="assembly-part"><label className="assembly-field"><Mail size={15} aria-hidden="true" /><Input type="email" required aria-label={zh ? '示例邮箱' : 'Demo email'} placeholder="name@example.com" /></label><a href="#/docs/components/input">Input</a></div>
          <div className="assembly-part"><div className="assembly-field"><KeyRound size={15} aria-hidden="true" /><Input aria-label={zh ? '示例口令' : 'Demo passphrase'} type={visible ? 'text' : 'password'} defaultValue="flatpack" required autoComplete="new-password" /><Button type="button" size="icon-sm" variant="ghost" aria-label={zh ? '显示示例口令' : 'Show demo passphrase'} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={15} /> : <Eye size={15} />}</Button></div><a href="#/docs/components/button">Icon button</a></div>
          <div className="assembly-part"><Checkbox label={zh ? '记住我' : 'Remember me'} /><a href="#/docs/components/checkbox">Checkbox</a></div>
          <div className="assembly-part"><Button type="submit">{zh ? '登录' : 'Sign in'} <ArrowRight size={15} /></Button><a href="#/docs/components/button">Button</a></div>
          <output className="assembly-status">{sent && (zh ? '示例已提交' : 'Demo submitted')}</output>
        </form>
      </div>
      <Segmented size="sm" aria-label={zh ? '表单视图' : 'Form view'} value={view} onValueChange={setView} options={[
        { value: 'assembled', label: zh ? '组装' : 'Assembled' }, { value: 'exploded', label: zh ? '拆解' : 'Exploded' },
      ]} />
    </div>
  )
}

function TypeBench() {
  const { lang } = useI18n()
  const zh = lang === 'zh'
  const [size, setSize] = useState(64)
  const [bold, setBold] = useState(false)
  return (
    <div className="type-bench">
      <div className="type-proof"><span style={{ fontSize: size, fontWeight: bold ? 700 : 400 }}>Aa 字</span></div>
      <div className="type-tools">
        <Slider label={zh ? '字号' : 'Type size'} min={36} max={92} value={size} onValueChange={setSize} showValue format={(n) => n + ' px'} />
        <Switch checked={bold} onCheckedChange={setBold} label={zh ? '粗体' : 'Bold'} />
      </div>
    </div>
  )
}

const templates = [
  { kind: 'corporate', en: ['Brand site', 'Story', 'Services', 'Contact'], zh: ['品牌官网', '品牌故事', '服务', '联系'] },
  { kind: 'commerce', en: ['Storefront', 'Collection', 'Products', 'Cart'], zh: ['电商商店', '系列', '商品', '购物车'] },
  { kind: 'admin', en: ['Dashboard', 'Navigation', 'Overview', 'Orders'], zh: ['后台控制台', '导航', '概览', '订单'] },
]

export default function HomePage() {
  const { t, lang } = useI18n()
  const zh = lang === 'zh'
  return (
    <div className="manual-home">
      <section className="manual-hero">
        <div>
          <p className="manual-label">{zh ? 'React 组件库' : 'React component library'}</p>
          <h1>{zh ? <>把界面<br />一件件装起来。</> : <>Interfaces,<br />piece by piece.</>}</h1>
          <p>{zh ? '从按钮到完整页面，按需安装，源码由你掌控。' : 'From a button to a full page. Install the pieces you need and make the source your own.'}</p>
          <div className="manual-actions"><a {...buttonProps()} href="#/docs">{t('nav.started')} <ArrowRight size={16} /></a><a href="#/components">{t('home.viewComponents')}</a></div>
        </div>
        <Assembly />
      </section>

      <section aria-labelledby="home-principles">
        <div className="manual-heading"><h2 id="home-principles">{t('home.principles')}</h2></div>
        <div className="manual-rules">
          {tokens.principles.map(rule => (
            <article key={rule.id}>
              <div className="rule-specimen" aria-hidden="true">
                {rule.id === 'shape' && <><Card className="rule-square" /><span className="rule-pill" /></>}
                {rule.id === 'mono' && <div className="rule-contrast"><b>Aa</b><span>Aa</span></div>}
                {rule.id === 'space' && <Card className="rule-spacing"><i /><i /><i /></Card>}
              </div>
              <h3>{rule[lang]}</h3>
              <p>{zh ? rule.zhDesc : rule.enDesc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="manual-components">
        <div className="manual-copy"><h2>{zh ? '组件试用台' : 'Component workbench'}</h2>
          <p>{zh ? '拖动滑杆调整字号，拨动开关加粗。两个控件共用一张字样。' : 'Drag the slider to set the type size. Flip the switch to change its weight.'}</p>
          <a href="#/components">{t('home.viewComponents')} ↗</a></div>
        <TypeBench />
      </section>

      <section className="manual-block">
        <div className="manual-heading"><div><h2>{zh ? '区块里的材质间' : 'Inside a block'}</h2>
          <p>{zh ? '为同一把餐椅搭配木材与面料，看图片、价格和发货时间的变化。' : 'Choose the timber and fabric for one chair. See the finish, price and dispatch time for your selection.'}</p></div>
          <a href="#/blocks">{zh ? '浏览区块' : 'Browse blocks'} ↗</a></div>
        <MaterialSelector01 lang={lang} />
      </section>

      <section className="manual-templates">
        <div className="manual-heading"><div><h2>{zh ? '页面模板' : 'Page templates'}</h2>
          <p>{zh ? '打开模板，体验品牌官网、商品选购和订单管理。' : 'Open a template to explore the brand site, shop the collection or manage orders.'}</p></div></div>
        <div className="template-previews">{templates.map(({ kind, ...labels }) => {
          const [name, ...features] = labels[lang]
          return <a href={`#/templates?kind=${kind}`} key={kind}><img className="template-thumbnail" src={`${import.meta.env.BASE_URL}template-previews/${kind}.webp`} alt="" width="1054" height="621" loading="lazy" /><div><strong>{name}<ArrowUpRight size={18} /></strong><small>{features.join(' · ')}</small></div></a>
        })}</div>
      </section>

      <section className="manual-themes">
        <div className="manual-heading"><div><h2>{t('nav.create')}</h2><p>{zh ? '六套主题的取色与材质，收在同一本样册里。' : 'Six themes, with their materials and palettes collected in one swatch book.'}</p></div>
          <a href="#/create">{t('home.tune')} ↗</a></div>
        <div className="swatch-book">{THEMES.map(theme => <figure key={theme.value}>
          <img loading="lazy" alt="" src={`${import.meta.env.BASE_URL}themes/${theme.value}.webp`} width="160" height="112" />
          <div aria-hidden="true">{theme.swatches?.map((color,i) => <i key={i} style={{ backgroundColor: color }} />)}</div>
          <figcaption>{theme[lang]}</figcaption>
        </figure>)}</div>
      </section>

      <section className="manual-install"><div className="manual-copy"><h2>{zh ? '装进你的项目' : 'Install in your project'}</h2>
        <p>{zh ? '先安装基础样式，再按需添加组件。shadcn CLI 会把源码复制到项目里。' : 'Start with the base styles, then add individual components. The shadcn CLI copies their source into your project.'}</p>
        <a href="#/docs">{zh ? '打开安装指南' : 'Installation guide'} ↗</a></div>
        <CodeBlock label={zh ? '终端 · 安装基础样式' : 'Terminal · Install base styles'} copyLabel={t('cmp.copy')} code={`npx shadcn@latest add ${REGISTRY_ORIGIN}/r/flatpack-theme.json`} />
      </section>
    </div>
  )
}
