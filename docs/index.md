---
layout: home

hero:
  name: Aitemly
  text: 公开探索，长期构建
  tagline: 从具体问题出发，探索商品信息管理、Agent 与插件系统。Aitemly 目前仍在规划中，这里记录设想、实践与真实进展。
  actions:
    - theme: brand
      text: 查看项目
      link: /projects/
    - theme: alt
      text: 阅读探索日志
      link: /blog/
    - theme: alt
      text: 了解 Aitemly
      link: /about/
---

<div class="home-sections">
  <section class="home-section" aria-labelledby="current-project-title">
    <p class="home-eyebrow">当前项目</p>
    <div class="home-section-heading">
      <h2 id="current-project-title">IMS · 货品管理</h2>
      <span class="home-status">PoC · 进行中</span>
    </div>
    <p>一个独立的货品管理 PoC，包含 Electron 桌面应用与可选自建服务，用来验证结构化商品数据、批量工作流和本地/远端边界。</p>
    <p class="home-note">IMS 不是 Aitemly 的 MVP；Agent 编排、插件分发与多平台同步仍是需要分别验证的长期方向。</p>
    <a class="home-link" href="/projects/ims/">了解项目与验证边界 →</a>
  </section>

  <section class="home-journal" aria-labelledby="latest-journal-title">
    <div class="home-section-heading">
      <h2 id="latest-journal-title">最新探索日志</h2>
      <a class="home-link" href="/blog/">全部日志 →</a>
    </div>
    <BlogList :limit="3" />
  </section>
</div>
