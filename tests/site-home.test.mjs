import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const dist = join(root, 'docs', '.vitepress', 'dist')

function page(path) {
  return readFileSync(join(dist, path), 'utf8')
}

function navigation(html) {
  const match = html.match(
    /<nav[^>]*class="VPNavBarMenu menu"[^>]*>([\s\S]*?)<\/nav>/,
  )
  assert.ok(match, 'the main navigation should be rendered')
  return match[1]
}

test('the rendered navigation exposes only the four public sections', () => {
  const nav = navigation(page('index.html'))

  assert.equal((nav.match(/VPNavBarMenuLink/g) ?? []).length, 4)
  for (const [text, link] of [
    ['首页', '/'],
    ['项目', '/projects/'],
    ['探索日志', '/blog/'],
    ['关于', '/about/'],
  ]) {
    assert.ok(nav.includes(`href="${link}"`), `navigation should link to ${link}`)
    assert.ok(nav.includes(`>${text}</span>`), `navigation should include ${text}`)
  }
  for (const oldLabel of ['设计', '功能', '迭代计划']) {
    assert.ok(!nav.includes(`>${oldLabel}</span>`), `${oldLabel} should leave the navigation`)
  }
})

test('the home page identifies planning and the active IMS PoC', () => {
  const home = page('index.html')

  assert.match(home, /规划中/)
  assert.match(home, /PoC · 进行中/)
  assert.match(home, /href="\/projects\/ims\/"/)
  assert.match(home, /href="\/about\/"/)
})

test('the home page is a focused layout without decorative background or feature cards', () => {
  const home = page('index.html')

  assert.doesNotMatch(home, /vp-home-particles/, 'no particle background on the home page')
  assert.doesNotMatch(home, /VPFeature/, 'no feature cards on the home page')
  assert.match(home, /class="VPHero VPHomeHero"/, 'the home page still opens with a hero')
  assert.match(home, /class="home-sections"/, 'the home page keeps a simple content column')
})

test('the home journal section is a rendered list with an all-journal link', () => {
  const home = page('index.html')
  const match = home.match(
    /<section class="home-journal"[^>]*>([\s\S]*?)<\/section>/,
  )

  assert.ok(match, 'the home journal section should be rendered')
  const section = match[1]
  const postCount = (section.match(/<article class="blog-post"/g) ?? []).length
  assert.ok(postCount > 0 && postCount <= 3, 'home should show at most three posts')
  assert.match(section, /href="\/blog\/"/)
  assert.doesNotMatch(section, /&lt;BlogList/)
})

test('limitItems returns only the requested number of latest posts', async () => {
  const { limitItems } = await import(
    '../docs/.vitepress/theme/limitItems.ts'
  )
  const posts = ['newest', 'second', 'third', 'oldest']

  assert.deepEqual(limitItems(posts, 3), ['newest', 'second', 'third'])
  assert.deepEqual(limitItems(posts, 2), ['newest', 'second'])
})

test('limitItems keeps the complete list when no positive limit is supplied', async () => {
  const { limitItems } = await import(
    '../docs/.vitepress/theme/limitItems.ts'
  )
  const posts = ['newest', 'second', 'third', 'oldest']

  assert.deepEqual(limitItems(posts), posts)
  assert.deepEqual(limitItems(posts, 0), posts)
  assert.deepEqual(limitItems(posts, -1), posts)
  assert.deepEqual(limitItems([], 3), [])
})
