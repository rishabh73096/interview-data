import React from 'react';
import PageHero from '../components/PageHero';
import CreatorSection from '../components/CreatorSection';
import { qaCategories } from '../data/interviewQA';
import { hrCategories } from '../data/hrQuestions';
import { aiRoadmapChapters } from '../data/roadmapAI';

const totalQA = qaCategories.reduce((sum, cat) => sum + cat.items.length, 0);
const totalHR = hrCategories.reduce((sum, cat) => sum + cat.items.length, 0);
const totalAIPhases = aiRoadmapChapters.reduce((sum, ch) => sum + ch.phases.length, 0);

const sections: {
  href: string;
  title: string;
  stat: string;
  count: number;
  description: string;
  icon: React.ReactNode;
}[] = [
    {
      href: '/components',
      title: 'Live Components',
      stat: '26 components',
      count: 26,
      description:
        'Real, working React components — Accordion, Kanban Board, Infinite Scroll, Autocomplete and more. Every one is live on the page with its full source code one click away.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <polyline points="8 6 2 12 8 18" />
          <polyline points="16 6 22 12 16 18" />
        </svg>
      ),
    },
    {
      href: '/interview-qa',
      title: 'Quick Interview Q&A',
      stat: `${totalQA} questions`,
      count: totalQA,
      description:
      'Short, easy-to-understand answers across JavaScript, React, Node, databases, system design, Git, TypeScript, and AI Full Stack Engineering — with runnable code examples for the ones that need them.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="13" x2="12" y2="13" />
        </svg>
      ),
    },
    {
      href: '/system-design',
      title: 'System Design Notebook',
      stat: '119 topics · 29 chapters',
      count: 119,
      description:
        'FAANG-level notebook notes — estimation, databases, caching, scaling, replication, sharding, queues, Kafka, CAP, consensus, quorums, gossip, Merkle trees, Bloom filters, HyperLogLog, LSM vs B-tree, CDC, OLAP, real-time streaming, newsfeed fan-out, geospatial, CRDTs, HTTP/3, gRPC, Snowflake IDs, video pipelines, double-entry ledgers, ML system design — plus the interview framework, latency numbers, and full worked designs (Twitter, Chat, YouTube, Uber, Dynamo, Dropbox).',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      href: '/system-design-roadmap',
      title: 'System Design Roadmap',
      stat: '177 topics · 4 tracks',
      count: 177,
      description:
        'A backend + frontend + mobile + AI system design checklist split into basic, medium and hard — each topic tagged with the companies that typically ask it (Google, Microsoft, Amazon, Meta and more), linked to the notebook, with a saved progress tracker.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>
      ),
    },
    {
      href: '/coding-questions',
      title: 'Coding Practice',
      stat: '112 problems',
      count: 112,
      description:
        'Arrays, strings, objects, async/Promise patterns, real-world utilities (debounce, deep clone, memoize) and machine-coding tasks (LRU cache, EventEmitter, Trie). Click one to open a VS-Code-style editor with autocomplete on the right, edit, and Run.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      ),
    },
    {
      href: '/project-modules',
      title: 'Project Modules Explained',
      stat: '26 modules',
      count: 26,
      description:
        'The modules every "explain how you built X" interview question is about — authentication, RBAC, rewards/loyalty, payments, booking slots, notifications, multi-tenancy — each with the data model, the flow, the tricky parts, and the follow-ups interviewers ask.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      href: '/hr-questions',
      title: 'HR & Behavioral Prep',
      stat: `${totalHR} questions`,
      count: totalHR,
      description:
        'Full, speakable answers for self-introduction, salary expectations, availability, conflict handling, ownership stories, and AI upskilling — tailored for full-stack developer interviews.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      href: '/roadmap',
      title: 'Full Stack AI Roadmap',
      stat: '62 phases',
      count: 62,
      description:
        'A phase-by-phase career track from MERN / Next.js developer to Full Stack AI Engineer — advanced web & backend, system design, LLM apps, production RAG, agents and MCP, with career levels and portfolio projects.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        </svg>
      ),
    },
    {
      href: '/roadmap-ai',
      title: 'AI Engineering Roadmap',
      stat: `${totalAIPhases} phases · ${aiRoadmapChapters.length} stages`,
      count: totalAIPhases,
      description:
        'Zero-to-production AI track with MacBook setup — Python, just-enough ML, LLM apps, RAG, agents and MCP, evals, safety, fine-tuning, serving, AI system design, five projects and a 16-week plan.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      ),
    },
    {
      href: '/roadmap-mobile',
      title: 'React Native Roadmap',
      stat: '41 stages',
      count: 41,
      description:
        'A separate parallel track from your React knowledge to production-level React Native + TypeScript — fundamentals, UI, state, device features, production hardening, just-enough native, both app stores, and 5 projects.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <line x1="11" y1="18" x2="13" y2="18" />
        </svg>
      ),
    },
  ];

