export type Lang = "pt" | "en"

const pt = {
  // Navbar
  nav_stack: "Stack",
  nav_contact: "Contato",
  nav_projects: "CalmWave",
  nav_playground: "Playground",

  // Hero
  hero_subtitle_line1: "Construo pipelines de dados no Google Cloud.",
  hero_subtitle_line2: "Transformo dados brutos em métricas confiáveis.",
  hero_location: "Registro, SP · Brasil",
  hero_cta_primary: "Ver CalmWave →",
  hero_cta_primary_aria: "Ver CalmWave",
  hero_cta_secondary: "Ver stack",
  hero_cta_secondary_aria: "Ver stack técnica completa",
  hero_cta_cv: "Baixar CV",
  hero_cta_cv_aria: "Baixar currículo em PDF",
  hero_name_aria: "Marcelo Augusto",

  // About
  about_label: "Sobre",
  about_fact_edu_label: "Formação",
  about_fact_edu_value: "DSM · Fatec Registro (cursando)",
  about_fact_loc_label: "Localização",
  about_fact_loc_value: "Registro, SP — Brasil",

  // Expertise
  expertise_label: "Expertise",
  expertise_heading: "Medallion Architecture",
  expertise_scroll: "← deslize →",
  expertise_ingestion: "Ingestão",
  expertise_staging: "Staging",
  expertise_bronze: "Bronze",
  expertise_silver: "Silver",
  expertise_gold: "Gold",
  expertise_try_link: "Executar exemplo em SQL →",
  expertise_tech_validation: "Validação",
  expertise_tech_partitions: "Partições",

  // Timeline
  timeline_label: "Trajetória",
  timeline_heading: "Marcos de carreira",
  timeline_expand_aria: "Mostrar detalhes",
  timeline_collapse_aria: "Ocultar detalhes",

  // Projects
  projects_label: "CalmWave",
  projects_heading: "Trabalho que ficou em produção.",
  projects_view: "Visitar site ↗",
  projects_github: "GitHub ↗",
  projects_detail_link: "Explorar projeto →",
  project_back: "← Voltar ao portfólio",
  projects_gh_updated: "atualizado",
  projects_gh_stars_aria: "estrelas no GitHub",
  projects_gh_live: "Dados ao vivo do GitHub",

  // Contact
  contact_heading: "Vamos conversar.",
  contact_body: "Se você tem um desafio de dados interessante, estou disponível para conversar.",
  contact_copied: "Copiado ✓",
  contact_copy_aria_default: "Copiar endereço de email",
  contact_copy_aria_done: "Email copiado!",
  contact_cv: "Baixar CV ↓",
  contact_cv_aria: "Baixar currículo em PDF",

  // Stack page
  stack_label: "/stack",
  stack_heading: "Stack técnica.",
  stack_tab_list: "Tecnologias",
  stack_tab_detail: "Detalhe",
  stack_back: "← Voltar",
  stack_search_placeholder: "Buscar tecnologias…",
  stack_search_aria: "Buscar na stack",
  stack_no_results: "Nenhuma tecnologia encontrada",
  stack_results_count: (n: number) =>
    n === 1 ? "1 resultado" : `${n} resultados`,

  // BackToTop
  backtotop_aria: "Voltar ao topo",

  // Playground SQL editor
  playground_editor_label: "Sua vez",
  playground_editor_heading: "Rode seu próprio SQL.",
  playground_editor_subtitle:
    "As tabelas staging_meter_readings, bronze_meter_readings, silver_meter_consumption e gold_consumption_by_site estão disponíveis assim que o pipeline rodar.",
  playground_editor_run: "▶ Executar",
  playground_editor_clear: "Limpar",
  playground_editor_examples: "Exemplos",
  playground_editor_error: "Erro de SQL",
  playground_editor_aria: "Editor SQL — escreva uma query DuckDB",
  playground_editor_share: "Compartilhar",
  playground_editor_shared: "Link copiado ✓",

  // Now page
  nav_now: "Now",
  now_label: "/now",
  now_heading: "No que estou trabalhando agora.",
  now_subtitle:
    "Inspirado em nownownow.com. Atualizado manualmente conforme o foco muda — não é blog nem feed automatizado.",
  now_updated: "Atualizado em",
  now_activity_title: "Atividade recente no GitHub",
  now_activity_empty: "Sem atividade pública recente.",

  // Command palette
  cmd_placeholder: "Buscar comandos ou ir para…",
  cmd_empty: "Nenhum comando encontrado",
  cmd_group_nav: "Navegar",
  cmd_group_actions: "Ações",
  cmd_group_links: "Links",
  cmd_go_home: "Início",
  cmd_go_about: "Sobre",
  cmd_go_expertise: "Medallion Architecture",
  cmd_go_projects: "CalmWave",
  cmd_go_timeline: "Trajetória",
  cmd_go_stack: "Stack técnica",
  cmd_go_playground: "Playground SQL",
  cmd_go_now: "Now",
  cmd_go_contact: "Contato",
  cmd_download_cv: "Baixar CV (PDF)",
  cmd_copy_email: "Copiar email",
  cmd_copied: "Email copiado ✓",
  cmd_toggle_lang: "Mudar para English",
  cmd_hint_nav: "navegar",
  cmd_hint_select: "selecionar",
  cmd_hint_close: "fechar",
  cmd_open_aria: "Abrir paleta de comandos",
  cmd_title: "Paleta de comandos",

}

