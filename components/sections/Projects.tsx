"use client"

import SoundStage from "@/components/ui/SoundStage"
import Image from "next/image"
import Link from "next/link"
import { Chapter } from "@/components/ui/Chapter"
import { projectsData, type ProjectEntry } from "@/lib/data/projects"
import type { RepoStats } from "@/lib/data/github"
import { useLanguage } from "@/contexts/LanguageContext"

// Decorative envelope at the boundary between data engineering and audio.
const envelope = Array.from({ length: 161 }, (_, i) => {
  const x = i / 160
  const peak = (center: number, width: number) => Math.exp(-(((x - center) / width) ** 2))
  const level = peak(0.24, 0.065) * 0.6 + peak(0.49, 0.12) * 0.97 + peak(0.76, 0.07) * 0.65
  return Math.round(2 + level * (14 + 28 * Math.sin(i * 1.14) ** 2))
})

function AudioBoundary() {
  return (
    <svg
      className="audio-boundary"
      viewBox="0 0 1600 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 50H1600" stroke="currentColor" opacity=".35" />
      {envelope.map((height, i) => (
        <path
          key={i}
          d={`M${i * 10} ${50 - height}v${height * 2}`}
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

export default function Projects({
  githubStats = {},
}: {
  githubStats?: Record<string, RepoStats>
}) {
  const [active] = projectsData
  const { lang, t } = useLanguage()
  return (
    <section id="projects" className="folio">
      <AudioBoundary />
      <div className="case-layout">
        <div className="case-copy">
          <Chapter
            number="03"
            label={lang === "pt" ? "Projeto em destaque" : "Featured project"}
            title="Calm"
            accent="Wave"
          />
          <ProjectDetail project={active} lang={lang} t={t} stats={githubStats[active.slug]} />
        </div>
        <SoundStage>
          <Link
            href={`/projects/${active.slug}`}
            className="audio-art"
            aria-label={t.projects_detail_link}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              e.currentTarget.style.setProperty(
                "--beam",
                ((e.clientX - rect.left) / rect.width) * 100 + "%"
              )
              e.currentTarget.style.setProperty(
                "--x",
                ((e.clientX - rect.left) / rect.width - 0.5) * 36 + "px"
              )
              e.currentTarget.style.setProperty(
                "--y",
                ((e.clientY - rect.top) / rect.height - 0.5) * 36 + "px"
              )
            }}
          >
            <Image
              src="/headphones.webp"
              width={1280}
              height={1280}
              alt=""
              sizes="(max-width: 800px) 85vw, 45vw"
            />
            <span aria-hidden="true">↗</span>
          </Link>
        </SoundStage>
      </div>
    </section>
  )
}

function ProjectDetail({
  project,
  lang,
  t,
  stats,
}: {
  project: ProjectEntry
  lang: string
  t: {
    projects_view: string
    projects_github: string
    projects_detail_link: string
    projects_gh_updated: string
    projects_gh_stars_aria: string
    projects_gh_live: string
  }
  stats?: RepoStats
}) {
  const role = lang === "en" ? project.role_en : project.role
  const context = lang === "en" ? project.context_en : project.context
  const summary = lang === "en" ? project.summary_en : project.summary

  return (
    <div>
      {/* Live GitHub stats — only when the repo resolved server-side */}
      {stats && <GithubStatsRow stats={stats} lang={lang} t={t} />}

      {/* Context + role */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "1.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
          }}
        >
          {role}
        </span>
        <span style={{ color: "var(--color-muted)", fontSize: "0.625rem" }}>·</span>
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.1em",
            color: "var(--color-muted)",
          }}
        >
          {context}
        </span>
      </div>

      {/* Summary */}
      <p
        style={{
          fontFamily: "var(--font-dm-sans)",
          fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
          color: "var(--color-body)",
          lineHeight: 1.8,
          marginBottom: "2rem",
          maxWidth: "560px",
        }}
      >
        {summary}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.625rem",
              letterSpacing: "0.1em",
              color: "var(--color-muted)",
              border: "1px solid var(--color-border)",
              padding: "0.3rem 0.7rem",
              textTransform: "uppercase",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link className="gold-link" href={`/projects/${project.slug}`}>
          {t.projects_detail_link}
        </Link>
        {project.link && <ProjectLink href={project.link}>{t.projects_view}</ProjectLink>}
        {project.repo && (
          <ProjectLink href={project.repo} muted>
            {t.projects_github}
          </ProjectLink>
        )}
      </div>
    </div>
  )
}

