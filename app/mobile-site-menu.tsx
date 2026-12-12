'use client';

import { useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Clock3,
  FileText,
  GitFork,
  GraduationCap,
  House,
  Menu,
  Radar,
} from 'lucide-react';

import { getGitHubProjectLink } from '@/app/github-project';
import type { Language } from '@/app/language';
import { siteCopy } from '@/app/site-copy';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

type MobileSiteMenuProps = {
  current: 'home' | 'updates' | 'stats' | 'radar' | 'schools' | 'policies';
  homeHref: string;
  language: Language;
};

type MenuItem = {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
  current?: boolean;
  external?: boolean;
};

export function MobileSiteMenu({ current, language, homeHref }: MobileSiteMenuProps) {
  const [open, setOpen] = useState(false);
  const english = language === 'en';
  const github = getGitHubProjectLink(language);
  const copy = siteCopy[language];
  const items: MenuItem[] = [
    {
      id: 'home',
      label: copy.home,
      href: `${homeHref}#top`,
      icon: <House aria-hidden="true" />,
      current: current === 'home',
    },
    {
      id: 'policies',
      label: copy.policies,
      href: `${homeHref}#ranking`,
      icon: <FileText aria-hidden="true" />,
      current: current === 'policies',
    },
    {
      id: 'schools',
      label: copy.cptSchools,
      href: `${homeHref}#cpt-schools`,
      icon: <GraduationCap aria-hidden="true" />,
      current: current === 'schools',
    },
    {
      id: 'radar',
      label: copy.radar,
      href: `/radar?lang=${language}`,
      icon: <Radar aria-hidden="true" />,
      current: current === 'radar',
    },
    {
      id: 'updates',
      label: copy.updates,
      href: `/updates?lang=${language}`,
      icon: <Clock3 aria-hidden="true" />,
      current: current === 'updates',
    },
    {
      id: 'stats',
      label: copy.stats,
      href: `/stats?lang=${language}`,
      icon: <BarChart3 aria-hidden="true" />,
      current: current === 'stats',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: github.href,
      icon: <GitFork aria-hidden="true" />,
      external: true,
    },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id="site-menu-trigger"
        className="mobile-menu-trigger"
        aria-label={english ? 'Open site menu' : '打开网站菜单'}
      >
        <Menu aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent
        className="mobile-site-menu"
        align="end"
        side="bottom"
        sideOffset={10}
      >
        <strong className="mobile-site-menu-title">{copy.nav}</strong>
        <nav aria-label={copy.nav}>
          {items.map((item) => (
            <a
              className={item.current ? 'active' : undefined}
              href={item.href}
              key={item.id}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              aria-current={item.current ? (homeHref ? 'page' : 'location') : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{item.icon}</span>
              <strong>{item.label}</strong>
              {item.external ? <ArrowUpRight aria-hidden="true" /> : null}
            </a>
          ))}
        </nav>
      </PopoverContent>
    </Popover>
  );
}
