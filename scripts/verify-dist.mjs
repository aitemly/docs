import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const distRoot = process.argv[2]
  ? resolve(process.argv[2])
  : join(root, 'docs', '.vitepress', 'dist')

function dist(path) {
  return join(distRoot, path)
}

function read(path) {
  return readFileSync(dist(path), 'utf8')
}

const requiredFiles = [
  'index.html',
  'about/index.html',
  'projects/index.html',
  'projects/ims/index.html',
  'projects/ims/architecture.html',
  'blog/index.html',
  'blog/what-is-aitemly.html',
  'blog/why-agent-driven-architecture.html',
  'design/index.html',
  'guide/index.html',
  'roadmap/index.html',
  'CNAME',
]

for (const file of requiredFiles) {
  assert.ok(existsSync(dist(file)), `${file} missing from ${distRoot}`)
}

for (const [path, target] of new Map([
  ['design/index.html', '/about/'],
  ['guide/index.html', '/projects/ims/'],
  ['roadmap/index.html', '/projects/'],
])) {
  const html = read(path)
  assert.match(html, /http-equiv="refresh"/, `${path} should have a refresh meta tag`)
  assert.ok(html.includes(`content="0; url=${target}"`), `${path} should target ${target}`)
  assert.ok(html.includes(`href="${target}"`), `${path} should keep a plain link to ${target}`)
}

const home = read('index.html')
const ims = read('projects/ims/index.html')
const journal = read('blog/index.html')

assert.match(home, /规划中/)
assert.match(ims, /PoC · 进行中/)
assert.doesNotMatch(home, /&lt;BlogList/)
assert.doesNotMatch(home, /vp-home-particles/, 'the particle background should be removed')
assert.doesNotMatch(home, /VPFeature/, 'the feature cards should be removed')

for (const title of [
  'Aitemly 是什么，我为什么做它',
  '开篇：为什么选择 Agent 驱动的数据处理架构',
]) {
  assert.ok(journal.includes(title), `the complete journal should include ${title}`)
}

const homeJournal = home.match(
  /<section class="home-journal"[^>]*>([\s\S]*?)<\/section>/,
)
assert.ok(homeJournal, 'the home journal section should exist')
const homePostCount = (homeJournal[1].match(/<article class="blog-post"/g) ?? []).length
const journalPostCount = (journal.match(/<article class="blog-post"/g) ?? []).length
assert.ok(homePostCount > 0 && homePostCount <= 3, 'home should render one to three posts')
assert.ok(journalPostCount >= homePostCount, 'the complete journal must not apply the home limit')

const navigation = home.match(
  /<nav[^>]*class="VPNavBarMenu menu"[^>]*>([\s\S]*?)<\/nav>/,
)
assert.ok(navigation, 'the main navigation should exist')
assert.equal((navigation[1].match(/VPNavBarMenuLink/g) ?? []).length, 4)
for (const oldLabel of ['设计', '功能', '迭代计划']) {
  assert.ok(!navigation[1].includes(`>${oldLabel}</span>`), `${oldLabel} should leave the navigation`)
}

const assets = readdirSync(dist('assets')).filter((file) => file.endsWith('.css'))
assert.ok(assets.length > 0, 'at least one generated stylesheet should exist')
const styles = assets.map((file) => read(`assets/${file}`)).join('\n')

assert.match(styles, /@media[^{]*max-width:\s*768px/, 'mobile styles should be generated')
assert.ok(!styles.includes('.vp-home-particles'), 'particle styles should no longer be generated')

const eyebrowRule = styles.match(/\.home-eyebrow\{[^}]*\}/)
assert.ok(eyebrowRule, 'the home eyebrow style should be generated')
assert.match(
  eyebrowRule[0],
  /color:var\(--vp-c-text-2\)/,
  'small home labels should use the higher-contrast secondary text color',
)

// 纸质主题：无渐变装饰、无毛玻璃、无位移动画，且不再打包 Inter 字体
assert.match(styles, /--vp-font-family-serif:/, 'the serif heading font stack should be defined')
assert.match(styles, /--vp-c-bg:\s*#faf8f4/i, 'the paper background color should be applied')
assert.match(styles, /--vp-c-brand-1:\s*#8a3b22/i, 'the single accent color should be applied')
assert.ok(!styles.includes('backdrop-filter:blur(20px)'), 'no glassmorphism feature cards')
assert.ok(!styles.includes('radial-gradient'), 'no decorative radial gradients')
assert.ok(!styles.includes('font-family:Inter'), 'the bundled Inter webfonts should be dropped')

const woffFiles = readdirSync(dist('assets')).filter((file) => file.endsWith('.woff2'))
assert.equal(woffFiles.length, 0, 'no webfont files should be emitted')

console.log(`Static site checks passed: ${requiredFiles.length} required files, ${homePostCount} home posts, ${journalPostCount} journal posts.`)
