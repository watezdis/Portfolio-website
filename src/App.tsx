/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { CertificationsAndSkills } from './components/CertificationsAndSkills';
import { CommandMenu } from './components/CommandMenu';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PersonalPhilosophy } from './components/PersonalPhilosophy';
import { EXPERIENCES } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [commandOpen, setCommandOpen] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>(['biology-subject-lead']);
  const [focusedExperienceId, setFocusedExperienceId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleExpandExperience = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectExperienceFromCommand = (id: string) => {
    setFocusedExperienceId(id);
    setExpandedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      const target = document.getElementById(`exp-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 40);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#F8F7F3] text-[#161922] dark:bg-[#0B1320] dark:text-[#F1F2F4] transition-colors duration-200">
        {/* Subtle Atmospheric Background Gradients (Teal, Soft Turquoise & Muted Blue) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Light Theme Atmospheric Gradients */}
          <div
            className="absolute inset-0 dark:hidden"
            style={{
              backgroundImage: [
                'radial-gradient(62% 52% at 84% 10%, rgba(15, 118, 110, 0.055) 0%, rgba(20, 184, 166, 0.025) 42%, transparent 72%)',
                'radial-gradient(55% 48% at 12% 44%, rgba(37, 99, 235, 0.04) 0%, rgba(56, 189, 248, 0.015) 45%, transparent 74%)',
                'radial-gradient(60% 50% at 78% 84%, rgba(20, 184, 166, 0.045) 0%, rgba(37, 99, 235, 0.02) 44%, transparent 72%)',
              ].join(', '),
            }}
          />

          {/* Dark Theme Atmospheric Gradients */}
          <div
            className="hidden dark:block absolute inset-0"
            style={{
              backgroundImage: [
                'radial-gradient(62% 52% at 84% 10%, rgba(15, 118, 110, 0.16) 0%, rgba(45, 212, 191, 0.05) 42%, transparent 72%)',
                'radial-gradient(55% 48% at 12% 44%, rgba(30, 64, 175, 0.16) 0%, rgba(56, 189, 248, 0.045) 45%, transparent 74%)',
                'radial-gradient(60% 50% at 78% 84%, rgba(13, 148, 136, 0.12) 0%, rgba(37, 99, 235, 0.05) 44%, transparent 72%)',
              ].join(', '),
            }}
          />
        </div>

        <div className="relative z-10">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenCommandMenu={() => setCommandOpen(true)}
          />

          <main>
            <Hero />
            <PersonalPhilosophy />
            <ExperienceTimeline
              theme={theme}
              expandedIds={expandedIds}
              onToggleExpand={toggleExpandExperience}
              onExpandAll={() => setExpandedIds(EXPERIENCES.map((e) => e.id))}
              onCollapseAll={() => setExpandedIds([])}
              focusedExperienceId={focusedExperienceId}
            />
            <CertificationsAndSkills />
          </main>

          <ContactFooter />
        </div>

        <CommandMenu
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectExperience={handleSelectExperienceFromCommand}
        />
      </div>
    </MotionConfig>
  );
}
