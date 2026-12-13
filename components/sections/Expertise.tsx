"use client"

import Link from "next/link"
import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { Chapter } from "@/components/ui/Chapter"

export default function Expertise() {
  const { lang, t } = useLanguage()
  const [index, select] = useState(0)
  const pt = lang === "pt"
  const stages = [
    [
      t.expertise_ingestion,
      "Datastream · Pub/Sub",
      pt
        ? "Cada evento traz o medidor, o horário e a leitura acumulada."
        : "Each event carries a meter ID, timestamp and cumulative reading.",
      "SAP ERP → M-001",
    ],
    [
      t.expertise_staging,
      "Raw Zone · SQL",
      pt
        ? "Guardo os valores originais, inclusive campos vazios e registros repetidos."
        : "I retain the original values, including missing and duplicate records.",
      pt ? "10 leituras brutas" : "10 raw readings",
    ],
    [
      t.expertise_bronze,
      "TRY_CAST · ROW_NUMBER",
      pt
        ? "Removo uma leitura nula, uma inválida e uma duplicada. Converto os valores para números."
        : "I remove a null, an invalid value and a duplicate, then convert readings to numbers.",
      pt ? "7 leituras válidas" : "7 valid readings",
    ],
    [
      t.expertise_silver,
      "LAG · PARTITION BY",
      pt
        ? "Subtraio a leitura anterior de cada medidor. No M-001, o consumo entre 8h e 9h foi de 2,7 kWh."
        : "I subtract each meter’s previous reading. M-001 used 2.7 kWh between 8 and 9 am.",
      pt ? "145,2 − 142,5 = 2,7 kWh" : "145.2 − 142.5 = 2.7 kWh",
    ],
    [
      t.expertise_gold,
      "SUM · GROUP BY",
      pt
        ? "Somo os intervalos por unidade e dia. A unidade de São Paulo registrou dois intervalos de 2,7 kWh."
        : "I total the intervals by site and day. The São Paulo site recorded two intervals of 2.7 kWh.",
      pt ? "CD-SP-01 · 5,4 kWh" : "CD-SP-01 · 5.4 kWh",
    ],
  ]
  const [name, tech, detail, sample] = stages[index]
  return (
    <section id="expertise" className="folio">
      <Chapter number="02" label={t.expertise_label} title="Medallion" accent="Architecture" />
      <div className="pipeline">
        <div className="steps">
          {stages.map(([label], i) => (
            <button key={label} aria-pressed={index === i} onClick={() => select(i)}>
              <small>0{i + 1}</small>
              {label}
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <div className="stage">
          <div className="strata">
            {stages.map(([label], i) => (
              <button
                key={label}
                className="plate"
                aria-label={label}
                aria-pressed={i === index}
                tabIndex={-1}
                onClick={() => select(i)}
                style={{
                  bottom: i * 16 + 1 + "%",
                  translate: i === index ? "6% 0" : i > index ? "0 -6%" : "0 6%",
                }}
              >
                <svg viewBox="0 0 300 140" aria-hidden="true">
                  <defs>
                    <linearGradient id={"metal" + i} x2="1" y2=".3">
                      <stop stopColor="currentColor" stopOpacity=".06" />
                      <stop offset=".56" stopColor="currentColor" stopOpacity=".36" />
                      <stop offset="1" stopColor="currentColor" stopOpacity=".1" />
                    </linearGradient>
                    <pattern id={"mesh" + i} width="20" height="8" patternUnits="userSpaceOnUse">
                      <path
                        d="M0 4 10 0 20 4 10 8Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth=".45"
                        opacity=".55"
                      />
                      <circle cx="10" cy="0" r=".9" fill="currentColor" />
                    </pattern>
                  </defs>
                  <path
                    d="M4 60 150 2 296 60V78L150 137 4 78Z"
                    fill="#101012"
                    stroke="currentColor"
                  />
                  <path d="M4 60 150 119 296 60V78L150 137 4 78Z" fill={"url(#metal" + i + ")"} />
                  <path
                    d="M4 60 150 2 296 60 150 119Z"
                    fill={"url(#metal" + i + ")"}
                    stroke="currentColor"
                  />
                  <path d="M4 60 150 2 296 60 150 119Z" fill={"url(#mesh" + i + ")"} />
                  <path
                    d="M150 119V137M8 71 150 129 292 71"
                    fill="none"
                    stroke="currentColor"
                    opacity=".45"
                  />
                  <path
                    className="trace"
                    d="M8 71 150 129 292 71"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <g transform="matrix(1 .4 0 1 26 78)" fill="currentColor">
                    {[0, 6, 12, 18].map((n) => (
                      <circle key={n} cx={n} r="1.6" />
                    ))}
                    <text x="85" y="4" fontSize="11" fontFamily="monospace">
                      0{i + 1}
                    </text>
                  </g>
                </svg>
              </button>
            ))}
          </div>
          <div className="stage-copy" aria-live="polite" key={name}>
            <small>
              0{index + 1} / 05 · {pt ? "Exemplo simulado" : "Simulated example"}
            </small>
            <h3>{name}</h3>
            <p>{detail}</p>
            <div className="sample">{sample}</div>
            <small>{tech}</small>
          </div>
        </div>
      </div>
      <Link className="gold-link" href="/playground">
        {t.expertise_try_link}
      </Link>
    </section>
  )
}
