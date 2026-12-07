/* ===== Flatpack UI — component showcase ===== */
import { useLayoutEffect, useRef, useState } from 'react'
import {
  Check, Search, ShoppingBag, LayoutGrid,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input, Label } from '@/components/ui/input'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from '@/components/ui/table'
import { Kicker } from '@/components/ui/primitives'
import { SidebarItem } from '@/components/ui/sidebar'
import { Masonry } from '@/components/ui/masonry'
import { useI18n } from '@/site/i18n'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbCurrent, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Image } from '@/components/ui/image'
import { Avatar } from '@/components/ui/avatar'
import { Empty } from '@/components/ui/empty'
import { Steps } from '@/components/ui/steps'
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup } from '@/components/ui/radio'
import { Switch } from '@/components/ui/switch'
import { Alert } from '@/components/ui/alert'
import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Tooltip } from '@/components/ui/tooltip'
import { Progress } from '@/components/ui/progress'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import { Segmented } from '@/components/ui/segmented'
import { Divider } from '@/components/ui/divider'
import { Statistic } from '@/components/ui/statistic'
import { Collapse } from '@/components/ui/collapse'
import { Pagination } from '@/components/ui/pagination'
import { docs } from '@/site/componentDocs'
import { ExtraDemo, EXTRA_IDS } from '@/site/DocDemosExtra'
import { ComponentDetail } from '@/site/ComponentDetail'
import { ComponentIcon } from '@/site/componentIcons'

const extraDocs = EXTRA_IDS.map((id) => docs.find((d) => d.id === id)!).filter(Boolean)

