import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { about, carouselImages, homeNav, personal, projects, projectSections } from "./portfolio.config";
import { portfolioZh } from "./portfolio.zh";

type Language = "en" | "zh-CN";

const storageKey = "weilin-portfolio-language";

const labels = {
  en: {
    documentTitle: "Weilin's Portfolio",
    home: "Home",
    projects: "Projects",
    portfolio: "Portfolio",
    about: "About Me",
    skills: "Skills",
    cv: "CV",
    englishCv: "English CV",
    chineseCv: "Chinese CV",
    downloadCv: "Download PDF",
    selectedWork: "Selected Work",
    coverImage: "Cover image",
    viewProject: "View",
    projectPending: "This case study is currently being documented — check back soon.",
    previousImage: "Previous image",
    nextImage: "Next image",
    scrollDown: "Scroll down",
    caseStudy: "Case study",
    notFound: "Not found",
    backToProjects: "Back to projects",
  },
  "zh-CN": {
    documentTitle: "孙维林的作品集",
    home: "首页",
    projects: "项目",
    portfolio: "作品集",
    about: "关于我",
    skills: "技能",
    cv: "简历",
    englishCv: "英文简历",
    chineseCv: "中文简历",
    downloadCv: "下载 PDF",
    selectedWork: "精选作品",
    coverImage: "项目封面",
    viewProject: "查看",
    projectPending: "这个项目的详情还在整理中，欢迎稍后再来看。",
    previousImage: "上一张图片",
    nextImage: "下一张图片",
    scrollDown: "向下浏览",
    caseStudy: "项目详情",
    notFound: "找不到此项目",
    backToProjects: "返回项目列表",
  },
};

const { linkLabels, ...chinesePersonal } = portfolioZh.personal;
const projectTranslations: Record<string, Pick<(typeof projects)[number], "title" | "chips">> = portfolioZh.projects;

function translatedLabel(translations: Record<string, string>, key: string, fallback: string) {
  return translations[key] ?? fallback;
}

const portfolio = {
  en: { personal, about, homeNav, carouselImages, projects, projectSections },
  "zh-CN": {
    personal: {
      ...personal,
      ...chinesePersonal,
      links: personal.links.map((link, i) => ({ ...link, label: linkLabels[i] ?? link.label })),
    },
    about: { ...about, ...portfolioZh.about },
    homeNav: homeNav.map(item => ({
      ...item,
      label: translatedLabel(portfolioZh.homeNav, item.id, item.label),
    })),
    carouselImages: carouselImages.map(item => ({
      ...item,
      title: translatedLabel(portfolioZh.carouselTitles, item.slug, item.title),
    })),
    projects: projects.map(project => ({ ...project, ...projectTranslations[project.slug] })),
    projectSections: projectSections.map(section => ({
      ...section,
      title: translatedLabel(portfolioZh.projectSections, section.id, section.title),
    })),
  },
};

type LanguageValue = {
  language: Language;
  toggleLanguage: () => void;
  labels: (typeof labels)[Language];
  portfolio: (typeof portfolio)[Language];
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return window.localStorage.getItem(storageKey) === "zh-CN" ? "zh-CN" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = labels[language].documentTitle;
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // Switching still works when the browser restricts persistent storage.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{
      language,
      toggleLanguage: () => setLanguage(current => current === "en" ? "zh-CN" : "en"),
      labels: labels[language],
      portfolio: portfolio[language],
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage requires LanguageProvider");
  return value;
}
