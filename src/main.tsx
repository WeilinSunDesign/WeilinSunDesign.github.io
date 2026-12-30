import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Navigate, Outlet, Routes, Route } from "react-router-dom";
import { usePageView } from "./usePageView";

import App from "./App";
import ProjectsPage from "./ProjectsPage";
import AboutMe from "./AboutMe.tsx";
import VrVolunteerSystem from "./VrVolunteerSystem";
import SwiftfoodPage from "./swiftfood";
import FamilyPage from "./FamilyPage";
import { IrrigationPage, BloomBellPage } from "./WaterProjects";
import LanguageEchosPage from "./LanguageEchos";
import HealthtechPage from "./healthtech";
import Other4Page from "./other-4";
import VibeCodingPortfolio from "./vibe-coding-portfolio";
import CaseStudyPage from "./CaseStudyPage";
import { LanguageProvider } from "./LanguageContext";

import "./index.css";

const AffectiveComputingPage = lazy(() => import("./affectivecomputing"));
const Movement = lazy(() => import("./Movement"));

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
            <Route path="/projects/movement" element={
              <Suspense fallback={<div className="min-h-screen bg-black" aria-busy="true" />}>
                <Movement />
              </Suspense>
            } />
            {/* ── Custom hand-crafted case study pages ── */}
            <Route path="/projects/volunteer"             element={<VrVolunteerSystem />} />
            <Route path="/projects/swiftfood"             element={<SwiftfoodPage />} />
            <Route path="/projects/family"                element={<FamilyPage />} />
            <Route path="/projects/irrigation"            element={<IrrigationPage />} />
            <Route path="/projects/bloom-bell"            element={<BloomBellPage />} />
            <Route path="/projects/vrlibrary"             element={<LanguageEchosPage />} />
            <Route path="/projects/healthtech"            element={<HealthtechPage />} />
            <Route path="/projects/smarthome"             element={<Navigate to="/projects/affectivecomputing" replace />} />
            <Route path="/projects/affectivecomputing" element={
              <Suspense fallback={<div className="min-h-screen bg-my-bg" aria-busy="true" />}>
                <AffectiveComputingPage />
              </Suspense>
            } />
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
