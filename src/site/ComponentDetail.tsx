import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Copy, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code-block'
import { Segmented } from '@/components/ui/segmented'
import { Select } from '@/components/ui/select'
import { InlineDemo } from './DocParts'
import { themeSetup, type ComponentDoc } from './componentDocs'
import { useI18n } from './i18n'
import { REGISTRY_ORIGIN } from './origin'

type Sample = { label: string; preview: ReactNode; code: string; behavior?: string }

function selectSamples(zh: boolean): Sample[] {
  const label = zh ? '布局预设' : 'Layout preset'
  const names = zh ? ['基础选择', '长选项', '禁用选项'] : ['Basic', 'Long option', 'Disabled option']
  return names.map((name, index) => {
    const options = [
      { value: 'default', label: zh ? '默认布局' : 'Default layout' },
      { value: 'compact', label: zh ? '紧凑布局' : 'Compact layout' },
      { value: 'square', label: index === 1
        ? (zh ? '全直角 · 控件与面板均使用直角，适合紧凑布局' : 'All square · Square controls and panels for compact layouts')
        : (zh ? '全直角' : 'All square'), ...(index === 2 && { disabled: true }) },
    ]
    const value = index === 1 ? 'square' : 'default'
    return { label: name, behavior: [
      zh ? '支持方向键选择，Enter 确认，Esc 关闭。' : 'Use arrow keys to navigate, Enter to select and Esc to close.',
      zh ? '收起时单行省略，展开后显示完整选项。' : 'Truncate the selected label on one line and show the full option in the menu.',
      zh ? '禁用项可见，但无法选中。' : 'Keep disabled options visible and unavailable for selection.',
    ][index],
    preview: <div className="catalog-measure"><span aria-hidden="true">240 px</span><label htmlFor="sample-preset">{label}</label>
      <Select id="sample-preset" options={options} defaultValue={value} /></div>,
    code: `import { Select } from "@/components/ui/select"\n\n<div style={{ width: 240, maxWidth: "100%", display: "grid", gap: 8 }}>\n  <label htmlFor="preset">${label}</label>\n  <Select id="preset" defaultValue="${value}" options={${JSON.stringify(options, null, 2)}} />\n</div>` }
  })
}

function buttonSamples(zh: boolean): Sample[] {
  const save = zh ? '保存草稿' : 'Save draft'
  const search = zh ? '搜索' : 'Search'
  const prefix = 'import { Button } from "@/components/ui/button"\n'
  return [
    { label: zh ? '主要操作' : 'Primary action', preview: <Button>{save}</Button>, code: prefix + `\n<Button>${save}</Button>` },
    { label: zh ? '图标按钮' : 'Icon button', preview: <Button size="icon" aria-label={search}><Search size={16} /></Button>,
      code: prefix + `import { Search } from "lucide-react"\n\n<Button size="icon" aria-label="${search}"><Search size={16} /></Button>` },
    { label: zh ? '禁用状态' : 'Disabled', preview: <Button disabled>{save}</Button>, code: prefix + `\n<Button disabled>${save}</Button>` },
  ]
}

export function ComponentDetail({ doc }: { doc: ComponentDoc }) {
  const zh = useI18n().lang === 'zh'
  const [index, setIndex] = useState(doc.id === 'select' ? 1 : 0)
  const [feedback, setFeedback] = useState('')
  const samples: Sample[] = doc.id === 'select' ? selectSamples(zh) : doc.id === 'button' ? buttonSamples(zh) :
    doc.examples.map((example, i) => ({ label: zh ? example.title : example.titleEn ?? example.title,
      code: example.code, preview: <InlineDemo id={doc.id} variant={i} /> }))
  const sample = samples[index] ?? { label: doc.title, code: doc.usage, preview: <InlineDemo id={doc.id} variant={0} /> }
  const description = doc.id === 'select' ? (zh ? '从已有选项中选择一项。' : 'Choose one item from a list of options.') : zh ? doc.description : doc.descriptionEn
  const markdown = `${REGISTRY_ORIGIN}/docs/${doc.id}.md`
  const install = `npx shadcn@latest add ${REGISTRY_ORIGIN}/r/${doc.importPath.split('/').pop()}.json`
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
