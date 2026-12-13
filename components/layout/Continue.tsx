"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Continue({ page }: { page: "stack" | "playground" | "now" }) {
  const { lang, t } = useLanguage()
  const pt = lang === "pt"
  const paths = {
    stack: {
      back: "/#about",
      label: t.about_label,
      next: "/playground",
      title: pt ? "Experimentar o SQL" : "Try the SQL playground",
    },
    playground: {
      back: "/#expertise",
      label: t.expertise_heading,
      next: "/#projects",
      title: pt ? "Conhecer o CalmWave" : "Explore CalmWave",
    },
    now: {
      back: "/#timeline",
      label: t.timeline_label,
      next: "/#contact",
      title: t.contact_heading,
    },
  }
  const { back, label, next, title } = paths[page]
  return (
    <nav className="continue" aria-label={pt ? "Continuar explorando" : "Keep exploring"}>
      <Link href={back}>← {label}</Link>
      <Link href={next}>
        {title} <span aria-hidden="true">↗</span>
      </Link>
    </nav>
  )
}
