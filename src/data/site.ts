export const profile = {
  name: 'qizhenshuai',
  role: '全栈开发工程师',
  tagline: '写 Go，也写生活。',
  location: '山东 · 济南',
  current: 'Go + Java 开发',
  github: 'https://github.com/qizhenshuai',
  avatar: '/assets/img/avatar.jpg',
};

export const nav = [
  { id: 'about', label: '关于' },
  { id: 'stack', label: '技术栈' },
  { id: 'focus', label: '能力' },
  { id: 'journey', label: '时间线' },
  { id: 'contact', label: '联系' },
];

export const heroMeta = ['坐标 · 济南', 'Go + Java 开发', '开放交流'];

export const profileFacts = [
  { label: '经历', value: '北漂 11 年 · 大厂 6 年' },
  { label: '技术', value: 'React → Go / Java' },
  { label: '方向', value: '后端开发' },
];

export const aboutParagraphs = [
  '一个北漂了十一年的程序员。2015 年去北京，从前端做起，后来慢慢做到后端。靠着一路做事，在六年的大厂经历里和很多优秀的人并肩过。',
  '我的技术路线走得有点“杂”：从 React 起步，做过 React Native / Weex 跨端，写过 Node.js 服务端、Vue 和 Flutter，也用过 PHP、Lua 和 Python。用 Lua 做过 Nginx 定制化与海量请求处理，也在客户端环境里跑过 Lua 脚本、处理 IP 分散场景；现在日常用 Go 和 Java 做后端开发。比起“会多少”，我更在意把一件事做踏实。',
  '2026 年 7 月，我结束了十一年的北漂，回到济南，现在在本地一家公司写 Go + Java。换一座城市，继续认真写代码、过日子。',
];

export const aboutFacts = [
  { value: '11', suffix: '年', label: '北漂时光' },
  { value: '6', suffix: '年', label: '大厂经历' },
  { value: '10', suffix: '项', label: '技术栈' },
];

export const nowItems = [
  { label: '工作', text: '在济南一家公司写 Go + Java，日常与后端服务打交道。' },
  { label: '在做', text: '把后端做深，也持续维护这个个人网站。' },
  { label: '状态', text: '开放交流，欢迎聊技术、聊工作、聊济南生活。' },
];

export const stackNote = '从页面到服务端，再到脚本与 Nginx——多栈不是标签，是解决问题时多几种选择。';

export interface StackItem {
  name: string;
  icon: string;
  desc: string;
  badge?: string;
  featured?: boolean;
}

export interface StackGroup {
  key: 'frontend' | 'backend';
  title: string;
  en: string;
  desc: string;
  items: StackItem[];
}

export const stackGroups: StackGroup[] = [
  {
    key: 'frontend',
    title: '前端',
    en: 'FRONTEND',
    desc: '从页面到跨端，做过 Web 与多端界面。',
    items: [
      { name: 'React', icon: 'Re', desc: '前端起点，组件化与声明式 UI。' },
      { name: 'React Native / Weex', icon: 'RN', desc: '做过跨端，一套代码多端运行。' },
      { name: 'Vue', icon: 'Vu', desc: '生态成熟，项目里长期使用。' },
      { name: 'Flutter', icon: 'Fl', desc: 'Dart 与自绘 UI 的跨端方案。' },
    ],
  },
  {
    key: 'backend',
    title: '后端',
    en: 'BACKEND',
    desc: '从接口到服务，写过业务逻辑，也处理过海量请求。',
    items: [
      { name: 'Node.js', icon: 'No', desc: 'JS 走出浏览器，写过服务端。' },
      { name: 'PHP', icon: 'Ph', desc: '服务端开发的早期实践。' },
      { name: 'Lua', icon: 'Lu', desc: 'Nginx 定制化、海量请求处理；也在客户端环境运行 Lua 脚本，处理 IP 分散。' },
      { name: 'Python', icon: 'Py', desc: '自动化、工具与数据处理，写脚本省时间。' },
      { name: 'Go', icon: 'Go', desc: '当前主力：简单、直接、可靠，日常写服务与业务。', badge: '主力', featured: true },
      { name: 'Java', icon: 'Ja', desc: '与 Go 一起，支撑日常后端开发。', badge: '主力', featured: true },
    ],
  },
];

export interface FocusItem {
  icon: 'server' | 'devices' | 'terminal' | 'layers';
  title: string;
  desc: string;
  tags: string[];
}

export const focusItems: FocusItem[] = [
  {
    icon: 'server',
    title: '后端开发',
    desc: '用 Go 和 Java 写服务、理数据，关注接口设计与稳定运行。',
    tags: ['Go', 'Java', '服务端', '高并发'],
  },
  {
    icon: 'devices',
    title: '前端与跨端',
    desc: '做过 Web、React Native / Weex 和 Flutter，习惯站在前后端两边一起看问题。',
    tags: ['React', 'Vue', 'Flutter'],
  },
  {
    icon: 'terminal',
    title: '脚本与工具',
    desc: 'Lua 做过 Nginx 定制化与海量请求处理，也在客户端环境中运行 Lua 脚本、处理 IP 分散；Python 常用来自动化和处理数据。',
    tags: ['Lua', 'Nginx', 'Python', 'PHP'],
  },
  {
    icon: 'layers',
    title: '工程协作',
    desc: '六年大厂经历，习惯在真实项目里沟通、拆解，把一件事稳稳落地。',
    tags: ['需求拆解', '沟通协作', '落地'],
  },
];

export const workPrinciples = [
  { title: '把事做踏实', text: '比起“会多少”，更在意一件事有没有真正落地。' },
  { title: '多看一步', text: '做过前端、跨端和服务端，习惯从不同角色看问题。' },
  { title: '把话说清楚', text: '习惯同步进展、对齐问题，让协作少一点来回。' },
  { title: '保持更新', text: '从 React 走到 Go + Java，仍在继续补自己的短板。' },
];

export const contactTopics = ['后端开发', '前端与跨端', '技术成长', '济南生活'];

export interface TimelineItem {
  date: string;
  title: string;
  text: string;
  tags: string[];
  now?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    date: '2015',
    title: '北漂开始',
    text: '一个人来到北京，从 React 起步，开始长达十一年的北漂生活。',
    tags: ['北京', 'React', '起点'],
  },
  {
    date: '大厂 6 年',
    title: '把技术栈走宽',
    text: '六年大厂经历，做过前端、跨端和服务端，也和很多优秀的人一起把项目落地。技术栈慢慢走宽，是职业里最扎实的一段积累。',
    tags: ['前端', '跨端', '服务端'],
  },
  {
    date: '2026.07',
    title: '回到济南',
    text: '结束十一年北漂，回到济南。换一座城市，也换一种生活节奏。',
    tags: ['济南', '新城市', '新节奏'],
  },
  {
    date: '现在',
    title: '济南 · Go + Java 开发',
    text: '在济南一家公司做 Go + Java 开发，日常与后端服务打交道；工作之外，偶尔把技术与生活写在这里。',
    tags: ['Go', 'Java', '后端'],
    now: true,
  },
];
