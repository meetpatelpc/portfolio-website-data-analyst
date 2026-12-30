import React from "react";
import { AppProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutWorkflow } from "@/components/AboutWorkflow";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { DataPipelineLab } from "@/components/DataPipelineLab";
import { AnalyticsLab } from "@/components/AnalyticsLab";
import { EducationTimeline } from "@/components/EducationTimeline";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { RecruiterBriefModal } from "@/components/RecruiterBriefModal";
import { PrintResume } from "@/components/PrintResume";

export default function HomePage() {
  return (
    <AppProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <AboutWorkflow />
        <SkillsShowcase />
        <DataPipelineLab />
        <AnalyticsLab />
        <EducationTimeline />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
      <CommandPalette />
      <RecruiterBriefModal />
      <PrintResume />
    </AppProvider>
  );
}
