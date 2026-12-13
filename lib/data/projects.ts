export type ProjectEntry = {
  index: string
  slug: string
  name: string
  role: string
  role_en: string
  period: string
  context: string
  context_en: string
  summary: string
  summary_en: string
  bullets: string[]
  bullets_en: string[]
  tags: string[]
  link?: string
  repo?: string
  /** Optional Mermaid diagram source rendered on the project's detail page. */
  diagram?: {
    chart: string
    caption: string
    caption_en: string
  }
}

export const projectsData: ProjectEntry[] = [
  {
    index: "01",
    slug: "calmwave",
    name: "CalmWave",
    role: "Co-fundador · Engenheiro de Software",
    role_en: "Co-founder · Software Engineer",
    period: "2023 – Presente",
    context: "vvAi Startup · Tecnologia assistiva · V2",
    context_en: "vvAi Startup · Assistive technology · V2",
    summary:
      "O CalmWave 2 reduz o ruído da sala de aula para que alunos com transtorno do processamento auditivo central (TPAC) possam acompanhar a fala do professor. O áudio é processado em tempo real no próprio Android, mesmo sem internet.",
    summary_en:
      "CalmWave 2 reduces classroom noise to help students with central auditory processing disorder (CAPD) follow their teacher’s voice. It processes live audio directly on Android, even offline.",
    bullets: [
      "Escuta ao vivo com GTCRN e ONNX Runtime no Android, do microfone aos fones, sem enviar o áudio a um servidor.",
      "Gravação local de aulas com controles para repetir trechos e ajustar a velocidade de reprodução.",
      "Dados locais no Room e sincronização opcional com o Supabase via WorkManager.",
      "Backend em Python e FastAPI para reprocessar gravações e gerenciar contas.",
    ],
    bullets_en: [
      "Live listening with GTCRN and ONNX Runtime on Android, from microphone to headphones without streaming audio to a server.",
      "Local class recordings with controls for repeating passages and adjusting playback speed.",
      "Local data in Room with optional Supabase sync via WorkManager.",
      "Python and FastAPI backend for recording reprocessing and account management.",
    ],
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "ONNX Runtime",
      "GTCRN",
      "Room",
      "Supabase",
      "WorkManager",
      "FastAPI",
    ],
    link: "https://calmwave-landingpage.vercel.app",
    repo: "https://github.com/vvAi-Startup",
    diagram: {
      chart: `flowchart TB
  subgraph Android
    MIC[AudioRecord] --> MODEL[GTCRN · ONNX Runtime] --> OUT[AudioTrack]
    MODEL --> LOCAL[Room · Media3]
  end
  LOCAL <-.-> WORK[WorkManager]
  WORK <-.-> CLOUD[Supabase]
  CLOUD <--> API[FastAPI]
  classDef ml fill:#E8C547,stroke:#E8C547,color:#0D0D0D;
  class MODEL ml;`,
      caption:
        "A escuta ao vivo funciona no Android. As linhas pontilhadas indicam a sincronização opcional das gravações.",
      caption_en: "Live listening runs on Android. Dotted lines indicate optional recording sync.",
    },
  },
]
