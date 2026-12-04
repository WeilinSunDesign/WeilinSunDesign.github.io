import { Link } from "react-router-dom";
import { useLanguage } from "../LanguageContext";
import LanguageButton from "./LanguageButton";

interface HeaderProps {
  right?: "projects" | "title" | "none";
  title?: string;
}

export default function Header({ right = "projects", title }: HeaderProps) {
  const { language, labels } = useLanguage();
  return (
    <header
      lang={language}
      className="sticky top-0 z-10 h-[64px] max-md:h-[48px] w-full flex items-center justify-between border-b border-black flex-shrink-0 bg-my-bg"
    >
      <Link
        to="/"
        className="text-sm tracking-widest uppercase font-sans hover:opacity-50 transition-opacity pl-[48px] max-md:pl-[24px]"
      >
        {labels.home}
      </Link>

      <div className="flex items-center gap-4 pr-[24px] md:gap-6 md:pr-[48px]">
        {right === "projects" && (
          <Link to="/projects" className="text-sm tracking-widest uppercase font-sans hover:opacity-50 transition-opacity">
            {labels.projects}
          </Link>
        )}
        {right === "title" && <span className="font-sans text-sm tracking-widest uppercase">{title}</span>}
        <LanguageButton />
      </div>
    </header>
  );
}
