export const scenes = {
  documentation: { zh: '组件文档', en: 'Component docs' },
  materials: { zh: '家具选品店', en: 'Furniture shop' },
  production: { zh: '生产调度台', en: 'Production board' },
  collection: { zh: '空间档案', en: 'Interior archive' },
  studio: { zh: '工作室预约', en: 'Studio booking' },
  exhibition: { zh: '展览日程', en: 'Exhibition programme' },
  journal: { zh: '独立刊物', en: 'Independent journal' },
  type: { zh: '字体样张与控件', en: 'Type specimen' },
  storefront: { zh: '商店首页', en: 'Storefront' },
  dashboard: { zh: '仪表盘', en: 'Dashboard' },
  assistant: { zh: 'AI 助手', en: 'AI assistant' },
  login: { zh: '登录', en: 'Login' },
  settings: { zh: '设置', en: 'Settings' },
}
export type Scene = keyof typeof scenes

const defaults: Record<string, Scene> = {
  flatpack: 'documentation', industrial: 'production',
  verdant: 'collection', cream: 'studio', bauhaus: 'exhibition', paperink: 'journal',
}
export const sceneForTheme = (theme: string): Scene => defaults[theme] ?? 'documentation'
