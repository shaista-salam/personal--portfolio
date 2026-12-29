import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { env } from 'node:process'
import { build } from 'vite'

env.NODE_ENV = 'production'
const { createElement, StrictMode } = await import('react')
const { renderToString } = await import('react-dom/server')

const file = resolve('dist/index.html')
const template = await readFile(file, 'utf8')
const emptyRoot = /<div\s+id=["']root["']>\s*<\/div>/
if (!emptyRoot.test(template)) throw new Error('Expected an empty #root in dist/index.html')

// Keep the temporary server bundle outside the published directory.
const temp = await mkdtemp(resolve('node_modules/.portfolio-ssg-'))
try {
  await build({
    build: {
      ssr: 'src/App.jsx',
      outDir: temp,
      copyPublicDir: false,
      rolldownOptions: { output: { entryFileNames: 'app.mjs' } }
    }
  })
  const { default: App } = await import(pathToFileURL(resolve(temp, 'app.mjs')).href)
  let markup = renderToString(createElement(StrictMode, null, createElement(App)))
  // Keep the existing responsive hero preload when React also emits it.
  if (/<link\b(?=[^>]*rel="preload")(?=[^>]*imagesrcset="[^"]*Profile-480\.webp)[^>]*>/i.test(template)) {
    markup = markup.replace(/<link\b(?=[^>]*rel="preload")(?=[^>]*imagesrcset="[^"]*Profile-480\.webp)[^>]*>/i, '')
  }
  // Motion writes its initial opacity into HTML. Show content without JS.
  const fallback = '<noscript><style>#root [style*="opacity:0"]{opacity:1!important;transform:none!important}</style></noscript>'
  const html = template.replace(emptyRoot, () => fallback + '<div id="root">' + markup + '</div>')
  const headings = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? []
  if (headings.length !== 1 || !/Shaista\s*Salam/i.test(headings[0].replace(/<[^>]*>/g, ' '))) {
    throw new Error('Expected one H1 containing Shaista Salam. Found ' + headings.length + ' H1 elements.')
  }
  await writeFile(file, html)
  globalThis.console.log('Prerendered dist/index.html with one H1 for Shaista Salam.')
} finally {
  await rm(temp, { recursive: true, force: true })
}
