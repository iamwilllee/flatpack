import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CodeBlock } from '@/components/ui/code-block'
import { Switch } from '@/components/ui/switch'
import { Select } from '@/components/ui/select'
import { useI18n } from '@/site/i18n'

const photo = (name: string) => `${import.meta.env.BASE_URL}themes/${name}.webp`

export function Documentation() {
  const { lang } = useI18n()
  const zh = lang === 'zh'
  const [saved, setSaved] = useState(false)
  return <article className="work-scene">
    <div className="work-mast">Flatpack UI <span>{zh ? '组件参考 / 操作' : 'Reference / Actions'}</span></div>
    <h3>Button</h3><p>{zh ? '按钮触发一个动作。一个表单只用一个主按钮，把最重要的操作留在最后。' : 'A button triggers an action. Give each form one primary button for its most important action.'}</p>
    <h4>{zh ? '交互示例' : 'Example'}</h4>
    <Button onClick={() => setSaved(!saved)}>{saved ? (zh ? '撤销保存' : 'Undo save') : (zh ? '保存草稿' : 'Save draft')}</Button>
    <h4>{zh ? '用法' : 'Usage'}</h4>
    <CodeBlock label="TSX" code={"import { Button } from '@/components/ui/button'\n\n<Button onClick={saveDraft}>Save draft</Button>"} />
  </article>
}

export function Journal() {
  const { lang } = useI18n()
  const zh = lang === 'zh'
  return <article className="work-scene work-journal">
    <header className="work-mast"><strong>{zh ? '间作 · 空间季刊' : 'Intervals Quarterly'}</strong><span>{zh ? '第 04 期 / 器物' : 'Issue 04 / Objects'}</span></header>
    <h3>{zh ? '一把椅子留下的空白' : 'The space a chair leaves'}</h3>
    <p className="work-deck">{zh ? '把餐桌旁的一把椅子往后移半步，房间的尺度就变了。' : 'Move a dining chair half a step from the table and the room takes on a different scale.'}</p>
    <figure><img src={photo('paperink')} alt={zh ? '网点版画中的木椅与边桌' : 'A timber chair and side table in halftone'} /><figcaption>{zh ? '图一　椅背、桌沿与两者之间的距离。' : 'Fig. 1　The chair back, the table edge and the interval between them.'}</figcaption></figure>
    <h4>{zh ? '从落座的动作开始' : 'Begin with the act of sitting'}</h4>
    <p>{zh ? '我们通常从外形记住一把椅子：弯曲的靠背，收细的椅脚，座面的一圈缝线。真正使用它时，最先碰到的却是椅背后面的空间。手伸进去，把椅子拉开，人才能坐下。' : 'We remember a chair by its curved back, tapered legs or stitched seat. In use, the first thing we encounter is the space behind it. A hand reaches in and pulls the chair out before anyone sits.'}</p>
    <h4>{zh ? '让光把轮廓印出来' : 'Let the light draw the outline'}</h4>
    <p>{zh ? '午后的光从桌沿滑过，椅腿在地面投下四个不同深浅的影子。转成单色印刷后，木纹退到次要的位置，疏密不一的网点留下了体积，也留下了空气。' : 'Afternoon light slips past the table edge. Four legs leave four different shadows. In a single-colour print the grain recedes, and the spacing of the dots describes both volume and air.'}</p>
  </article>
}

