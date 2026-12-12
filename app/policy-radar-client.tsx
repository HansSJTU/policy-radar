'use client';

import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, FileText, History, Landmark, Radar } from 'lucide-react';
import { animateDisclosure } from './disclosure-animation';
import { GlossaryText } from './glossary-text';
import { Harbor } from './harbor';
import { VisitorTracker } from '@/components/visitor-tracker';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LanguageProvider } from './language-context';
import type { Language } from './language';
import { policyHref, legacyPolicyHref } from './policy-links';
import { filterByPath, POLICY_PATHS, type PathFilter, type PolicyPath } from './policy-paths';
import { ShareButton } from '@/app/share-button';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { useActiveSection } from './use-active-section';
import {
  CommunityImpactRating,
  useCommunityImpactRatings,
} from './community-impact-rating';
import { shouldTriggerNiulai, type PolicyId } from './community-impact-model';
import { NiulaiEffect } from './niulai-effect';
import { CptSchoolTracker } from './cpt-school-tracker';
import { PolicyCard } from './policy-card';
import { homeCopy } from './home-copy';
import type { CommunitySchool, VerifiedSchool } from './cpt-schools';
import type { HomeBriefingRow, HomePathColumn, HomeView } from './home-view';

const HOME_SECTIONS = ['top', 'ranking', 'cpt-schools'];

function HomeHeader({ language, path }: { language: Language; path: PathFilter }) {
  const section = useActiveSection(HOME_SECTIONS);
  return (
    <SiteHeader
      language={language}
      current="home"
      homeSection={section === 'ranking' ? 'policies' : section === 'cpt-schools' ? 'schools' : 'home'}
      languageAction="/"
      languageHidden={path === 'all' ? {} : { path }}
      share={<ShareButton language={language} />}
    />
  );
}

function BriefingRow({ item, view, language, selectedPath }: {
  item: HomeBriefingRow;
  view: 'timeline' | 'progress';
  language: Language;
  selectedPath: string;
}) {
  return (
    <a
      className="briefing-row"
      href={policyHref(item.policyId, language, view, selectedPath)}
      title={item.summary}
    >
      <time dateTime={item.date}>{item.date.slice(5).replace('-', '·')}</time>
      <strong>
        <span className="briefing-title-text">{item.policy}</span>
        <span className="briefing-tag" data-path={item.path}>{item.path}</span>
      </strong>
      <span><GlossaryText text={item.summary} /></span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

// Rows shown before the rest fold away, so a panel never scrolls on its own.
const BRIEFING_VISIBLE = 3;

function BriefingList({ items, row, moreLabel }: {
  items: HomeBriefingRow[];
  row: (item: HomeBriefingRow) => ReactNode;
  moreLabel: (count: number) => string;
}) {
  const rest = items.slice(BRIEFING_VISIBLE);
  return (
    <div className="briefing-list">
      {items.slice(0, BRIEFING_VISIBLE).map(row)}
      {rest.length > 0 && (
        <details className="briefing-more" ref={animateDisclosure}>
          <summary>{moreLabel(rest.length)}<ChevronDown aria-hidden="true" /></summary>
          <div className="disclosure-content">{rest.map(row)}</div>
        </details>
      )}
    </div>
  );
}

function RoutePolicyLink({ policy, language, onNavigate }: {
  policy: HomePathColumn['policies'][number];
  language: Language;
  onNavigate: (id: string) => void;
}) {
  return (
    <a
      href={`/?lang=${language}#policy-${policy.id}`}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate(policy.id);
      }}
      className="route-policy"
    >
      <span className="route-policy-meta">
        <span>#{String(policy.rank).padStart(2, '0')}</span>
        {policy.label}
      </span>
      <strong>{policy.short}<ArrowUpRight aria-hidden="true" /></strong>
      <small><GlossaryText text={policy.status} /></small>
    </a>
  );
}

