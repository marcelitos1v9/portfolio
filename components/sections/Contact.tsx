"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"

const EMAIL = "marceloaugustocge@gmail.com"

export default function Contact() {
  const { t, lang } = useLanguage()
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = "mailto:" + EMAIL
    }
  }

  return (
    <section id="contact" className="outro">
      <div className="folio-label"><span>05</span> / {t.nav_contact}</div>
      <h2>{t.contact_heading}</h2>
      <div className="email">
        <a href={"mailto:" + EMAIL}>{EMAIL}</a>
        <button onClick={copyEmail} aria-live="polite">
          {copied ? t.contact_copied : t.contact_copy_aria_default}
        </button>
      </div>
      <div className="socials">
        <a href="https://www.linkedin.com/in/marcelo-augusto-oo/">LinkedIn ↗</a>
        <a href="https://github.com/marcelitos1v9">GitHub ↗</a>
        <a href={`/cv?lang=${lang}`} aria-label={t.contact_cv_aria}>
          {t.contact_cv}
        </a>
      </div>
    </section>
  )
}
