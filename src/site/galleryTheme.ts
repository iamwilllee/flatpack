import { THEMES } from '@/lib/preset'

// Existing gallery links may include a theme chosen before the picker moved to Create.
export function sharedGalleryTheme() {
  const value = new URLSearchParams(window.location.hash.split('?')[1]).get('theme')
  return THEMES.some((theme) => theme.value === value) ? value : undefined
}