/** Human-readable "x days/months ago" using the platform Intl formatter. */
function relativeTime(iso: string, lang: string): string {
  if (!iso) return ""
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return ""
  const diffMs = then - Date.now()
  const rtf = new Intl.RelativeTimeFormat(lang === "en" ? "en" : "pt-BR", { numeric: "auto" })
  const abs = Math.abs(diffMs)
  const day = 86_400_000
  if (abs < day) return rtf.format(Math.round(diffMs / 3_600_000), "hour")
  if (abs < 30 * day) return rtf.format(Math.round(diffMs / day), "day")
  if (abs < 365 * day) return rtf.format(Math.round(diffMs / (30 * day)), "month")
  return rtf.format(Math.round(diffMs / (365 * day)), "year")
}

// Language → dot color, matching common GitHub language colors.
const LANG_COLOR: Record<string, string> = {
  Go: "#00ADD8",
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Kotlin: "#A97BFF",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Shell: "#89E051",
}

function GithubStatsRow({
  stats,
  lang,
  t,
}: {
  stats: RepoStats
  lang: string
  t: { projects_gh_updated: string; projects_gh_stars_aria: string; projects_gh_live: string }
}) {
  const itemStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
    fontFamily: "var(--font-dm-mono)",
    fontSize: "0.7rem",
    letterSpacing: "0.05em",
    color: "var(--color-muted)",
  }
  return (
    <div
      title={t.projects_gh_live}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1.25rem",
        paddingBottom: "1rem",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      {/* Live indicator */}
      <span style={{ ...itemStyle, color: "var(--color-accent)" }}>
        <span
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--color-accent)",
            boxShadow: "0 0 6px var(--color-accent)",
          }}
        />
        GitHub
      </span>

      <span style={itemStyle}>
        <span aria-hidden="true">★</span>
        <span aria-label={`${stats.stars} ${t.projects_gh_stars_aria}`}>{stats.stars}</span>
      </span>

      {stats.forks > 0 && (
        <span style={itemStyle}>
          <span aria-hidden="true">⑂</span>
          {stats.forks}
        </span>
      )}

      {stats.language && (
        <span style={itemStyle}>
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: LANG_COLOR[stats.language] ?? "var(--color-decorative)",
            }}
          />
          {stats.language}
        </span>
      )}

      {stats.pushedAt && (
        <span style={itemStyle}>
          {t.projects_gh_updated} {relativeTime(stats.pushedAt, lang)}
        </span>
      )}
    </div>
  )
}

function ProjectLink({
  href,
  children,
  muted,
}: {
  href: string
  children: React.ReactNode
  muted?: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.75rem",
        letterSpacing: "0.08em",
        color: muted ? "var(--color-body)" : "var(--color-heading)",
        textDecoration: "none",
        border: `1px solid ${muted ? "var(--color-border)" : "var(--color-accent)"}`,
        padding: "0.5rem 1rem",
        transition: "border-color 0.2s, color 0.2s",
        display: "inline-flex",
        alignItems: "center",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-accent)"
        e.currentTarget.style.color = "var(--color-accent)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = muted ? "var(--color-border)" : "var(--color-accent)"
        e.currentTarget.style.color = muted ? "var(--color-body)" : "var(--color-heading)"
      }}
    >
      {children}
    </a>
  )
}
