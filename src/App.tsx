/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SecurePreviewModal } from './components/SecurePreviewModal';
import { SecurityArchitectureSection } from './components/SecurityArchitectureSection';
import type { ProjectItem } from './types/portfolio';

export default function App() {
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#080E1A] text-slate-100">
      <Header />
      <main>
        <HeroSection />
        <ProjectShowcase onPreviewProject={setPreviewProject} />
        <CapabilitiesSection />
        <SecurityArchitectureSection />
      </main>
      <Footer />
      <SecurePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}