const statTiles = [
  { label: 'Live components', value: '26' },
  { label: 'Q&A questions', value: String(totalQA) },
  { label: 'Coding problems', value: '112' },
  { label: 'Roadmap phases', value: '100+' },
];

const steps = [
  {
    n: '01',
    title: 'Study',
    description: 'Read the System Design notebook and skim the live Components to see the patterns in action.',
  },
  {
    n: '02',
    title: 'Revise',
    description: 'Drill the Quick Q&A sheet for a fast pass on JavaScript, React, Node and database concepts.',
  },
  {
    n: '03',
    title: 'Practice',
    description: 'Solve the Coding Practice problems in the live editor — edit, run, and see the output instantly.',
  },
  {
    n: '04',
    title: 'Level up',
    description: 'Follow the Full Stack AI and React Native roadmaps to plan what to learn next — cloud, LLMs, RAG, agents and mobile.',
  },
];

const maxCount = Math.max(...sections.map((s) => s.count));

const HomePage: React.FC = () => {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <PageHero
        eyebrow="Full Stack Developer · Interview Prep"
        title="Everything a full stack developer needs to"
        accent="prep for the next interview"
        description={
          <>
            One place instead of six open tabs: live React components to study and reuse, a fast
            revision sheet of 224+ Q&amp;A across JavaScript, React, Node, databases, system design and
            Git, proper system design notes, runnable coding-round practice, and a full stack + AI
            career roadmap — all built from scratch, all in one hub.
          </>
        }
      />

      {/* stat tiles */}
      <section className="pb-10 sm:pb-14">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {statTiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-xl border border-[#9a3412]/12 bg-[#f0e7d6]/55 px-4 py-4 text-center dark:border-white/10 dark:bg-[#f97316]/8"
            >
              <p className="bg-linear-to-br from-[#c2410c] via-[#ea580c] to-[#fb923c] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {tile.value}
              </p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm dark:text-gray-400">{tile.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* what's inside — bar chart */}
      <section className="pb-10 sm:pb-14">
        <div className="rounded-xl border border-[#9a3412]/12 bg-[#f0e7d6]/55 p-5 sm:p-7 dark:border-white/10 dark:bg-[#f97316]/8">
          <h2 className="mb-5 text-base font-semibold text-gray-900 sm:text-lg dark:text-white">
            What&apos;s inside, by the numbers
          </h2>
          <div className="flex flex-col gap-4">
            {sections.map((section) => {
              const widthPct = Math.max((section.count / maxCount) * 100, 4);
              return (
                <div key={section.href} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-200">{section.title}</span>
                    <span className="font-semibold text-gray-900 tabular-nums dark:text-white">{section.count}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#ea580c]/14 dark:bg-[#fb923c]/12">
                    <div
                      className="h-3 rounded-full bg-linear-to-r from-[#c2410c] to-[#fb923c]"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* section cards */}
      <section className="pb-10 sm:pb-14">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="group flex flex-col gap-4 rounded-xl border border-[#9a3412]/12 bg-[#f0e7d6]/55 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-7 dark:border-white/10 dark:bg-[#f97316]/8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#c2410c] via-[#ea580c] to-[#fb923c] text-white shadow-sm">
                  {section.icon}
                </span>
                <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-gray-500 dark:border-white/10 dark:text-gray-400">
                  {section.stat}
                </span>
              </div>
              <div>
                <h2 className="mb-1.5 flex items-center gap-1.5 text-lg font-semibold text-gray-900 sm:text-xl dark:text-white">
                  {section.title}
                  <span className="text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#ea580c]">
                    →
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{section.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* how to use this hub */}
      <section className="pb-14 sm:pb-20">
        <h2 className="mb-1.5 text-center text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">
          How to use this hub
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-sm text-gray-600 sm:text-base dark:text-gray-300">
          Four steps, one order that actually works — from revision to your next skill.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:gap-0 sm:grid-cols-2 md:grid-cols-4">
          {steps.map((step, idx) => (
            <div key={step.n} className="relative flex flex-col items-center gap-3 px-4 text-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#c2410c] via-[#ea580c] to-[#fb923c] text-sm font-bold text-white shadow-sm">
                {step.n}
              </span>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{step.description}</p>
              {idx < steps.length - 1 && (
                <span className="hidden text-2xl leading-none text-[#fb923c]/60 md:absolute md:top-4 md:-right-2 md:block dark:text-[#f97316]/40">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Creator Info & Portfolio section */}
      <CreatorSection />
    </main>
  );
};

export default HomePage;
