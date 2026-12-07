import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Copy, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code-block'
import { Segmented } from '@/components/ui/segmented'
import { Select } from '@/components/ui/select'
import { InlineDemo } from './DocParts'
import { themeSetup, type ComponentDoc } from './componentDocs'
import { useI18n } from './i18n'
import { selectSamples, buttonSamples } from './recommendedExamples'
import { REGISTRY_ORIGIN } from './origin'

type Sample = { label: string; preview: ReactNode; code: string; behavior?: string }

export function ComponentDetail({ doc }: { doc: ComponentDoc }) {
  const zh = useI18n().lang === 'zh'
  const [index, setIndex] = useState(doc.id === 'select' ? 1 : 0)
  const [feedback, setFeedback] = useState('')
  const samples: Sample[] = doc.id === 'select' ? selectSamples(zh).map(s => ({
    ...s, preview: <div className="catalog-measure"><span aria-hidden="true">240 px</span><label htmlFor="sample-preset">{s.field}</label>
      <Select id="sample-preset" options={s.options} defaultValue={s.value} /></div>,
  })) : doc.id === 'button' ? buttonSamples(zh).map(s => ({
    ...s, preview: s.icon ? <Button size="icon" aria-label={s.text}><Search size={16} /></Button> : <Button disabled={s.disabled}>{s.text}</Button>,
  })) :
    doc.examples.map((example, i) => ({ label: zh ? example.title : example.titleEn ?? example.title,
      code: example.code, preview: <InlineDemo id={doc.id} variant={i} /> }))
  const sample = samples[index] ?? { label: doc.title, code: doc.usage, preview: <InlineDemo id={doc.id} variant={0} /> }
  const description = doc.id === 'select' ? (zh ? '从已有选项中选择一项。' : 'Choose one item from a list of options.') : zh ? doc.description : doc.descriptionEn
  const markdown = `${REGISTRY_ORIGIN}/docs/${doc.id}.md`
  const items = new Set([doc.importPath, ...Array.from(sample.code.matchAll(/from ["'](@\/components\/ui\/[\w-]+)["']/g), m => m[1])])
  const install = 'npx shadcn@latest add ' + [...items].map(path => `${REGISTRY_ORIGIN}/r/${path.split('/').pop()}.json`).join(' ')
  const agentText = [`${doc.title} · ${sample.label}`, description, sample.behavior, markdown,
    zh ? '首次使用时初始化主题样式：' : 'On first install, set up the theme stylesheet:',
    themeSetup.command(REGISTRY_ORIGIN), themeSetup.css, install, doc.importPath, sample.code].filter(Boolean).join('\n\n')
  async function copy(text: string, success: string) {
    try { await navigator.clipboard.writeText(text); setFeedback(success) }
    catch { setFeedback(zh ? '复制失败，请手动选取下方内容。' : 'Copy failed. Select the text below.'); setFallback(text) }
  }
  const [fallback, setFallback] = useState('')
  return <article className="catalog-detail">
    <div className="fp-label"><a href="#/components">{zh ? '组件' : 'Components'}</a> / {zh ? doc.category : doc.categoryEn}</div>
    <header><div><h1>{doc.title}{zh && doc.id === 'select' && ' 下拉选择'}</h1><p>{description}</p></div>
      <Button size="sm" onClick={() => copy(agentText, zh ? '已复制给 Agent' : 'Agent instructions copied')}><Copy size={16}/>{zh ? '复制给 Agent' : 'Copy for Agent'}</Button>
    </header>
    <section className="catalog-specimen">
      <div className="catalog-bar"><h2>{zh ? '交互示例' : 'Interactive example'}</h2>
        {samples.length > 1 && <Segmented size="sm" aria-label={zh ? '示例' : 'Example'} value={String(index)}
          options={samples.map((s, i) => ({ label: s.label, value: String(i) }))}
          onValueChange={value => { setIndex(Number(value)); setFeedback(''); setFallback('') }} />}</div>
      <div className="catalog-stage" key={index}>{sample.preview}</div>
      <div className="catalog-bar"><span className="fp-label">{sample.behavior ?? sample.label}</span>
        <Button variant="link" size="sm" onClick={() => copy(sample.code, zh ? '示例已复制' : 'Example copied')}><Copy size={15}/>{zh ? '复制当前示例' : 'Copy example'}</Button></div>
    </section>
    <div role="status" className="fp-label">{feedback}</div>
    {fallback && <textarea readOnly aria-label={zh ? '手动复制' : 'Copy manually'} value={fallback} onFocus={e => e.target.select()} />}
    <details><summary>{zh ? '查看示例代码' : 'View example code'}</summary><CodeBlock code={sample.code} /></details>
    {doc.id === 'select' && <a className="catalog-reference" href="#/create?panel=adjustments">{zh ? '实际使用 · 主题工坊 / 预设选择' : 'In use · Create / Preset selector'} <ArrowUpRight size={16}/></a>}
    <a className="catalog-reference" href={`#/docs/components/${doc.id}`}>{zh ? '安装说明与 API 参考' : 'Installation and API reference'} <ArrowUpRight size={16}/></a>
  </article>
}
