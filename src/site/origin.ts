// Where the site and its shadcn registry are published. Keep in step with FLATPACK_ORIGIN in
// scripts/build-registry.mjs and scripts/build-llms.mjs.
import { version } from '../../package.json'

export const REGISTRY_ORIGIN = `https://iamwilllee.github.io/flatpack/v/${version}`
export const REPO_URL = 'https://github.com/iamwilllee/flatpack'
