<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { data as posts } from './posts.data'
import { limitItems } from './limitItems'

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 0 })
const visiblePosts = computed(() => limitItems(posts, props.limit))
const router = useRouter()

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function navigate(url: string) {
  router.go(withBase(url))
}
</script>

<template>
  <div class="blog-list">
    <p v-if="visiblePosts.length === 0" class="no-posts">暂无文章</p>
    <article
      v-for="post in visiblePosts"
      :key="post.url"
      class="blog-post"
      @click="navigate(post.url)"
    >
      <time class="post-date">{{ formatDate(post.frontmatter.date) }}</time>
      <h2 class="post-title">
        <a :href="withBase(post.url)" @click.stop>{{ post.frontmatter.title }}</a>
      </h2>
      <p v-if="post.frontmatter.description" class="post-description">
        {{ post.frontmatter.description }}
      </p>
      <div v-if="post.frontmatter.tags?.length" class="post-tags">
        <span v-for="tag in post.frontmatter.tags" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>
    </article>
  </div>
</template>

<style scoped>
.blog-list {
  max-width: 720px;
  margin: 0 auto;
  padding: 0;
}

.blog-post {
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
  cursor: pointer;
}

.blog-post:first-child {
  padding-top: 0;
}

.blog-post:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.post-date {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--vp-c-text-2);
  font-size: 0.8125rem;
  letter-spacing: 0.04em;
}

/* 文章标题是 h2，需要覆盖 .vp-doc h2 的分隔线和上边距 */
.post-title {
  margin: 0 0 0.35rem;
  padding: 0;
  border-top: 0;
  font-family: var(--vp-font-family-serif);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0;
}

.post-title a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.post-title a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.post-description {
  margin: 0 0 0.6rem;
  color: var(--vp-c-text-2);
  font-size: 0.9375rem;
  line-height: 1.8;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0 0.45rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 2px;
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  line-height: 1.7;
}

.no-posts {
  padding: 3rem 0;
  color: var(--vp-c-text-2);
  text-align: center;
}
</style>
