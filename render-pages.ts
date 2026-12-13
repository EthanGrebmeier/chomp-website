import { readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import PrivacyPolicy from './src/PrivacyPolicy'
import Support from './src/Support'
import TermsOfService from './src/TermsOfService'

// These are document links from the app. Make their full text available
// immediately, even to readers that don't run the site's JavaScript.
const template = readFileSync('dist/index.html', 'utf8').replace(/<script\b[^>]*><\/script>/g, '')
const root = '<div id="root"></div>'
if (!template.includes(root) || !template.includes('rel="stylesheet"')) {
  throw new Error('Check the Vite page template before publishing')
}

for (const [path, title, Page] of [
  ['privacy', 'Privacy Policy', PrivacyPolicy],
  ['terms', 'Terms of Service', TermsOfService],
  ['support', 'Support', Support],
] as const) {
  const body = renderToStaticMarkup(createElement(Page))
  const html = template
    .replace('<title>Chomp</title>', `<title>${title} | Chomp</title>`)
    .replace(root, () => `<div id="root">${body}</div>`)
  writeFileSync(`dist/${path}.html`, html)
}
