import DefaultTheme from 'vitepress/theme-without-fonts'
import BlogList from './BlogList.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BlogList', BlogList)
  },
}
