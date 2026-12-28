/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {EditResumeModal} from './components/EditResumeModal';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProjectsSection} from './components/ProjectsSection';
import {
  DEFAULT_PROFILE,
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCES,
  INITIAL_PROJECTS,
  SKILL_GROUPS,
  type ResumeProfile,
} from './data/resumeData';

const STORAGE_KEY = 'cv_profile_v3';

function loadSavedProfile(): ResumeProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ResumeProfile>;
    return {...DEFAULT_PROFILE, ...parsed};
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState<ResumeProfile>(() => loadSavedProfile());
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    document.title = `${profile.fullName} — Currículum`;
  }, [profile.fullName]);

  const handleSaveProfile = (updated: ResumeProfile) => {
    setProfile(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111318]">
      <Header fullName={profile.fullName} onPrint={handlePrint} />

      <main>
        <Hero profile={profile} onEditClick={() => setIsEditOpen(true)} />
        <ExperienceSection experiences={INITIAL_EXPERIENCES} />
        <EducationSection profile={profile} education={INITIAL_EDUCATION} />
        <ProjectsSection projects={INITIAL_PROJECTS} skillGroups={SKILL_GROUPS} />
        <ContactSection profile={profile} onPrint={handlePrint} />
      </main>

      <EditResumeModal
        isOpen={isEditOpen}
        profile={profile}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
