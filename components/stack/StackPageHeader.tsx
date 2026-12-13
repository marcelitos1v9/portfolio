"use client"

import { PageTitle } from "@/components/ui/Chapter"

import { useLanguage } from "@/contexts/LanguageContext"

export default function StackPageHeader() {
  const { t } = useLanguage()

  return (
    <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
      <span
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: "0.625rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--color-muted)",
          display: "block",
          marginBottom: "0.75rem",
        }}
      >
        {t.stack_label}
      </span>
      <PageTitle title={t.stack_heading} />
    </div>
  )
}