function Demo({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  const docId = id === 'cmp-buttons' ? 'button' : id.slice(4)
  return <section id={id} className="fp-demo">
    <header className="catalog-demo-heading"><h2><a href={`#/components/${docId}`}>{title}</a></h2>
      {note && <span className="fp-label">{note}</span>}
    </header>
    {children}
  </section>
}
function searchText(text: string) {
  return text.toLowerCase().replace(/[\s_-]+/g, '')
}

export default function ComponentsPage({ id }: { id: string | null }) {
  const { t, lang } = useI18n()
  const [query, setQuery] = useState('')
  const [sidebarQuery, setSidebarQuery] = useState('')
  const term = searchText(query)
  const matches = term ? docs.filter((doc) =>
    [doc.id, doc.title, doc.description, doc.descriptionEn, doc.category, doc.categoryEn, doc.usage.split('\n')[0]]
      .some((field) => field && searchText(field).includes(term))) : []
  const selected = docs.find(doc => doc.id === id)
  const overviewScroll = useRef(0)
  useLayoutEffect(() => {
    window.scrollTo(0, id ? 0 : overviewScroll.current)
  }, [id])
  const sidebarDocs = id && sidebarQuery ? docs.filter(doc => searchText(doc.title + doc.id).includes(searchText(sidebarQuery))) : docs
  const all = lang === 'zh' ? '全部组件' : 'All components'

  return (
    <div onClickCapture={event => {
      const link = (event.target as Element).closest('a')
      if (!id && link?.hash.startsWith('#/components/')) overviewScroll.current = window.scrollY
    }} className="fp-comp-layout" style={{ display: 'flex', gap: 'var(--fp-space-6)', alignItems: 'flex-start' }}>
      <aside className="fp-comp-aside" style={{
        width: 200, flexShrink: 0, position: 'sticky', top: 112,
      }}>
        <div className="fp-label" style={{ padding: 'var(--fp-space-2) var(--fp-space-3) var(--fp-space-3)' }}>{t('cmp.sidebar')}</div>
        {selected && <Input type="search" className="catalog-nav-search" aria-label={lang === 'zh' ? '筛选组件导航' : 'Filter component navigation'}
          placeholder={lang === 'zh' ? '搜索组件' : 'Find a component'} value={sidebarQuery} onChange={event => setSidebarQuery(event.target.value)} />}
        <SidebarItem active={!selected} icon={<LayoutGrid size={16} />} render={<a href="#/components" />}>{all}</SidebarItem>
        {sidebarDocs.map(doc => <SidebarItem key={doc.id} active={doc.id === id} icon={<ComponentIcon id={doc.id} />}
          render={<a href={`#/components/${doc.id}`} />}>{doc.title}</SidebarItem>)}
      </aside>

      <div style={{ flex: 1, minWidth: 0 }}>
        {selected ? <ComponentDetail key={selected.id} doc={selected} /> : <>
        <Kicker>{t('cmp.kicker')}</Kicker>
        <h1 style={{ fontSize: 'var(--fp-text-2xl)', fontWeight: 'var(--fp-weight-semibold)', letterSpacing: 'var(--fp-tracking-display)', margin: 'var(--fp-space-4) 0 var(--fp-space-3)' }}>
          {t('cmp.title')}
        </h1>
        <p style={{ fontSize: 'var(--fp-text-base)', color: 'var(--fp-muted)', maxWidth: 620, margin: '0 0 var(--fp-space-7)' }}>
          {t('cmp.intro')}
        </p>

        <Input type="search" leading={<Search size={16} />} aria-label={lang === 'zh' ? '搜索组件' : 'Search components'} placeholder={lang === 'zh' ? '搜索组件，例如「日期范围」或 Button' : 'Search components, e.g. date range or Button'} value={query} onChange={(event) => setQuery(event.target.value)} />
        {term ? (
          <section className="fp-component-results">
            <p role="status">{lang === 'zh' ? `找到 ${matches.length} 个组件` : `${matches.length} results`}</p>
            {matches.map((doc) => <a href={`#/components/${doc.id}`} key={doc.id}>
              <strong>{doc.title}</strong><span>{lang === 'zh' ? doc.description : doc.descriptionEn}</span>
            </a>)}
            {!matches.length && <Button variant="outline" onClick={() => setQuery('')}>{lang === 'zh' ? '清除筛选' : 'Clear filter'}</Button>}
          </section>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: 'var(--fp-space-8) var(--fp-space-7)', marginTop: 'var(--fp-space-6)' }}>

            <Demo id="cmp-buttons" title="Button" note="5 variants / 4 sizes">
              <div style={{ display: 'flex', gap: 'var(--fp-space-2)', flexWrap: 'wrap', alignItems: 'center' }}>
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button size="icon" aria-label="Search"><Search size={16} /></Button>
                <Button disabled>Disabled</Button>
              </div>
              <div data-demo="sizes" style={{ display: 'flex', gap: 'var(--fp-space-2)', flexWrap: 'wrap', alignItems: 'center', marginTop: 'var(--fp-space-4)' }}>
                <Button size="sm">Small 32</Button>
                <Button>Default 40</Button>
                <Button size="lg">Large 48</Button>
              </div>
            </Demo>

            <Demo id="cmp-badge" title="Badge" note="4 variants">
              <div style={{ display: 'flex', gap: 'var(--fp-space-2)', flexWrap: 'wrap' }}>
                <Badge>New</Badge><Badge variant="outline">On sale</Badge>
                <Badge variant="success">In stock</Badge><Badge variant="danger">Sold out</Badge>
              </div>
            </Demo>

            <Demo id="cmp-card" title="Card" note="one border">
              <Card>
                <CardHeader>
                  <div className="fp-label fp-num">304.492</div>
                  <CardTitle>Side table</CardTitle>
                  <CardDescription>Aluminium / 65 × 65 cm</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{
                    height: 110,
                    background: 'var(--fp-surface)',
                  }} />
                </CardContent>
                <CardFooter style={{ justifyContent: 'space-between' }}>
                  <strong style={{ fontSize: 'var(--fp-text-base)',}}>¥ 499</strong>
                  <Button size="sm">Add to cart <ShoppingBag size={16} /></Button>
                </CardFooter>
              </Card>
            </Demo>

            <Demo id="cmp-input" title="Input" note="manual form">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--fp-space-4)' }}>
                <div><Label>Room name</Label><Input placeholder="e.g. Living room" /></div>
                <div><Label>Dimensions (cm)</Label><Input placeholder="65 × 65" defaultValue="65 × 65" /></div>
              </div>
            </Demo>

            <Demo id="cmp-dialog" title="Dialog" note="portal + esc">
              <Dialog>
                <DialogTrigger>Open instructions</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <div className="fp-label">Step 03 / 08</div>
                    <DialogTitle>Confirm configuration</DialogTitle>
                    <DialogDescription>Use the included hex key. Turn the four bolts clockwise until snug.</DialogDescription>
                  </DialogHeader>
                  <div style={{
                    height: 130, background: 'var(--fp-surface)',
                  }} />
                  <DialogFooter>
                    <DialogClose>Back</DialogClose>
                    <DialogClose><Button size="sm">Next <Check size={16} /></Button></DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Demo>

            <Demo id="cmp-tabs" title="Tabs" note="three panels">
              <Tabs defaultValue="spec">
                <TabsList>
                  <TabsTrigger value="spec">Specs</TabsTrigger>
                  <TabsTrigger value="review">Reviews</TabsTrigger>
                  <TabsTrigger value="care">Care</TabsTrigger>
                </TabsList>
                <TabsContent value="spec">Solid wood frame with clear finish. 30 kg capacity.</TabsContent>
                <TabsContent value="review">"Ten minutes to assemble." — Verified buyer</TabsContent>
                <TabsContent value="care">Wipe with a clean soft cloth. Keep out of direct sunlight.</TabsContent>
              </Tabs>
            </Demo>

            <Demo id="cmp-sheet" title="Sheet" note="right drawer">
              <Sheet>
                <SheetTrigger>Cart (2)</SheetTrigger>
                <SheetContent title="Cart">
                  <div className="fp-label" style={{ marginBottom: 'var(--fp-space-3)' }}>2 items · 83.00</div>
                  {['Side table', 'Wool rug'].map((n) => (
                    <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--fp-space-3) 0', borderBottom: '1px solid var(--fp-line)', fontSize: 'var(--fp-text-xs)' }}>
                      <span>{n}</span><strong>¥ 499</strong>
                    </div>
                  ))}
                  <div style={{ marginTop: 'var(--fp-space-5)' }}><Button style={{ width: '100%' }}>Checkout</Button></div>
                </SheetContent>
              </Sheet>
            </Demo>

            <Demo id="cmp-dropdown-menu" title="Dropdown" note="click outside closes">
              <DropdownMenu>
                <DropdownMenuTrigger>Categories</DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Living room <span className="fp-label">01</span></DropdownMenuItem>
                  <DropdownMenuItem>Bedroom <span className="fp-label">02</span></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Office <span className="fp-label">03</span></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </Demo>

            <Demo id="cmp-table" title="Table" note="manual data">
              <Table>
                <TableCaption>Item list</TableCaption>
                <TableHeader>
                  <TableRow><TableHead>Item</TableHead><TableHead>Qty</TableHead><TableHead>Status</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow><TableCell>Monitor</TableCell><TableCell>1</TableCell><TableCell><Badge variant="outline">Done</Badge></TableCell></TableRow>
                  <TableRow><TableCell>Keyboard</TableCell><TableCell>4</TableCell><TableCell><Badge variant="default">In progress</Badge></TableCell></TableRow>
                  <TableRow><TableCell>Hex key</TableCell><TableCell>1</TableCell><TableCell><Badge variant="success">In stock</Badge></TableCell></TableRow>
                </TableBody>
              </Table>
            </Demo>

            <Demo id="cmp-breadcrumb" title="Breadcrumb" note="hierarchy">
              <Breadcrumb>
                <BreadcrumbItem><BreadcrumbLink>Home</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink>Bedroom</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbCurrent>Beds & mattresses</BreadcrumbCurrent></BreadcrumbItem>
              </Breadcrumb>
            </Demo>

            <Demo id="cmp-image" title="Image" note="4 ratios + fallback">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--fp-space-2)' }}>
                <Image ratio="square" alt="Square" />
                <Image ratio="4:3" alt="4:3" />
                <Image ratio="3:4" alt="3:4" />
              </div>
            </Demo>

            <Demo id="cmp-avatar" title="Avatar" note="3 sizes + initials">
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--fp-space-3)' }}>
                <Avatar size="sm" name="Li" />
                <Avatar size="md" name="Ming Wang" />
                <Avatar size="lg" name="Anna" />
                <span style={{ fontSize: 'var(--fp-text-xs)', color: 'var(--fp-muted)' }}>Team members</span>
              </div>
            </Demo>

            <Demo id="cmp-empty" title="Empty" note="no results">
              <Empty
                title="No results found"
                description="Try another category or adjust your filters."
                action={<Button size="sm">Clear filters</Button>}
              />
            </Demo>

            <Demo id="cmp-steps" title="Steps" note="task flow">
              <Steps
                current={1}
                steps={[
                  { title: 'Create project', description: 'Enter project details' },
                  { title: 'Configure', description: 'Set core parameters with the hex key' },
                  { title: 'Publish', description: 'Align the pilot holes, then fasten' },
                  { title: 'Done', description: 'Put the side table in your favourite corner' },
                ]}
              />
            </Demo>

            <Demo id="cmp-select" title="Select" note="custom listbox">
              <div style={{ display: 'flex', gap: 'var(--fp-space-3)', flexWrap: 'wrap' }}>
                <Select
                  options={[
                    { value: 'living', label: 'Living room' },
                    { value: 'bedroom', label: 'Bedroom' },
                    { value: 'kitchen', label: 'Kitchen' },
                    { value: 'office', label: 'Office' },
                  ]}
                  defaultValue="living"
                  aria-label="Room"
                />
                <Select options={[{ value: 'a', label: 'A' }]} placeholder="Select a room" aria-label="Choose a room" />
              </div>
            </Demo>

            <Demo id="cmp-checkbox" title="Checkbox" note="controlled state">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--fp-space-4)' }}>
                <Checkbox defaultChecked label="Sofa" />
                <Checkbox label="Table" />
                <Checkbox indeterminate label="Rug" />
                <Checkbox disabled defaultChecked label="Archived" />
              </div>
            </Demo>

            <Demo id="cmp-radio" title="Radio" note="single choice">
              <RadioGroup
                defaultValue="standard"
                options={[
                  { value: 'standard', label: 'Standard (3–5 days)' },
                  { value: 'express', label: 'Express (next day)' },
                  { value: 'pickup', label: 'Store pickup', disabled: true },
                ]}
              />
            </Demo>

            <Demo id="cmp-switch" title="Switch" note="toggle">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--fp-space-5)' }}>
                <Switch defaultChecked label="New arrivals" />
                <Switch label="Price alerts" />
                <Switch disabled label="Locked" />
              </div>
            </Demo>

            <Demo id="cmp-alert" title="Alert" note="4 variants">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--fp-space-3)' }}>
                <Alert variant="info" title="Delivery">Your order arrives Nov 20.</Alert>
                <Alert variant="success" title="Added to cart">Side table added.</Alert>
                <Alert variant="warning" title="Low stock">Only 3 left.</Alert>
                <Alert variant="error" title="Address missing" onClose={() => {}}>Add a shipping address to continue.</Alert>
              </div>
            </Demo>

            <Demo id="cmp-skeleton" title="Skeleton" note="loading shapes">
              <div style={{ display: 'flex', gap: 'var(--fp-space-4)', alignItems: 'flex-start' }}>
                <Skeleton circle width={44} height={44} />
                <div style={{ flex: 1 }}><SkeletonText lines={3} /></div>
              </div>
            </Demo>

            <Demo id="cmp-tooltip" title="Tooltip" note="hover / focus">
              <div style={{ display: 'flex', gap: 'var(--fp-space-5)' }}>
                <Tooltip content="Tooltip on top">
                  <Button size="sm" variant="outline">Top tooltip</Button>
                </Tooltip>
                <Tooltip content="Tooltip on bottom" side="bottom">
                  <Button size="sm" variant="outline">Bottom tooltip</Button>
                </Tooltip>
              </div>
            </Demo>

            <Demo id="cmp-progress" title="Progress" note="3 sizes">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--fp-space-4)' }}>
                <Progress value={64} label="Task progress" showValue />
                <Progress value={30} size="sm" aria-label="Upload" />
                <Progress value={90} size="lg" showValue aria-label="Storage used" />
              </div>
            </Demo>

            <Demo id="cmp-popover" title="Popover" note="click outside closes">
              <Popover>
                <PopoverTrigger>Delivery details</PopoverTrigger>
                <PopoverContent title="Estimated delivery">
                  Your order arrives Nov 20. The courier will text you before dispatch.
                </PopoverContent>
              </Popover>
            </Demo>

            <Demo id="cmp-segmented" title="Segmented" note="single choice">
              <Segmented
                defaultValue="week"
                options={[{ value: 'day', label: 'D' }, { value: 'week', label: 'W' }, { value: 'month', label: 'M' }, { value: 'year', label: 'Y', disabled: true }]}
              />
            </Demo>

            <Demo id="cmp-divider" title="Divider" note="horizontal / vertical">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--fp-space-4)' }}>
                <Divider />
                <Divider label="or pick a room" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--fp-space-3)', fontSize: 'var(--fp-text-xs)' }}>
                  <span>Living room</span><Divider orientation="vertical" /><span>Bedroom</span><Divider orientation="vertical" /><span>Kitchen</span>
                </div>
              </div>
            </Demo>

            <Demo id="cmp-statistic" title="Statistic" note="metric">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--fp-space-4)' }}>
                <Statistic label="Orders" value="1,472" trend={{ value: 12.4 }} hint="vs last month" />
                <Statistic label="Avg. order" value="899" prefix="¥" hint="this quarter" />
              </div>
            </Demo>

            <Demo id="cmp-collapse" title="Collapse" note="accordion">
              <Collapse defaultActive={['ship']} items={[
                { key: 'ship', title: 'Delivery & pickup', children: 'Free shipping over ¥199. You can also pick up at a nearby store.' },
                { key: 'return', title: 'Returns policy', children: 'Return or exchange within 365 days. Keep the receipt and original packaging.' },
                { key: 'pay', title: 'Payment methods', children: 'Alipay, WeChat Pay and bank cards accepted.' },
              ]} />
            </Demo>

            <Demo id="cmp-pagination" title="Pagination" note="with ellipsis">
              <Pagination total={96} pageSize={10} defaultValue={4} />
            </Demo>

            <Demo id="cmp-masonry" title="Masonry" note="shortest-column · responsive">
              <div style={{ width: '100%' }}>
                <Masonry
                  columns={{ xs: 1, sm: 2, md: 3 }}
                  gutter={10}
                  items={[96, 64, 132, 76, 108, 88, 120, 70].map((h, i) => ({ key: i, height: h }))}
                  itemRender={({ height }) => (
                    <div style={{ height, background: 'var(--fp-surface)', display: 'grid', placeItems: 'center', fontSize: 'var(--fp-text-xs)', color: 'var(--fp-muted)' }}>{height}</div>
                  )}
                />
              </div>
            </Demo>

            {extraDocs.map((d) => (
              <Demo key={d.id} id={`cmp-${d.id}`} title={d.title} note={lang === 'zh' ? d.category : d.categoryEn}>
                <div style={{ display: 'flex', justifyContent: 'center' }}><ExtraDemo id={d.id} /></div>
              </Demo>
            ))}
          </div>
        )}
        </>}
      </div>
    </div>
  )
}
