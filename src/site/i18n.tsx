import * as React from 'react'
import { docs } from '@/site/componentDocs'

// The component count comes from the docs, so the site never states a stale number.
const N = docs.length

export type Lang = 'zh' | 'en'

type Entry = { zh: string; en: string }

const dict = {
  // nav
  'nav.docs': { zh: '文档', en: 'Docs' },
  'nav.components': { zh: '组件', en: 'Components' },
  'nav.blocks': { zh: '区块', en: 'Blocks' },
  'nav.create': { zh: '主题工坊', en: 'Create' },
  'nav.templates': { zh: '模板', en: 'Templates' },
  'nav.search': { zh: '搜索文档', en: 'Search docs' },
  'nav.started': { zh: '开始安装', en: 'Start installing' },
  'nav.theme': { zh: '切换明暗模式', en: 'Toggle light or dark mode' },
  'nav.repo': { zh: '源码仓库', en: 'Source repository' },

  // home
  'home.title': { zh: '可按需安装的 React 组件库', en: 'React components you can make your own.' },
  'home.sub': { zh: '用 shadcn CLI 把组件源码装进项目，按需修改。从一个按钮开始，也可以直接用现成的登录表单或后台模板。', en: 'Install the source with the shadcn CLI and edit it in your project. Start with a button, a login form, or a complete dashboard.' },
  'home.catalog': { zh: '组件库目录', en: 'Library catalog' },
  'home.componentsDesc': { zh: '按钮、日期选择器、数据表格', en: 'Buttons, date pickers and data tables' },
  'home.blocksDesc': { zh: '登录表单、订单列表、聊天面板', en: 'Login forms, order lists and chat panels' },
  'home.templatesDesc': { zh: '品牌官网、电商商店、后台控制台', en: 'Brand sites, storefronts and dashboards' },
  'home.themeTitle': { zh: '一套组件，六种主题', en: 'One library, six themes.' },
  'home.themeDesc': { zh: '进入主题工坊可以比较六种风格，调整字体、间距和圆角。', en: 'Compare all six styles and adjust type, spacing and corners in Create.' },
  'home.viewComponents': { zh: '浏览组件', en: 'View Components' },
  'home.tune': { zh: '试试六种主题', en: 'Explore six themes' },
  'home.kicker': { zh: '看的方，用的圆 · 黑白 · 留白', en: 'Square to read, round to touch · Black and white · Whitespace' },
  'home.showcase': { zh: '组件', en: 'Components' },
  'home.showcaseTitle': { zh: '交互示例 · 材质选择', en: 'Live block · Material selector' },
  'home.showcaseDesc': { zh: '下面每一块都是真实组件。卡片只有一层 1px 边框，强调只有墨色一种。', en: 'Every piece below is a real component. Cards have a single 1px border, and ink is the only emphasis.' },
  'home.orders': { zh: '本月订单', en: 'Orders this month' },
  'home.vsLast': { zh: '对比上月', en: 'vs last month' },
  'home.product': { zh: '扶手椅', en: 'Armchair' },
  'home.productMeta': { zh: '棉麻面料 · 68 × 72 cm', en: 'Linen upholstery · 68 × 72 cm' },
  'home.principles': { zh: '三条原则', en: 'Three rules' },
  'docs.shapeQuestions': { zh: '给新组件选形状，依次问', en: 'Choosing the shape of a new component, ask in order' },
  'docs.shapeExceptions': { zh: '例外', en: 'Exceptions' },
  'home.taskProgress': { zh: '任务进度', en: 'Task progress' },
  'home.stockAlert': { zh: '库存提醒', en: 'Stock alerts' },
  'home.newBadge': { zh: '新品', en: 'New' },
  'home.add': { zh: '加入', en: 'Add' },
  'home.created': { zh: '创建项目', en: 'Create project' },
  'home.configure': { zh: '配置参数', en: 'Configure' },
  'home.publish': { zh: '发布上线', en: 'Publish' },
  'home.createdDesc': { zh: '填写项目基本信息', en: 'Enter project details' },
  'home.configureDesc': { zh: '设置核心参数', en: 'Set core parameters' },
  'home.publishDesc': { zh: '确认并保存', en: 'Confirm and save' },
  'home.delivery': { zh: '配送服务', en: 'Delivery' },
  'home.deliveryDesc': { zh: '送到你家门口', en: 'Straight to your door' },
  'home.setup': { zh: '安装服务', en: 'Setup' },
  'home.setupDesc': { zh: '上门帮你装好', en: 'Installed on site' },
  'home.advice': { zh: '咨询服务', en: 'Consultation' },
  'home.adviceDesc': { zh: '专业规划空间', en: 'Plan your space' },
  'home.searchProducts': { zh: '搜索商品…', en: 'Search products…' },
  'home.compCount': { zh: `${N} 个组件`, en: `${N} components` },

  // components page
  'cmp.kicker': { zh: '组件库', en: 'Component library' },
  'cmp.title': { zh: `${N} 个组件`, en: `${N} components` },
  'cmp.intro': {
    zh: '按用途分组：通用、布局、导航、数据录入、数据展示、反馈和 AI。全部通过 data-slot 换肤。',
    en: 'Grouped by use: general, layout, navigation, data entry, data display, feedback and AI. All themed through data-slot.',
  },
  'cmp.sidebar': { zh: `组件 · ${N}`, en: `Components · ${N}` },
  'cmp.viewCode': { zh: '查看代码', en: 'View code' },
  'cmp.hideCode': { zh: '隐藏代码', en: 'Hide code' },
  'cmp.copy': { zh: '复制', en: 'Copy' },
  'cmp.footerA': { zh: `Flatpack UI · ${N} 个组件`, en: `Flatpack UI · ${N} components` },
  'cmp.footerB': { zh: '换掉一个 CSS，换掉整套系统', en: 'Swap one CSS file, swap the system' },

  // docs page
  'docs.kicker': { zh: '文档', en: 'Documentation' },
  'docs.title': { zh: '开始使用', en: 'Get started' },
  'docs.intro': { zh: '在已配置 shadcn CLI 的 React 19、Tailwind CSS 4 和 TypeScript 项目中，安装并试用第一个按钮。', en: 'Install your first button in a React 19, Tailwind CSS 4 and TypeScript project configured for the shadcn CLI.' },
  'docs.componentsCard': { zh: '组件文档', en: 'Component docs' },
  'docs.componentsCardDesc': {
    zh: `${N} 个组件，每个都有完整用法、变体示例与 API 参数表`,
    en: `${N} components, each with usage, variant examples and an API table`,
  },
  'docs.overview': { zh: '组件总览', en: 'Overview' },
  'docs.stackTitle': { zh: '技术栈', en: 'Technology stack' },
  'docs.stackDesc': {
    zh: 'Flatpack UI 构建在以下基础之上。用 shadcn CLI 安装，组件源码会复制到你的项目里，归你所有。',
    en: 'Flatpack UI is built on the following. You install it with the shadcn CLI, which copies the component source into your project for you to own.',
  },
  'docs.usageTitle': { zh: '安装第一个按钮', en: 'Install your first button' },
  'docs.usageDesc': { zh: '所有组件接受原生 props，换肤对使用方透明。', en: 'Every component accepts native props; theming is invisible to you.' },
  'docs.langTitle': { zh: '设计语言', en: 'Design language' },
  'docs.langDesc': { zh: '方向是简单、舒适、直接：内容是主角，界面本身几乎不出声。', en: 'The direction is simple, comfortable and direct: content leads and the interface stays quiet.' },
  'docs.colorsTitle': { zh: '颜色', en: 'Color' },
  'docs.colorsDesc': { zh: '一条 10 级中性灰阶，所有颜色都从里面取。下面是实际 token 值，来自 tokens/flatpack.tokens.json。', en: 'One 10-step neutral gray scale; every color comes from it. These are the live token values from tokens/flatpack.tokens.json.' },
  'docs.themeTitle': { zh: '主题切换', en: 'Theming' },
  'docs.figmaTitle': { zh: 'Figma 与 registry', en: 'Figma & registry' },
  'docs.figmaDesc': { zh: '用 Tokens Studio 插件把 flatpack-tokens.json 导入 Figma，同步颜色、字号、间距。这份文件和 flatpack.css 的 token 块由同一份 tokens/flatpack.tokens.json 生成。组件通过 shadcn registry 分发，每个组件在 public/r/ 下有独立 JSON。', en: 'Import flatpack-tokens.json into Figma with the Tokens Studio plugin to sync color, type and spacing. It is generated from the same tokens/flatpack.tokens.json as the token block in flatpack.css. Components ship through the shadcn registry, one JSON per component in public/r/.' },
  'docs.figmaDownload': { zh: '下载 Figma tokens', en: 'Download Figma tokens' },
  'docs.viewRegistry': { zh: '查看 registry.json', en: 'View registry.json' },
  'docs.registryDocs': { zh: 'shadcn registry 文档', en: 'shadcn registry docs' },
  'docs.light': { zh: '切到浅色', en: 'Switch to light' },
  'docs.dark': { zh: '切到深色', en: 'Switch to dark' },

  // component doc page
  'doc.home': { zh: '文档首页', en: 'Docs home' },
  'doc.installation': { zh: '安装', en: 'Installation' },
  'doc.usage': { zh: '使用', en: 'Usage' },
  'doc.api': { zh: 'API 参数', en: 'API Reference' },
  'doc.onThisPage': { zh: '本页目录', en: 'On This Page' },
  'doc.prev': { zh: '上一个', en: 'Previous' },
  'doc.next': { zh: '下一个', en: 'Next' },
  'doc.prop': { zh: '参数', en: 'Prop' },
  'doc.type': { zh: '类型', en: 'Type' },
  'doc.default': { zh: '默认', en: 'Default' },
  'doc.desc': { zh: '说明', en: 'Description' },
  'doc.apiDesc': { zh: '接受以下参数（复合组件为各子组件的合计）：', en: 'Accepts the following props (compound components list all parts):' },
  'doc.importFrom': { zh: '从以下路径导入组件：', en: 'Import the component from:' },

  // blocks page
  'theme.label': { zh: '主题', en: 'Theme' },
  'blocks.kicker': { zh: '完整页面', en: 'Full screens' },
  'blocks.title': { zh: '区块', en: 'Blocks' },
  'blocks.desc': { zh: '全部用 Flatpack UI 组件拼成的完整页面。看效果、读代码，然后复制过去改成你自己的。', en: 'Whole screens composed entirely from Flatpack UI components. Look, read, then copy and make them yours.' },
  'blocks.preview': { zh: '预览', en: 'Preview' },
  'blocks.code': { zh: '代码', en: 'Code' },
  'blocks.fullscreen': { zh: '全屏查看', en: 'Fullscreen' },
  'blocks.close': { zh: '关闭', en: 'Close' },
  'blocks.all': { zh: '全部', en: 'All' },

  // create page
  'create.themes': { zh: '主题', en: 'Themes' },
  'create.adjustments': { zh: '微调', en: 'Adjustments' },
  'create.title': { zh: '主题工坊', en: 'Create' },
  'create.sub': { zh: '只开放不破坏三条原则的设置', en: 'Only settings that keep the three rules' },
  'create.reset': { zh: '重置', en: 'Reset' },
  'create.copied': { zh: '已复制', en: 'Copied' },
  'create.preset': { zh: '预设', en: 'Preset' },
  'create.custom': { zh: '自定义', en: 'Custom' },
  'create.mode': { zh: '模式', en: 'Mode' },
  'create.modeSystem': { zh: '跟随系统', en: 'System' },
  'create.modeLight': { zh: '浅色', en: 'Light' },
  'create.modeDark': { zh: '深色', en: 'Dark' },
  'create.optional': { zh: '可选', en: 'Optional' },
  'create.code': { zh: '预设码', en: 'Preset code' },
  'create.codePlaceholder': { zh: '粘贴预设码，如 fp1-c-i-s-15-6-2-n', en: 'Paste a code, e.g. fp1-c-i-s-15-6-2-n' },
  'create.apply': { zh: '应用', en: 'Apply' },
  'create.codeInvalid': { zh: '预设码无效', en: 'Invalid preset code' },
  'create.share': { zh: '复制分享链接', en: 'Copy share link' },
  'create.export': { zh: '导出', en: 'Export' },
  'create.exportDesc': { zh: '把 overrides.json 放进 tokens/，或直接运行下面的命令，CSS、Figma 和文档会一起更新。', en: 'Put overrides.json in tokens/, or run the command below; CSS, Figma and docs update together.' },
  'create.locked': { zh: '不开放：圆角的中间值、单独的强调色、阴影、模糊、厚度。形状只在胶囊和直角之间切换；强调色和内容面圆角只能随主题整体更换。', en: 'Not tunable: in-between radii, a standalone accent color, shadow, blur, thickness. Shape only switches between pill and square; accent color and surface radius change only with a theme.' },
  'create.previewTitle': { zh: '实时预览', en: 'Live preview' },
  'create.previewDesc': { zh: '切换主题会显示对应的场景。固定当前场景，可在同一页比较不同主题。', en: 'Each theme opens its own scene. Pin a scene to compare themes on the same page.' },
  'create.screenMaterials': { zh: '材质与规格', en: 'Materials' },
  'create.screenType': { zh: '字体样张', en: 'Type specimen' },

  // templates
  'tpl.kicker': { zh: '可以操作的整站', en: 'Live site examples' },
  'tpl.title': { zh: '模板', en: 'Templates' },
  'tpl.desc': {
    zh: '三个完整的站点，全部用 Flatpack UI 组件搭成。切换类型、点导航、填表单、加购物车，每一步都能真的操作。',
    en: 'Three complete sites built from Flatpack UI components. Switch types, use the nav, fill in forms and add to the cart: every step really works.',
  },
  'tpl.corporate': { zh: '官网', en: 'Corporate' },
  'tpl.commerce': { zh: '电商', en: 'Commerce' },
  'tpl.admin': { zh: '后台', en: 'Dashboard' },
  'tpl.reset': { zh: '重置', en: 'Reset' },
  'tpl.fullscreen': { zh: '全屏预览', en: 'Fullscreen' },
  'tpl.close': { zh: '关闭', en: 'Close' },

  // app footer
  'app.changelog': { zh: '更新日志', en: 'Changelog' },
  'app.footerA': { zh: 'Flatpack UI · 看的方，用的圆 · 黑白 · 留白', en: 'Flatpack UI · Square to read, round to touch · Black and white · Whitespace' },
  'app.footerB': { zh: `${N} 个组件 · 浅色与深色 · 1 个 CSS 文件`, en: `${N} components · light and dark · 1 CSS file` },
} satisfies Record<string, Entry>

export type TKey = keyof typeof dict

const LangContext = React.createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem('fp-lang')
    if (saved === 'zh' || saved === 'en') return saved
  } catch { /* Storage may be blocked even when the browser language is available. */ }
  return navigator.language?.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>(detectLang)
  const setLang = React.useCallback((l: Lang) => {
    setLangState(l)
    try { window.localStorage.setItem('fp-lang', l) } catch { /* ignore */ }
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en'
  }, [])
  React.useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useI18n() {
  const { lang, setLang } = React.useContext(LangContext)
  const t = React.useCallback((key: TKey) => dict[key][lang], [lang])
  return { lang, setLang, t }
}