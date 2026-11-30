import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import { FlatCompat } from '@eslint/eslintrc'

/** ESLint 9 flat config (replaces `next lint`, which Next.js 16 removes). */
const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) })

const config = [{ ignores: ['.next/**', 'node_modules/**', 'public/**', 'docs/**', 'next-env.d.ts'] }, ...compat.extends('next/core-web-vitals', 'next/typescript')]

export default config
