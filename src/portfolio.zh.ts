import type { about, personal, Project } from "./portfolio.config";

type ProjectTranslation = Pick<Project, "title" | "chips">;

type PortfolioTranslation = {
  personal: Pick<typeof personal, "name" | "title" | "location" | "badges" | "bio"> & {
    linkLabels: string[];
  };
  about: Pick<typeof about, "bio" | "skills">;
  homeNav: Record<string, string>;
  projectSections: Record<string, string>;
  projects: Record<string, ProjectTranslation>;
  carouselTitles: Record<string, string>;
};

export const portfolioZh: PortfolioTranslation = {
  personal: {
    name: "孙维林",
    title: "产品设计师",
    location: "伦敦／远程",
    badges: ["伦敦／远程", "英国皇家艺术学院 · 设计未来硕士", "清华大学未来实验室"],
    bio: [
      "我是一名产品设计师，拥有用户体验研究、人工智能辅助产品设计和跨学科合作经验。我通过用户研究、系统思维和快速原型，将复杂的技术转化为直观的数字体验。从人工智能产品到公共服务，我关注如何做出技术可行、真正能回应用户需求的设计。",
    ],
    linkLabels: ["领英", "电子邮件", "简历"],
  },
  about: {
    bio: "你好，我是孙维林，拥有材料科学与工程背景。我用思辨的方法探索未来，也从现实条件出发思考设计。我关注技术、人和系统之间的关系。",
    skills: [
      { category: "设计", items: ["用户体验研究", "线框图", "原型设计", "用户测试", "信息架构"] },
      { category: "工具", items: ["Figma", "Adobe XD", "Illustrator", "Photoshop", "Miro"] },
      { category: "开发", items: ["HTML", "CSS", "React", "TypeScript"] },
      { category: "方法", items: ["设计思维", "敏捷开发", "思辨设计", "系统思维"] },
    ],
  },
  homeNav: {
    "01": "用户体验与界面设计",
    "02": "创意计算",
    "03": "其他项目",
    "04": "关于我",
  },
  projectSections: {
    "ux-ui-projects": "用户体验与界面设计",
    "creative-coding": "创意计算",
    "other-projects": "其他项目",
  },
  projects: {
    swiftfood: {
      title: "SwiftFood：多方餐饮配送平台",
      chips: ["平台体验设计", "面向消费者／企业", "多方协作平台"],
    },
    affectivecomputing: {
      title: "居住空间中的情感计算：合租者的情感需求",
      chips: ["情感计算", "智能家居研究", "已发表研究"],
    },
    healthtech: {
      title: "面向妊娠期糖尿病管理的人工智能营养平台",
      chips: ["健康科技", "人工智能产品", "创业概念"],
    },
    cardgame: {
      title: "文化梗大师：用游戏促进校园跨文化交流",
      chips: ["体验设计", "行为设计", "服务设计"],
    },
    volunteer: {
      title: "面向未来的增强现实志愿服务系统",
      chips: ["增强现实", "服务设计", "未来情景"],
    },
    vrlibrary: {
      title: "Language Echos：语言传承虚拟现实图书馆",
      chips: ["虚拟现实", "文化保护", "思辨设计"],
    },
    "feng-shui": {
      title: "看看：赛博风水顾问",
      chips: ["创意计算", "空间交互", "对话式人工智能"],
    },
    "vibe-coding-portfolio": {
      title: "设计先行：用氛围编程搭建这份作品集",
      chips: ["氛围编程", "人工智能辅助开发", "React", "Claude Code"],
    },
    "foldable-robot": {
      title: "OrigamiBoticsKit：可折叠机器人",
      chips: ["物理计算", "机器人技术", "原型"],
    },
    "other-2": {
      title: "榫卯结构亲子家具",
      chips: ["家具设计", "批判性思维", "木工"],
    },
  },
  carouselTitles: {
    swiftfood: "SwiftFood：连接企业与消费者的餐饮平台",
    healthtech: "妊娠期糖尿病的人工智能营养管理",
    volunteer: "增强现实志愿服务系统",
    vrlibrary: "Language Echos：虚拟现实图书馆",
    cardgame: "文化梗大师",
    "foldable-robot": "OrigamiBoticsKit：可折叠机器人",
  },
};
