"use client"

import Link from "next/link"
import DataLandscape from "@/components/ui/DataLandscape"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Hero() {
  const { t, lang } = useLanguage()
  return (
    <section className="intro">
      <DataLandscape />
      <div className="intro-copy">
        <p className="discipline">Data Engineer &nbsp;/&nbsp; Full Stack &nbsp;/&nbsp; AI</p>
        <h1 aria-label={t.hero_name_aria}>
          Marcelo
          <br />
          <span>Augusto</span>
        </h1>
        <p className="summary">
          {t.hero_subtitle_line1}
          <br />
          {t.hero_subtitle_line2}
        </p>
        <div className="actions">
          <a href="#projects" aria-label={t.hero_cta_primary_aria}>
            {t.hero_cta_primary}
          </a>
          <Link href="/stack" aria-label={t.hero_cta_secondary_aria}>
            {t.hero_cta_secondary}
          </Link>
          <a
            href={`/cv?lang=${lang}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero_cta_cv_aria}
          >
            {t.hero_cta_cv} ↓
          </a>
        </div>
      </div>
      <div className="intro-base">
        <span>{t.hero_location}</span>
        <a href="#about">{lang === "pt" ? "Sobre mim" : "About me"} ↓</a>
      </div>
    </section>
  )
}
