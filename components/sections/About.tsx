"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/LanguageContext"
import { Chapter } from "@/components/ui/Chapter"

export default function About() {
  const { lang, t } = useLanguage()
  const pt = lang === "pt"
  const paths = [
    {
      id: "expertise",
      title: pt ? "Engenharia de dados" : "Data engineering",
      body: pt
        ? "Na Compass UOL, construí e operei um data lake no Google Cloud para o setor de óleo e gás. Integrei o SAP ERP ao BigQuery e automatizei as transformações com Dataform."
        : "At Compass UOL, I built and operated a Google Cloud data lake for the oil and gas sector. I connected SAP ERP to BigQuery and automated transformations with Dataform.",
    },
    {
      id: "projects",
      title: "CalmWave 2",
      body: pt
        ? "Como cofundador do CalmWave, desenvolvo tecnologia para reduzir o ruído da sala de aula. O áudio é processado no próprio celular, mesmo sem internet."
        : "As a CalmWave co-founder, I build technology that reduces classroom noise. Audio is processed directly on the phone, even offline.",
    },
  ]

  return (
    <section id="about" className="folio">
      <div className="about-grid">
        <div className="portrait-scene">
          <Chapter
            number="01"
            label={t.about_label}
            title={pt ? "Além dos" : "Beyond"}
            accent={pt ? "dados" : "data"}
          />
          <div className="aisle">
            <Image
              src="/datacenter.webp"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 65vw"
            />
          </div>
        </div>
        <div className="bio">
          <p>
            {pt ? "Sou Marcelo Augusto, " : "I’m Marcelo Augusto, a "}
            <strong>{pt ? "engenheiro de dados" : "data engineer"}</strong>
            {pt ? " e desenvolvedor full-stack." : " and full-stack developer."}
          </p>
          <div className="bio-paths">
            {paths.map(({ id, title, body }) => (
              <a key={id} href={"#" + id} aria-label={title}>
                <span>{title}</span>
                <p>{body}</p>
                <span aria-hidden="true">↘</span>
              </a>
            ))}
          </div>
          <dl className="facts">
            <div>
              <dt>{t.about_fact_edu_label}</dt>
              <dd>{t.about_fact_edu_value}</dd>
            </div>
            <div>
              <dt>{t.about_fact_loc_label}</dt>
              <dd>{t.about_fact_loc_value}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
