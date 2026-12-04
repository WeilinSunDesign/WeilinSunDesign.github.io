import { useLanguage } from "../LanguageContext";

export default function LanguageButton() {
  const { language, toggleLanguage } = useLanguage();
  const chinese = language === "zh-CN";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      lang={chinese ? "en" : "zh-CN"}
      aria-label={chinese ? "Switch to English" : "切换到中文"}
      className="inline-flex min-h-[32px] flex-shrink-0 items-center justify-center rounded-full border border-black/40 px-3 font-sans text-[12px] leading-none text-black transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {chinese ? "English" : "中文"}
    </button>
  );
}