const en: typeof pt = {
  nav_stack: "Stack",
  nav_contact: "Contact",
  nav_projects: "CalmWave",
  nav_playground: "Playground",

  hero_subtitle_line1: "I build data pipelines on Google Cloud.",
  hero_subtitle_line2: "I turn raw data into reliable metrics.",
  hero_location: "Registro, SP · Brazil",
  hero_cta_primary: "View CalmWave →",
  hero_cta_primary_aria: "View CalmWave",
  hero_cta_secondary: "View stack",
  hero_cta_secondary_aria: "View full technical stack",
  hero_cta_cv: "Download CV",
  hero_cta_cv_aria: "Download résumé as PDF",
  hero_name_aria: "Marcelo Augusto",

  about_label: "About",
  about_fact_edu_label: "Education",
  about_fact_edu_value: "DSM · Fatec Registro (ongoing)",
  about_fact_loc_label: "Location",
  about_fact_loc_value: "Registro, SP — Brazil",

  expertise_label: "Expertise",
  expertise_heading: "Medallion Architecture",
  expertise_scroll: "← swipe →",
  expertise_ingestion: "Ingestion",
  expertise_staging: "Staging",
  expertise_bronze: "Bronze",
  expertise_silver: "Silver",
  expertise_gold: "Gold",
  expertise_try_link: "Run the SQL example →",
  expertise_tech_validation: "Validation",
  expertise_tech_partitions: "Partitions",

  timeline_label: "Career",
  timeline_heading: "Career milestones",
  timeline_expand_aria: "Show details",
  timeline_collapse_aria: "Hide details",

  projects_label: "CalmWave",
  projects_heading: "Work that shipped to production.",
  projects_view: "Visit website ↗",
  projects_github: "GitHub ↗",
  projects_detail_link: "Explore project →",
  project_back: "← Back to portfolio",
  projects_gh_updated: "updated",
  projects_gh_stars_aria: "stars on GitHub",
  projects_gh_live: "Live data from GitHub",

  contact_heading: "Let's talk.",
  contact_body: "If you have an interesting data challenge, I'm available to connect.",
  contact_copied: "Copied ✓",
  contact_copy_aria_default: "Copy email address",
  contact_copy_aria_done: "Email copied!",
  contact_cv: "Download CV ↓",
  contact_cv_aria: "Download résumé as PDF",

  stack_label: "/stack",
  stack_heading: "Technical stack.",
  stack_tab_list: "Technologies",
  stack_tab_detail: "Detail",
  stack_back: "← Back",
  stack_search_placeholder: "Search technologies…",
  stack_search_aria: "Search stack",
  stack_no_results: "No technologies found",
  stack_results_count: (n: number) =>
    n === 1 ? "1 result" : `${n} results`,

  backtotop_aria: "Back to top",

  playground_editor_label: "Your turn",
  playground_editor_heading: "Run your own SQL.",
  playground_editor_subtitle:
    "The tables staging_meter_readings, bronze_meter_readings, silver_meter_consumption and gold_consumption_by_site become available once the pipeline has run.",
  playground_editor_run: "▶ Run",
  playground_editor_clear: "Clear",
  playground_editor_examples: "Examples",
  playground_editor_error: "SQL error",
  playground_editor_aria: "SQL editor — write a DuckDB query",
  playground_editor_share: "Share",
  playground_editor_shared: "Link copied ✓",

  nav_now: "Now",
  now_label: "/now",
  now_heading: "What I'm working on right now.",
  now_subtitle:
    "Inspired by nownownow.com. Updated manually as focus shifts — not a blog, not an automated feed.",
  now_updated: "Updated on",
  now_activity_title: "Recent GitHub activity",
  now_activity_empty: "No recent public activity.",

  // Command palette
  cmd_placeholder: "Search commands or jump to…",
  cmd_empty: "No commands found",
  cmd_group_nav: "Navigate",
  cmd_group_actions: "Actions",
  cmd_group_links: "Links",
  cmd_go_home: "Home",
  cmd_go_about: "About",
  cmd_go_expertise: "Medallion Architecture",
  cmd_go_projects: "CalmWave",
  cmd_go_timeline: "Career",
  cmd_go_stack: "Technical stack",
  cmd_go_playground: "SQL Playground",
  cmd_go_now: "Now",
  cmd_go_contact: "Contact",
  cmd_download_cv: "Download CV (PDF)",
  cmd_copy_email: "Copy email",
  cmd_copied: "Email copied ✓",
  cmd_toggle_lang: "Switch to Português",
  cmd_hint_nav: "navigate",
  cmd_hint_select: "select",
  cmd_hint_close: "close",
  cmd_open_aria: "Open command palette",
  cmd_title: "Command palette",

}

export const i18n = { pt, en }
export type Translations = typeof pt
