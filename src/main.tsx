import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Outlet, Routes, Route } from "react-router-dom";
import { usePageView } from "./usePageView";

import App from "./App";
import ProjectsPage from "./ProjectsPage";
import AboutMe from "./AboutMe.tsx";
import VrVolunteerSystem from "./VrVolunteerSystem";
import SwiftfoodPage from "./swiftfood";
import HealthtechPage from "./healthtech";
import SmarthomePage from "./Smarthome";
import AffectiveComputingPage from "./affectivecomputing";
import Other4Page from "./other-4";
import VibeCodingPortfolio from "./vibe-coding-portfolio";
import CaseStudyPage from "./CaseStudyPage";
import { LanguageProvider } from "./LanguageContext";

import "./index.css";

function PageViewTracker() {
  usePageView();
  return null;
}

function EnglishCaseStudyLayout() {
  return <div lang="en"><Outlet /></div>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <HashRouter>
        <PageViewTracker />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/projects" element={<ProjectsPage />} />

          <Route element={<EnglishCaseStudyLayout />}>
            {/* ── Custom hand-crafted case study pages ── */}
            <Route path="/projects/volunteer"             element={<VrVolunteerSystem />} />
            <Route path="/projects/swiftfood"             element={<SwiftfoodPage />} />
            <Route path="/projects/healthtech"            element={<HealthtechPage />} />
            <Route path="/projects/smarthome"             element={<SmarthomePage />} />
            <Route path="/projects/affectivecomputing"    element={<AffectiveComputingPage />} />
            <Route path="/projects/other-4"               element={<Other4Page />} />
            <Route path="/projects/vibe-coding-portfolio" element={<VibeCodingPortfolio />} />

            {/* ── Generic template pages (reads from src/case-studies/registry.ts) ── */}
            <Route path="/projects/:slug" element={<CaseStudyPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </LanguageProvider>
  </StrictMode>
);
