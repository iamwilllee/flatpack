export function selectSamples(zh: boolean) {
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
    field: label, options, value,
    code: `import { Select } from "@/components/ui/select"\n\n<div style={{ width: 240, maxWidth: "100%", display: "grid", gap: 8 }}>\n  <label htmlFor="preset">${label}</label>\n  <Select id="preset" defaultValue="${value}" options={${JSON.stringify(options, null, 2)}} />\n</div>` }
  })
}

export function buttonSamples(zh: boolean) {
  const save = zh ? '保存草稿' : 'Save draft'
  const search = zh ? '搜索' : 'Search'
  const prefix = 'import { Button } from "@/components/ui/button"\n'
  return [
    { label: zh ? '主要操作' : 'Primary action', text: save, code: prefix + `\n<Button>${save}</Button>` },
    { label: zh ? '图标按钮' : 'Icon button', text: search, icon: true,
      code: prefix + `import { Search } from "lucide-react"\n\n<Button size="icon" aria-label="${search}"><Search size={16} /></Button>` },
    { label: zh ? '禁用状态' : 'Disabled', text: save, disabled: true, code: prefix + `\n<Button disabled>${save}</Button>` },
  ]
}