function RouteMap({ paths, language, selected, onSelect, onNavigate }: {
  paths: HomePathColumn[];
  language: Language;
  selected: PathFilter;
  onSelect: (path: PathFilter) => void;
  onNavigate: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<PolicyPath | null>(null);
  const ui = homeCopy[language];
  return (
    <div className="route-map-shell">
      <div className="route-map-head">
        <div><h2>{ui.routeTitle}</h2><span>{ui.routeHint}</span></div>
        <button type="button" onClick={() => onSelect('all')}>{ui.showAll}<ArrowRight aria-hidden="true" /></button>
      </div>
      <section className="route-map" aria-label={ui.routeAria}>
        {paths.map(({ key, policies, subtitle }) => {
          const [first, ...rest] = policies;
          const open = expanded === key;
          return (
            <Fragment key={key}>
              <section className="route-stage-column" data-path={key} aria-label={key}>
                <button
                  type="button"
                  className={`route-stage ${selected === key ? 'active' : ''}`}
                  aria-pressed={selected === key}
                  onClick={() => onSelect(key)}
                >
                  <strong>{key}<ArrowRight aria-hidden="true" /></strong>
                  <small>{subtitle}</small>
                </button>
                <div className="stage-policies">
                  {first && <RoutePolicyLink policy={first} language={language} onNavigate={onNavigate} />}
                  {rest.length > 0 && (
                    <button
                      type="button"
                      className="route-more"
                      aria-controls={`more-${key}`}
                      aria-expanded={open}
                      onClick={() => setExpanded(open ? null : key)}
                    >
                      <span className="visually-hidden">{key} </span>
                      {open ? ui.collapse : ui.morePolicies(rest.length)}
                      <ChevronDown aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
              {rest.length > 0 && (
                <div className="route-expanded" id={`more-${key}`} data-path={key} hidden={!open}>
                  {rest.map((policy) => (
                    <RoutePolicyLink policy={policy} language={language} onNavigate={onNavigate} key={policy.id} />
                  ))}
                </div>
              )}
            </Fragment>
          );
        })}
      </section>
    </div>
  );
}

export default function Home({ view, language, initialPath = 'all' }: {
  view: HomeView;
  language: Language;
  initialPath?: PathFilter;
}) {
  const [selectedPath, setSelectedPath] = useState<PathFilter>(initialPath);
  const [selectedEvidence, setSelectedEvidence] = useState<VerifiedSchool | CommunitySchool | null>(null);
  const [niulaiTriggerToken, setNiulaiTriggerToken] = useState(0);
  const communityImpact = useCommunityImpactRatings();
  const ui = homeCopy[language];
  useEffect(() => {
    const redirectLegacy = () => {
      const href = legacyPolicyHref(window.location.hash, language);
      if (href) window.location.replace(href);
    };
    redirectLegacy();
    window.addEventListener('hashchange', redirectLegacy);
    return () => window.removeEventListener('hashchange', redirectLegacy);
  }, [language]);

  const pathFilters: PathFilter[] = ['all', ...POLICY_PATHS];
  const visiblePolicies = filterByPath(view.policies, selectedPath);
  const scrollBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  const navigateToPolicy = (id: string) => {
    const url = new URL(window.location.href);
    if (!visiblePolicies.some((policy) => policy.id === id)) {
      flushSync(() => setSelectedPath('all'));
      url.searchParams.delete('path');
    }
    url.hash = `policy-${id}`;
    window.history.pushState(null, '', url);
    document.getElementById(`policy-${id}`)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };
  const selectRankingPath = (path: PathFilter) => {
    setSelectedPath(path);
    const url = new URL(window.location.href);
    if (path === 'all') url.searchParams.delete('path');
    else url.searchParams.set('path', path);
    url.hash = 'ranking';
    window.history.replaceState(null, '', url);
    window.requestAnimationFrame(() => {
      document.getElementById('ranking')?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    });
  };
  const selectCommunityImpact = (policyId: PolicyId, rating: number) => {
    if (shouldTriggerNiulai(policyId, rating)) {
      setNiulaiTriggerToken((current) => current + 1);
    }
    void communityImpact.submitRating(policyId, rating);
  };

  return (
    <LanguageProvider language={language}>
    <TooltipProvider closeDelay={40} delay={0}>
      <VisitorTracker />
      <NiulaiEffect triggerToken={niulaiTriggerToken} />
      <main lang={language === 'zh' ? 'zh-CN' : 'en'}>
      <HomeHeader language={language} path={selectedPath} />

      <section className="workspace-hero" id="top">
        <div className="workspace-title">
          <Harbor />
          <div className="workspace-copy">
            <p className="workspace-date">
              {ui.updated} <time dateTime={view.updatedOn}>{view.updatedOn.replaceAll('-', '.')}</time> · {ui.eastern}
            </p>
            <h1>{ui.heroTitle}<em>{ui.heroTitleAccent}</em></h1>
            <div className="workspace-counts">
              <a href={selectedPath === 'all' ? '#ranking' : `/?lang=${language}#ranking`} onClick={(event) => {
                if (selectedPath === 'all' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                selectRankingPath('all');
              }}>
                <FileText aria-hidden="true" />
                <strong>{view.policies.length}</strong> {ui.policies}
              </a>
              <a href="#cpt-schools">
                <Landmark aria-hidden="true" />
                <strong>{view.schools.verified.length + view.schools.community.length}</strong> {ui.records}
              </a>
            </div>
            <a className="workspace-radar" href={`/radar?lang=${language}`}>
              <Radar aria-hidden="true" />
              {ui.myRadar}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <RouteMap
          paths={view.paths}
          language={language}
          selected={selectedPath}
          onSelect={selectRankingPath}
          onNavigate={navigateToPolicy}
        />
      </section>

      <section className="briefing-board" aria-label={ui.briefingAria}>
        <article className="briefing-panel briefing-recent">
          <header>
            <h2><History aria-hidden="true" />{ui.recent}</h2>
            <small>{view.briefing.dates.recent}</small>
          </header>
          <BriefingList
            items={view.briefing.recent}
            moreLabel={ui.moreBriefing}
            row={(item) => (
              <BriefingRow item={item} view="timeline" language={language} selectedPath={selectedPath} key={item.id} />
            )}
          />
        </article>

        <article className="briefing-panel briefing-upcoming">
          <header>
            <h2><CalendarDays aria-hidden="true" />{ui.upcoming}</h2>
            <small>{view.briefing.dates.upcoming}</small>
          </header>
          <BriefingList
            items={view.briefing.upcoming}
            moreLabel={ui.moreBriefing}
            row={(item) => (
              <BriefingRow item={item} view="progress" language={language} selectedPath={selectedPath} key={item.id} />
            )}
          />
        </article>
      </section>

      <section className="report-section" id="ranking" aria-labelledby="ranking-title">
        <div className="ranking-head">
          <div><h2 id="ranking-title">{ui.ranking}</h2><p className="ranking-hint">{ui.rankingHint}</p></div>
        </div>
        <div className="path-console">
            <fieldset className="path-controls">
              <legend className="visually-hidden">{ui.filterAria}</legend>
              {pathFilters.map((path) => (
                <button
                  type="button"
                  key={path}
                  data-path={path === 'all' ? undefined : path}
                  className={selectedPath === path ? 'active' : ''}
                  aria-pressed={selectedPath === path}
                  onClick={() => selectRankingPath(path)}
                >
                  <span className="path-label">{path === 'all' ? ui.all : path}</span>
                  <span className="path-count" aria-hidden="true">{filterByPath(view.policies, path).length}</span>
                </button>
              ))}
            </fieldset>
            <output className="filter-result" aria-live="polite">{visiblePolicies.length} {ui.items}</output>
        </div>

        <div className="policy-list" key={selectedPath}>
          {visiblePolicies.map((policy) => (
            <PolicyCard
              key={policy.id}
              policy={policy}
              language={language}
              selectedPath={selectedPath}
              communityAggregate={communityImpact.aggregates[policy.id]}
              communityRating={
                <CommunityImpactRating
                  language={language}
                  policyId={policy.id}
                  forumLinks={policy.forumLinks}
                  aggregate={communityImpact.aggregates[policy.id]}
                  selected={communityImpact.selections[policy.id] ?? null}
                  pending={communityImpact.pending[policy.id] ?? false}
                  error={communityImpact.errors[policy.id] || communityImpact.loadFailed}
                  onSelect={(rating) => selectCommunityImpact(policy.id, rating)}
                />
              }
            />
          ))}
        </div>
      </section>

      <CptSchoolTracker
        language={language}
        verifiedSchools={view.schools.verified}
        communitySchools={view.schools.community}
        selectedEvidence={selectedEvidence}
        setSelectedEvidence={setSelectedEvidence}
      />

      <SiteFooter language={language}>
        <p>{ui.footer}</p>
        <p className="seed-disclosure">{ui.seedDisclosure}</p>
      </SiteFooter>
      </main>
    </TooltipProvider>
    </LanguageProvider>
  );
}
