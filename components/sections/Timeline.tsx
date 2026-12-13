"use client"

import { timelineData } from "@/lib/data/timeline"
import { useLanguage } from "@/contexts/LanguageContext"
import { Chapter } from "@/components/ui/Chapter"
import Link from "next/link"

const years = [...new Set(timelineData.map((entry) => entry.year))].reverse()

export default function Timeline() {
  const { lang, t } = useLanguage()
  const en = lang === "en"
  return (
    <section className="folio" id="timeline">
      <div className="year-window" aria-hidden="true">
        <div className="year-track">
          {years.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
      </div>
      <Chapter
        number="04"
        label={t.timeline_label}
        title={en ? "Career" : "Minha"}
        accent={en ? "milestones" : "trajetória"}
      />
      {timelineData
        .slice()
        .reverse()
        .map((item, i) => (
          <details className="milestone" key={item.label} open={i === 0}>
            <summary>
              <time>{item.year}</time>
              <strong>{en ? item.label_en : item.label}</strong>
              <span>{en ? item.description_en : item.description}</span>
            </summary>
            <p>{en ? (item.detail_en ?? item.detail) : item.detail}</p>
          </details>
        ))}
      <Link className="gold-link" href="/now">
        {en ? "What I'm working on" : "O que estou fazendo agora"} ↗
      </Link>
    </section>
  )
}
