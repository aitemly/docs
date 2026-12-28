import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { before, test } from 'node:test'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const dist = join(root, 'docs', '.vitepress', 'dist')

before(() => {
  execFileSync('pnpm', ['run', 'docs:build'], {
    cwd: root,
    stdio: 'pipe',
  })
})

function page(path) {
  return readFileSync(join(dist, path), 'utf8')
}

function mainContent(path) {
  const match = page(path).match(/<main[^>]*>([\s\S]*?)<\/main>/)
  assert.ok(match, `${path} should have a main content element`)
  return match[1]
}

test('the public project and vision pages are generated', () => {
  for (const path of [
    'about/index.html',
    'projects/index.html',
    'projects/ims/index.html',
    'projects/ims/architecture.html',
  ]) {
    assert.ok(existsSync(join(dist, path)), `${path} should be generated`)
  }
})

test('IMS is presented as an active independent PoC with source links', () => {
  const html = page('projects/ims/index.html')

  assert.match(html, /PoC · 进行中/)
  assert.match(html, /不是 Aitemly 的 MVP/)
  assert.match(html, /href="https:\/\/github\.com\/aitemly\/ims-desktop"/)
  assert.match(html, /href="https:\/\/github\.com\/aitemly\/ims-service"/)
  assert.match(html, /远端撤销/)
  assert.match(html, /远端 Excel 导入/)
})

test('Aitemly and the project index keep vision and projects distinct', () => {
  assert.match(page('about/index.html'), /规划中/)

  const projects = page('projects/index.html')
  assert.match(projects, /独立/)
  assert.match(projects, /href="\/projects\/ims\/"/)
})

test('the IMS architecture page describes real boundaries and technologies', () => {
  const html = page('projects/ims/architecture.html')

  for (const text of [
    'Electron',
    'React',
    'TypeScript',
    'SQLite',
    'Laravel for Rust 0.4',
    'PostgreSQL 18',
    'Agent',
    '插件',
    '多平台同步',
    '实时同步',
  ]) {
    assert.ok(html.includes(text), `architecture page should include ${text}`)
  }
})

test('existing journal URLs and visible metadata remain intact', () => {
  const journal = page('blog/index.html')

  assert.match(journal, /探索日志/)
  assert.match(journal, /2026年9月6日/)
  assert.match(journal, /2026年4月2日/)
  assert.ok(existsSync(join(dist, 'blog', 'what-is-aitemly.html')))
  assert.ok(existsSync(join(dist, 'blog', 'why-agent-driven-architecture.html')))

  const article = mainContent('blog/what-is-aitemly.html')
  assert.match(article, /仍在规划中/)
  assert.doesNotMatch(article, /href="\/roadmap\/"/)
  assert.match(article, /href="\/projects\/"/)
})

test('legacy section indexes redirect to their replacements', () => {
  const redirects = new Map([
    ['design/index.html', '/about/'],
    ['guide/index.html', '/projects/ims/'],
    ['roadmap/index.html', '/projects/'],
  ])

  for (const [path, target] of redirects) {
    const html = page(path)
    assert.match(html, /http-equiv="refresh"/)
    assert.ok(
      html.includes(`content="0; url=${target}"`),
      `${path} should refresh to ${target}`,
    )
    assert.match(html, new RegExp(`href="${target}"`))
    assert.match(html, /页面已迁移/)
  }
})
