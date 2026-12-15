// 主页应用列表。买了域名后只改这里的 url 即可。
// 以 / 开头的是站内页面，其余是外部站点。
export interface AppEntry {
  name: string;
  emoji: string;
  url: string;
  description: string;
}

export const APPS: AppEntry[] = [
  { name: '工具集', emoji: '🔧', url: 'https://mmhyw.vercel.app', description: '卡面预览、课程小工具等' },
  { name: '查询系统', emoji: '🔍', url: 'https://searchall.vercel.app', description: '查询音乐游戏歌曲与收藏品' },
  { name: '自由定数表', emoji: '📊', url: '/freedom-const', description: '自由的定数表生成' },
  { name: '博客', emoji: '📑', url: 'https://blog-three-virid-41.vercel.app', description: '个人博客，不定期更新' },
  { name: '赞助我……', emoji: '🥺', url: '/sponsor', description: '支持开发者' },
];
