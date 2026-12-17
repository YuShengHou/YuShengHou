export const site = {
  name: '止水',
  latin: 'Zhishui',
  role: '数据运营 · 全栈开发 / 系统运维',
  description:
    '在商场做信息化：一边管会员、储值卡和优惠券的运营，一边负责 POS、ERP、会员小程序等系统的运维，偶尔写点代码。',
  email: 'mainhou@qq.com',
  location: '安徽',
  status: '开放交流与合作',
}

export const nav = [
  { label: '关于', href: '/#about' },
  { label: '项目', href: '/#projects' },
  { label: '文章', href: '/blog/' },
  { label: '找到我', href: '/#links' },
]

export interface Project {
  slug: string
  title: string
  tagline: string
  description: string
  points: string[]
  tags: string[]
  year: string
  href?: string
  linkLabel: string
}

export const projects: Project[] = [
  {
    slug: 'visitor/',
    title: '访客预约系统',
    tagline: '保障高校访客预约业务稳定运行。',
    description:
      '负责接口维护与线上故障排查，搭建日志收集与告警机制，实时监控系统运行，支撑访客预约业务稳定运行。',
    points: [
      '负责后端接口的日常维护与线上故障排查',
      '搭建日志收集与异常告警机制',
      '实时监控系统运行，保障访客预约业务稳定',
    ],
    tags: ['Node.js (Midway)', 'MySQL', '宜搭', '日志告警'],
    year: '2022 — 2023',
    linkLabel: '高校场景',
  },
  {
    slug: 'org-sync/',
    title: '组织架构同步系统',
    tagline: '让组织架构与人员数据自动同步。',
    description:
      '独立开发组织架构同步集成功能，对接协同办公开放平台，实现人员数据自动同步；记录同步日志，异常自动触发机器人告警，保障数据链路稳定。',
    points: [
      '独立开发组织架构同步集成功能',
      '对接协同办公开放平台，实现人员数据自动同步',
      '记录同步日志，异常自动触发机器人告警',
    ],
    tags: ['Node.js (Midway)', 'Vue.js', '开放平台集成', 'MySQL'],
    year: '2022 — 2023',
    linkLabel: '企业集成',
  },
  {
    slug: 'edu-course/',
    title: '在线课程管理系统',
    tagline: '面向教育场景的在线课程平台迭代与性能调优。',
    description:
      '承接需求迭代与线上 bug 修复；优化后端查询逻辑，实现大文件分片上传，完成性能调优、提升并发能力；沉淀故障处理文档，支撑系统长期稳定运行。',
    points: [
      '承接需求迭代与线上 bug 修复',
      '优化后端查询逻辑，实现大文件分片上传',
      '完成性能调优、提升并发能力，沉淀故障处理文档',
    ],
    tags: ['Node.js (Egg)', 'Vue.js', 'MySQL', '性能优化'],
    year: '2022 — 2023',
    linkLabel: '教育平台',
  },
  {
    slug: 'class-helper/',
    title: '班级助手',
    tagline: '支撑课堂业务的日常线上运维保障。',
    description:
      '负责班级群管理、课堂签到、作业模块的线上运维保障，排查插件异常，支撑课堂业务稳定可用。',
    points: [
      '负责班级群管理、课堂签到、作业模块的线上运维',
      '排查插件异常，支撑课堂业务稳定可用',
    ],
    tags: ['线上运维', '故障排查', '插件排障'],
    year: '2022 — 2023',
    linkLabel: '校园工具',
  },
]

export interface SkillGroup {
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    label: '系统与运维',
    items: ['POS 收银', 'ERP', '会员小程序', '停车场系统', '故障排查', '运维 SOP'],
  },
  {
    label: '业务与协同',
    items: ['会员与储值卡', '优惠券运营', '营销活动落地', '供应商协同', '用户培训'],
  },
]

export interface LinkItem {
  name: string
  handle: string
  description: string
  href: string
  icon: 'github' | 'mail' | 'wechat' | 'zhihu'
}

// 请替换：除邮箱外的外链地址（当前为占位）
export const links: LinkItem[] = [
  {
    name: 'GitHub',
    handle: '@yourname',
    description: '代码、工具与开源项目',
    href: 'https://github.com/yourname',
    icon: 'github',
  },
  {
    name: '邮箱',
    handle: 'mainhou@qq.com',
    description: '合作交流与问题反馈',
    href: 'mailto:mainhou@qq.com',
    icon: 'mail',
  },
  {
    name: '微信公众号',
    handle: '你的公众号',
    description: '长文与工作随笔',
    href: 'https://example.com/wechat',
    icon: 'wechat',
  },
  {
    name: '知乎',
    handle: '@yourname',
    description: '回答与专栏文章',
    href: 'https://www.zhihu.com/people/yourname',
    icon: 'zhihu',
  },
]
