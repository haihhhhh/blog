import type { Config } from '@docusaurus/types'
const config: Config = {
  title: '博客模板', url: 'https://example.com', baseUrl: '/',
  onBrokenLinks: 'throw', onBrokenMarkdownLinks: 'warn',
  i18n: {defaultLocale:'zh-CN', locales:['zh-CN','en']},
  themeConfig: {
    navbar: { title: '博客模板', items: [
      {label:'博客',to:'/blog'}, {label:'项目',to:'/project'},
      {label:'笔记',to:'/docs/skill'}, {label:'解决方案',to:'/docs/solution'}
    ]},
    footer: {style:'dark', links:[{title:'更多', items:[{label:'关于',to:'/about'}]}]}
  },
  presets: [['classic',{ blog:false, docs:{sidebarPath:'./sidebars.ts'}, theme:{customCss:'./src/css/custom.scss'} }]],
  plugins: ['docusaurus-plugin-sass','@docusaurus/plugin-ideal-image',['./src/plugin/plugin-content-blog',{path:'blog'}]],
}
export default config
