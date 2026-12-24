import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileCode2,
  FolderGit2,
  Github,
  Globe,
  Layers,
  Linkedin,
  Rocket,
  Server,
  Sparkles,
  Terminal,
  User,
  Users,
} from 'lucide-react';
import rawReadme from '../README.md?raw';
import rawSnakeWorkflow from '../.github/workflows/snake.yml?raw';
import {
  ABOUT_POINTS,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  PROFILE_META,
  SOCIAL_LINKS,
  TECH_GROUPS,
  type SocialLink,
} from './data/profileData';
import { ExternalImage } from './components/ExternalImage';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  if (id === 'github') return <Github className="h-4 w-4" />;
  if (id === 'linkedin') return <Linkedin className="h-4 w-4" />;
  return <Globe className="h-4 w-4" />;
}

function AboutIcon({ id }: { id: string }) {
  switch (id) {
    case 'mern':
      return <Globe className="h-4 w-4 text-[#00E5FF]" />;
    case 'backend':
      return <Server className="h-4 w-4 text-[#38BDF8]" />;
    case 'ai':
      return <Sparkles className="h-4 w-4 text-[#A855F7]" />;
    case 'learning':
      return <Rocket className="h-4 w-4 text-[#6366F1]" />;
    default:
      return <Users className="h-4 w-4 text-[#00E5FF]" />;
  }
}

const SNAKE_PREVIEW_COLORS = [
  '#0f172a',
  '#0e4f68',
  '#0284c7',
  '#6366f1',
  '#a855f7',
  '#00e5ff',
];

