import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolio';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectExperience: (id: string) => void;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Experience' | 'Qualifications' | 'Actions';
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
  icon: 'nav' | 'exp' | 'cert' | 'action';
}

export function CommandMenu({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onSelectExperience,
}: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const scrollTo = (selector: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onClose();
    };

    const navItems: CommandItem[] = [
      {
        id: 'nav-about',
        group: 'Navigation',
        title: 'About & Overview',
        subtitle: 'Introduction, career statistics and portrait',
        keywords: 'about hero overview summary bio portrait',
        icon: 'nav',
        action: () => scrollTo('#about'),
      },
      {
        id: 'nav-philosophy',
        group: 'Navigation',
        title: 'Personal Philosophy',
        subtitle: 'Challenges to overcome and opportunities to grow',
        keywords: 'philosophy motto quote personal statement values',
        icon: 'nav',
        action: () => scrollTo('#philosophy'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        title: 'Professional Journey',
        subtitle: 'Career milestones across teaching, EdTech and leadership',
        keywords: 'experience timeline career journey work history roles',
        icon: 'nav',
        action: () => scrollTo('#experience'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigation',
        title: 'Qualifications & Expertise',
        subtitle: 'Teaching expertise, curriculum design and certifications',
        keywords: 'certifications skills british council qualifications expertise',
        icon: 'nav',
        action: () => scrollTo('#credentials'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Contact',
        subtitle: `${PROFILE.email} · ${PROFILE.location}`,
        keywords: 'contact email linkedin location',
        icon: 'nav',
        action: () => scrollTo('#contact'),
      },
    ];

    const experienceItems: CommandItem[] = EXPERIENCES.map((exp) => ({
      id: `exp-${exp.id}`,
      group: 'Experience',
      title: exp.organization,
      subtitle: `${exp.role} · ${exp.period}`,
      keywords: `${exp.organization} ${exp.role} ${exp.location} ${exp.highlights.join(' ')}`,
      icon: 'exp',
      action: () => {
        onSelectExperience(exp.id);
        onClose();
      },
    }));

    const certItems: CommandItem[] = CERTIFICATIONS.map((cert) => ({
      id: `cert-${cert.id}`,
      group: 'Qualifications',
      title: cert.title,
      subtitle: `${cert.issuer} · ${cert.focus}`,
      keywords: `${cert.issuer} ${cert.title} ${cert.focus}`,
      icon: 'cert',
      action: () => scrollTo('#credentials'),
    }));

    const skillItems: CommandItem[] = SKILL_GROUPS.flatMap((grp) =>
      grp.items.map((skillName) => ({
        id: `skill-${grp.id}-${skillName}`,
        group: 'Qualifications' as const,
        title: skillName,
        subtitle: grp.domain,
        keywords: `${grp.domain} ${skillName}`,
        icon: 'cert' as const,
        action: () => scrollTo('#credentials'),
      }))
    );

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: copiedEmail ? 'Email copied to clipboard' : 'Copy email address',
        subtitle: PROFILE.email,
        keywords: 'copy email mailto contact',
        icon: 'action',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        title: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        subtitle: 'Toggle light and dark editorial surface',
        keywords: 'theme dark light mode toggle appearance',
        icon: 'action',
        action: () => {
          onToggleTheme();
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn profile',
        subtitle: PROFILE.linkedin,
        keywords: 'linkedin profile social',
        icon: 'action',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...actionItems, ...navItems, ...experienceItems, ...certItems, ...skillItems];
  }, [copiedEmail, onClose, onSelectExperience, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 11);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search and navigation command menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#FCFCFA] dark:bg-[#101A29] border border-[#161922]/10 dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#161922]/10 dark:border-white/10">
          <Search className="w-4 h-4 text-[#5C6270] dark:text-[#9CA3AF] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search career milestones, qualifications, or actions..."
            className="w-full bg-transparent text-sm text-[#161922] dark:text-[#F1F2F4] placeholder:text-[#5C6270] dark:placeholder:text-[#9CA3AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-[#5C6270] dark:text-[#9CA3AF] hover:text-[#161922] dark:hover:text-[#F1F2F4] hover:bg-[#161922]/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#5C6270] dark:text-[#9CA3AF]">
              No matching roles, qualifications, or actions found.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#161922]/[0.06] dark:bg-white/[0.08] text-[#161922] dark:text-[#F1F2F4]'
                          : 'text-[#5C6270] dark:text-[#9CA3AF] hover:bg-[#161922]/[0.03] dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="mt-0.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0">
                          {item.id === 'action-copy-email' ? (
                            copiedEmail ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )
                          ) : item.id === 'action-theme' ? (
                            theme === 'dark' ? (
                              <Sun className="w-4 h-4" />
                            ) : (
                              <Moon className="w-4 h-4" />
                            )
                          ) : item.icon === 'exp' ? (
                            <Briefcase className="w-4 h-4" />
                          ) : item.icon === 'cert' ? (
                            <Award className="w-4 h-4" />
                          ) : (
                            <Sparkles className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#161922] dark:text-[#F1F2F4] truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#5C6270] dark:text-[#9CA3AF] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="text-[12px] text-[#5C6270] dark:text-[#9CA3AF] shrink-0 flex items-center gap-1">
                        {item.group}
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#161922]/10 dark:border-white/10 text-[12px] text-[#5C6270] dark:text-[#9CA3AF]">
          <span>Up/Down to navigate · Enter to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
