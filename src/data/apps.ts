// 主页应用列表。买了域名后只改这里的 url 即可。
// 以 / 开头的是站内页面，其余是外部站点。
export interface AppEntry {
  name: string;
  emoji: string;
  url: string;
  description: string;
}

export const OTOGE_URL = 'https://searchall.vercel.app'
export const TOOLS_URL = 'https://mmhyw.vercel.app'

export const APPS: AppEntry[] = [
  { name: '音游站', emoji: '🎵', url: OTOGE_URL, description: '收藏品查询、B50 出图与能力分析、定数表、卡面工具' },
  { name: '学习工具', emoji: '🔧', url: TOOLS_URL, description: '积分练习、控制系统、光学、卡诺图等课程小工具' },
  { name: '博客', emoji: '📑', url: 'https://blog-three-virid-41.vercel.app', description: '个人博客，不定期更新' },
  { name: '赞助我……', emoji: '🥺', url: '/sponsor', description: '支持开发者' },
];