function SnakePreviewGrid() {
  const cols = 18;
  const rows = 5;
  const cells = Array.from({ length: cols * rows }, (_, i) => i);

  return (
    <div
      className="mx-auto grid w-fit gap-1 rounded-lg border border-[#312e81]/60 bg-[#050814] p-3"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {cells.map((idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const wave = (col + row) % SNAKE_PREVIEW_COLORS.length;
        const delayMs = ((col * 110 + row * 190) % 2400);
        return (
          <span
            key={idx}
            className="snake-cell h-2.5 w-2.5 rounded-[2px] sm:h-3 sm:w-3"
            style={{
              backgroundColor: SNAKE_PREVIEW_COLORS[wave],
              animationDelay: `${delayMs}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

export function App() {
  const [view, setView] = useState<'profile' | 'raw' | 'workflow'>('profile');
  const [copiedKey, setCopiedKey] = useState<'readme' | 'workflow' | null>(null);

  const activeSource = view === 'workflow' ? rawSnakeWorkflow : rawReadme;
  const activeFilename =
    view === 'workflow' ? PROFILE_META.snakeWorkflowPath : 'README.md';
  const sourceLines = activeSource.split('\n');

  async function handleCopy(text: string, key: 'readme' | 'workflow') {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  }

  return (
    <div className="aurora-bg min-h-screen text-[#e2e8f0]">
      {/* Sticky top bar */}
      <header className="sticky top-0 z-30 border-b border-[#312e81]/45 bg-[#04060d]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="aurora-border rounded-md p-[1px]">
              <div className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#070b16] text-[#00E5FF]">
                <Code2 className="h-4 w-4" />
              </div>
            </div>
            <a
              href="https://github.com/Jay208mane/Jay208mane"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm font-medium tracking-tight text-slate-200 transition hover:text-[#00E5FF]"
            >
              {PROFILE_META.repoPath}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {view === 'profile' && (
              <nav className="hidden items-center gap-5 text-sm text-slate-400 md:flex">
                <a href="#about" className="transition hover:text-[#00E5FF]">
                  About
                </a>
                <a href="#stack" className="transition hover:text-[#38BDF8]">
                  Tech Stack
                </a>
                <a href="#projects" className="transition hover:text-[#818CF8]">
                  Projects
                </a>
                <a href="#activity" className="transition hover:text-[#C084FC]">
                  Activity
                </a>
              </nav>
            )}

            <div className="inline-flex rounded-lg border border-[#312e81]/60 bg-[#090d1a] p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setView('profile')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                  view === 'profile'
                    ? 'bg-gradient-to-r from-[#00E5FF]/20 to-[#6366F1]/25 text-[#00E5FF]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                Profile
              </button>
              <button
                type="button"
                onClick={() => setView('raw')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                  view === 'raw'
                    ? 'bg-gradient-to-r from-[#6366F1]/25 to-[#A855F7]/25 text-[#C084FC]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" />
                README.md
              </button>
              <button
                type="button"
                onClick={() => setView('workflow')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                  view === 'workflow'
                    ? 'bg-gradient-to-r from-[#00E5FF]/20 to-[#A855F7]/25 text-[#38BDF8]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                snake.yml
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {view !== 'profile' ? (
          <section className="animate-fade-up overflow-hidden rounded-xl border border-[#312e81]/60 bg-[#070a14]">
            <div className="flex items-center justify-between border-b border-[#312e81]/50 bg-[#0b1021] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-[#00E5FF]" />
                <span>{activeFilename}</span>
                <span className="text-slate-500">
                  · {sourceLines.length} lines
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    activeSource,
                    view === 'workflow' ? 'workflow' : 'readme',
                  )
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#312e81] bg-[#070a14] px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
              >
                {copiedKey === (view === 'workflow' ? 'workflow' : 'readme') ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="overflow-x-auto p-4 font-mono text-xs leading-6">
              <table className="w-full border-collapse">
                <tbody>
                  {sourceLines.map((line, index) => (
                    <tr key={index} className="hover:bg-white/[0.025]">
                      <td className="w-10 select-none pr-4 text-right align-top text-slate-600">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre text-slate-300">
                        {line || ' '}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <div className="space-y-12">
            {/* Hero Banner */}
            <section className="animate-fade-up space-y-6 text-center">
              <div className="relative">
                <div className="aurora-border animate-glow-pulse absolute -inset-[2px] rounded-2xl blur-[6px] opacity-60" />
                <div className="aurora-border relative rounded-xl p-[1.5px]">
                  <div className="overflow-hidden rounded-[10.5px] bg-[#060913]">
                    <img
                      src={PROFILE_META.bannerSrc}
                      alt={PROFILE_META.bannerAlt}
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <ExternalImage
                  src={PROFILE_META.typingSvgUrl}
                  alt="MERN Stack Developer"
                  className="h-11 max-w-full"
                  fallback={
                    <p className="aurora-text font-mono text-base font-bold sm:text-lg">
                      {PROFILE_META.role}
                    </p>
                  }
                />
              </div>

              <div className="mx-auto max-w-2xl">
                <h1 className="font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                  {PROFILE_META.tagline}
                </h1>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {PROFILE_META.traits.map((trait, i) => {
                  const colors = [
                    'text-[#00E5FF] border-[#00E5FF]/30',
                    'text-[#38BDF8] border-[#38BDF8]/30',
                    'text-[#818CF8] border-[#818CF8]/30',
                    'text-[#C084FC] border-[#C084FC]/30',
                  ];
                  return (
                    <span
                      key={trait}
                      className={`rounded border bg-[#090d1a]/90 px-2.5 py-1 text-[11px] font-medium transition hover:-translate-y-0.5 ${colors[i % colors.length]}`}
                    >
                      {trait}
                    </span>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#6366f1]/15 transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                    style={{
                      background: link.bgGradient,
                      color: link.textColor,
                    }}
                  >
                    <SocialIcon id={link.id} />
                    <span>{link.label}</span>
                    <span className="opacity-80">· {link.handle}</span>
                  </a>
                ))}
              </div>
            </section>

            <div className="divider-line" />

            {/* About Me */}
            <section
              id="about"
              className="animate-fade-up scroll-mt-24"
              style={{ animationDelay: '80ms' }}
            >
              <div className="mb-6 flex items-center gap-2.5">
                <User className="h-5 w-5 text-[#00E5FF]" />
                <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                  About Me
                </h2>
              </div>

              <div className="space-y-6 rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-6 shadow-xl shadow-black/25 sm:p-7">
                <pre className="overflow-x-auto rounded-lg border border-[#312e81]/50 bg-[#050814] p-4 font-mono text-xs leading-6 text-slate-200 sm:text-sm">
                  <code>{PROFILE_META.bioSnippet}</code>
                </pre>

                <ul className="grid gap-3 sm:grid-cols-2">
                  {ABOUT_POINTS.map((point) => (
                    <li
                      key={point.id}
                      className="flex items-start gap-3 rounded-lg border border-[#1e2645] bg-[#060916] p-3.5 text-sm leading-relaxed text-slate-300 transition hover:border-[#6366F1]/55 hover:bg-[#090e21]"
                    >
                      <span className="mt-0.5 shrink-0">
                        <AboutIcon id={point.id} />
                      </span>
                      <span>{point.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <div className="divider-line" />

            {/* Tech Stack */}
            <section
              id="stack"
              className="animate-fade-up scroll-mt-24"
              style={{ animationDelay: '140ms' }}
            >
              <div className="mb-6 flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[#6366F1]" />
                <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                  Tech Stack
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="flex flex-col items-center rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-5 text-center transition duration-200 hover:-translate-y-1 hover:border-[#00E5FF]/50 hover:shadow-lg hover:shadow-[#00E5FF]/10"
                  >
                    <h3 className="mb-4 text-sm font-semibold text-white">
                      {group.title}
                    </h3>

                    <div className="flex min-h-[52px] items-center justify-center">
                      <ExternalImage
                        src={group.skillIconsUrl}
                        alt={group.alt}
                        className="h-11 max-w-full object-contain"
                        fallback={
                          <div className="flex flex-wrap justify-center gap-1.5">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="rounded border border-[#312e81]/70 bg-[#0d1226] px-2 py-1 text-xs font-medium text-slate-200"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        }
                      />
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-slate-400">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="divider-line" />

            {/* Featured Projects */}
            <section
              id="projects"
              className="animate-fade-up scroll-mt-24"
              style={{ animationDelay: '200ms' }}
            >
              <div className="mb-6 flex items-center gap-2.5">
                <FolderGit2 className="h-5 w-5 text-[#A855F7]" />
                <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                  Featured Projects
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {FEATURED_PROJECTS.map((project, idx) => (
                  <article
                    key={project.title}
                    className="group flex flex-col justify-between rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-6 transition duration-200 hover:-translate-y-1 hover:border-[#A855F7]/60 hover:shadow-xl hover:shadow-[#6366F1]/15"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white transition group-hover:text-[#00E5FF]">
                          {project.href ? (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5"
                            >
                              {project.title}
                              <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00E5FF]" />
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        {project.badges && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.badges.map((badge, bi) => (
                              <span
                                key={badge}
                                className={`rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                                  (idx + bi) % 2 === 0
                                    ? 'border-[#00E5FF]/35 bg-[#051120] text-[#00E5FF]'
                                    : 'border-[#A855F7]/35 bg-[#140a26] text-[#C084FC]'
                                }`}
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                    </div>

                    {project.technologies && (
                      <div className="mt-5 border-t border-[#1e2645] pt-4 text-xs text-slate-400">
                        <span className="font-semibold text-slate-200">
                          Technologies:{' '}
                        </span>
                        {project.technologies.join(' · ')}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-300/80">
                  More Work
                </h3>
                <div className="divide-y divide-[#1e2645]">
                  {MORE_PROJECTS.map((project) => (
                    <div
                      key={project.title}
                      className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.href ? (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-white transition hover:text-[#00E5FF]"
                            >
                              {project.title}
                              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                            </a>
                          ) : (
                            <span className="font-semibold text-white">
                              {project.title}
                            </span>
                          )}
                          {project.note && (
                            <span className="text-xs italic text-indigo-300/70">
                              ({project.note})
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-400">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="divider-line" />

            {/* GitHub Overview & Contribution Activity */}
            <section
              id="activity"
              className="animate-fade-up scroll-mt-24 space-y-10"
              style={{ animationDelay: '260ms' }}
            >
              <div>
                <div className="mb-6 flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-[#00E5FF]" />
                  <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                    GitHub Analytics
                  </h2>
                </div>

                <div className="rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-6">
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <ExternalImage
                      src={PROFILE_META.statsUrl}
                      alt="Jay's GitHub statistics"
                      className="h-[165px] max-w-full rounded-lg transition hover:scale-[1.01]"
                      fallback={
                        <div className="flex h-[130px] w-full max-w-sm flex-col items-center justify-center rounded-lg border border-dashed border-[#312e81] bg-[#050814] p-4 text-center">
                          <p className="text-sm font-medium text-slate-200">
                            GitHub Stats Card
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            External stat image unavailable right now.
                          </p>
                          <a
                            href="https://github.com/Jay208mane"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline"
                          >
                            View @Jay208mane on GitHub
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      }
                    />
                    <ExternalImage
                      src={PROFILE_META.topLangsUrl}
                      alt="Most used programming languages"
                      className="h-[165px] max-w-full rounded-lg transition hover:scale-[1.01]"
                      fallback={
                        <div className="flex h-[130px] w-full max-w-sm flex-col items-center justify-center rounded-lg border border-dashed border-[#312e81] bg-[#050814] p-4 text-center">
                          <p className="text-sm font-medium text-slate-200">
                            Most Used Languages
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            External language chart unavailable right now.
                          </p>
                        </div>
                      }
                    />
                  </div>

                  <div className="mt-4 flex justify-center">
                    <ExternalImage
                      src={PROFILE_META.streakUrl}
                      alt="GitHub contribution streak"
                      className="max-w-full rounded-lg transition hover:scale-[1.01]"
                      fallback={
                        <div className="flex w-full max-w-md flex-col items-center justify-center rounded-lg border border-dashed border-[#312e81] bg-[#050814] px-4 py-5 text-center">
                          <p className="text-sm font-medium text-slate-200">
                            GitHub Contribution Streak
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Live streak badge unavailable in this preview environment.
                          </p>
                        </div>
                      }
                    />
                  </div>

                  <div className="mt-4 flex justify-center">
                    <ExternalImage
                      src={PROFILE_META.activityGraphUrl}
                      alt="GitHub contribution activity graph"
                      className="w-full max-w-full rounded-lg transition hover:scale-[1.005]"
                      fallback={
                        <div className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#312e81] bg-[#050814] px-4 py-5 text-center">
                          <p className="text-sm font-medium text-slate-200">
                            Contribution Activity Graph
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Live graph unavailable in this preview environment.
                          </p>
                        </div>
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-6 flex items-center gap-2.5">
                  <Terminal className="h-5 w-5 text-[#A855F7]" />
                  <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                    Contribution Snake
                  </h2>
                </div>

                <div className="rounded-xl border border-[#312e81]/55 bg-[#080c18]/90 p-6 text-center">
                  <ExternalImage
                    src={PROFILE_META.snakeSvgUrl}
                    alt="GitHub contribution snake animation"
                    className="mx-auto max-w-full rounded-lg"
                    fallback={
                      <div className="mx-auto max-w-2xl space-y-4 rounded-xl border border-dashed border-[#6366F1]/50 bg-[#050814] p-6">
                        <SnakePreviewGrid />

                        <div>
                          <p className="text-sm font-semibold text-white">
                            {PROFILE_META.snakeFallbackTitle}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-slate-400">
                            Create{' '}
                            <code className="rounded bg-[#0d1226] px-1.5 py-0.5 font-mono text-[#00E5FF]">
                              .github/workflows/snake.yml
                            </code>{' '}
                            (included inside the collapsible Maintainer Note in{' '}
                            <code className="rounded bg-[#0d1226] px-1.5 py-0.5 font-mono text-[#C084FC]">
                              README.md
                            </code>{' '}
                            and added to this repo) and run it once to publish
                            the{' '}
                            <code className="rounded bg-[#0d1226] px-1.5 py-0.5 font-mono text-[#38BDF8]">
                              output
                            </code>{' '}
                            branch.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setView('workflow')}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#312e81] bg-[#0b1021] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
                          >
                            <FileCode2 className="h-3.5 w-3.5" />
                            View snake.yml
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(rawSnakeWorkflow, 'workflow')
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#A855F7] px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
                          >
                            {copiedKey === 'workflow' ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Copied Workflow
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Workflow YAML
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    }
                  />
                </div>
              </div>
            </section>

            <div className="divider-line" />

            {/* Connect Footer */}
            <footer className="pb-6 text-center">
              <h2 className="aurora-text font-[family-name:var(--font-display)] text-xl font-bold">
                Let&apos;s Connect &amp; Build Something Great
              </h2>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-[#6366f1]/15 transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                    style={{
                      background: link.bgGradient,
                      color: link.textColor,
                    }}
                  >
                    <SocialIcon id={link.id} />
                    <span>{link.label}</span>
                    <span className="opacity-80">
                      · {link.id === 'github' ? 'Jay208mane' : 'Jay Mane'}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 space-y-1">
                <p className="text-sm font-semibold text-white">
                  {PROFILE_META.closingTitle}
                </p>
                <p className="text-xs italic text-indigo-200/70">
                  {PROFILE_META.closingTagline}
                </p>
              </div>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