const orders = [
  ['WO-208', 'A1', '切割', 'Cut', '09:30', true], ['WO-209', 'B2', '压合', 'Press', '10:15', false],
  ['WO-210', 'C1', '打磨', 'Sand', '11:00', true], ['WO-211', 'A2', '装配', 'Assemble', '13:30', false],
] as const
export function Production() {
  const zh = useI18n().lang === 'zh'
  const [exceptions, setExceptions] = useState(false)
  return <section className="work-scene work-production"><div className="work-mast">LINE / 03 <span>{zh ? '早班　08:00–16:00' : 'Day shift　08:00–16:00'}</span></div>
    <h3>{zh ? '生产调度' : 'Production board'}</h3>
    <div className="work-stats"><div><strong>04</strong>{zh ? '工单' : 'Work orders'}</div><div><strong>02</strong>{zh ? '需处理' : 'Need attention'}</div></div>
    <Switch label={zh ? '只看异常' : 'Exceptions only'} checked={exceptions} onCheckedChange={setExceptions}/>
    <div className="work-table"><table><thead><tr>{(zh ? ['工单','工位','工序','交付','状态'] : ['Order','Cell','Process','Due','Status']).map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>
    {orders.filter(row => !exceptions || row[5]).map(([id,cell,cn,en,time,late])=><tr key={id}><td>{id}</td><td>{cell}</td><td>{zh ? cn : en}</td><td>{time}</td><td><span className={late ? 'work-alert' : undefined}>{late ? (zh ? '延期' : 'Delayed') : (zh ? '正常' : 'On track')}</span></td></tr>)}
    </tbody></table></div></section>
}

export function Collection() {
  const zh = useI18n().lang === 'zh'
  return <article className="work-scene"><div className="work-mast">{zh ? '空间档案' : 'Interior archive'}<span>CAT. 017</span></div>
    <h3>{zh ? '窗边书房' : 'Window study'}</h3><figure><img src={photo('verdant')} alt={zh ? '窗边的绿色书桌、软包椅和木质台灯' : 'A green desk, upholstered chair and wooden lamp by the window'}/><figcaption>{zh ? '材质记录 · 森林绿柜体与浅绿织物' : 'Material study · forest-green cabinetry and sage upholstery'}</figcaption></figure>
    <p>{zh ? '书桌与高柜用同一种深绿连成一面。浅绿织物勾出窗边座椅的轮廓。' : 'The desk and tall cabinet share a forest-green finish. Lighter sage upholstery picks out the chair in the window light.'}</p></article>
}

export function Studio() {
  const zh = useI18n().lang === 'zh'
  const [slot,setSlot] = useState('10:00')
  const [booked,setBooked] = useState(false)
  return <section className="work-scene"><div className="work-mast">{zh ? '陶作工作室' : 'Clay studio'}<span>{zh ? '周六课程' : 'Saturday classes'}</span></div>
    <h3>{zh ? '手捏一只陶杯' : 'Hand-build a cup'}</h3><p>{zh ? '从揉泥到修整杯沿，90 分钟的小班手作体验。' : 'A small-group, 90-minute session from wedging clay to finishing the rim.'}</p>
    <h4>{zh ? '选择场次' : 'Choose a session'}</h4><div className="work-booking"><Select aria-label={zh ? '场次' : 'Session'} value={slot} onValueChange={v=>{setSlot(v);setBooked(false)}} options={['10:00','14:00','16:00'].map(value=>({value,label:value}))}/>
    <Button onClick={()=>setBooked(!booked)}>{booked ? (zh ? '取消预约' : 'Cancel reservation') : (zh ? '模拟预约' : 'Try booking')}</Button></div>
    <p role="status">{booked && (zh ? '已选场次 · ' : 'Session reserved · ')+slot}</p></section>
}

export function Exhibition() {
  const zh = useI18n().lang === 'zh'
  return <section className="work-scene work-exhibition"><div className="work-mast">{zh ? '形与色设计展' : 'Form & Colour'}<span>{zh ? '展览日程' : 'Programme'}</span></div>
    <h3>09 / 18</h3>{[['10:00','A','平面构成','Planes in space'],['13:30','B','颜色的秩序','Colour in sequence'],['16:00','C','字体实验室','Type laboratory']].map(([time,hall,cn,en])=><div className="work-event" key={hall}><time>{time}</time><strong>{zh ? cn : en}</strong><span>{zh ? '展厅' : 'Hall'} {hall}</span></div>)}</section>
}
