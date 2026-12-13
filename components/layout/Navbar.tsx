"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"
import { useLenis } from "@/components/ui/LenisProvider"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { lang, setLang, t } = useLanguage()
  const lenis = useLenis()

  const [section, setSection] = useState("")
  const links = [
    { href: "/#about", label: t.about_label },
    { href: "/#expertise", label: t.expertise_label },
    { href: "/#projects", label: t.nav_projects },
    { href: "/#timeline", label: t.timeline_label },
    { href: "/#contact", label: t.nav_contact },
    { href: "/stack", label: t.nav_stack },
    { href: "/playground", label: t.nav_playground },
    { href: "/now", label: t.nav_now },
  ]
  const current =
    pathname === "/" ? section : pathname.startsWith("/projects/") ? "/#projects" : pathname
  const SectionLink = pathname === "/" ? "a" : Link
  const active = links.find((link) => link.href === current)
  function navCurrent(href: string) {
    if (href === pathname) return "page"
    if (href === current) return "location"
  }

  useEffect(() => {
    const sections =
      pathname === "/"
        ? Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"))
        : []
    function update() {
      setScrolled(window.scrollY > 40)
      if (!sections.length) return
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const active = sections
        .filter((node) => node.getBoundingClientRect().top <= window.innerHeight * 0.33 || atEnd)
        .at(-1)
      setSection(active ? "/#" + active.id : "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Lock scroll when mobile menu is open. Use Lenis stop() because Lenis
  // keeps a virtualized scroll loop; setting body.overflow=hidden alone
  // doesn't actually freeze the page.
  useEffect(() => {
    if (open) {
      lenis?.stop()
      document.body.style.overflow = "hidden"
    } else {
      lenis?.start()
      document.body.style.overflow = ""
    }
    return () => {
      lenis?.start()
      document.body.style.overflow = ""
    }
  }, [open, lenis])

  // Close the menu on route change (e.g. /stack → /). Adjusting state during
  // render is React's documented answer here — an effect would paint the open
  // menu over the new page for a frame first.
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (menuPathname !== pathname) {
    setMenuPathname(pathname)
    setOpen(false)
  }

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 clamp(1.5rem, 5vw, 4rem)",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
          background: scrolled || open ? "rgba(13,13,13,0.95)" : "transparent",
          backdropFilter: scrolled || open ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled || open ? "blur(12px)" : "none",
          borderBottom:
            scrolled || open ? "1px solid var(--color-border)" : "1px solid transparent",
        }}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={t.cmd_go_home}
          style={{
            fontSize: "1.65rem",
            fontStyle: "italic",
            fontWeight: 1000,
            color: "var(--color-heading)",
            letterSpacing: "-0.1em",
            textDecoration: "none",
            minHeight: "auto",
          }}
        >
          MA<span style={{ color: "var(--color-accent)" }}>A</span>
        </Link>

        <nav
          aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}
          style={{ display: "flex", alignItems: "center", gap: "clamp(.9rem,1.6vw,2rem)" }}
          className="nav-desktop"
        >
          {links.map((link) => {
            const Item = link.href.startsWith("/#") ? SectionLink : Link
            return (
              <Item
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={navCurrent(link.href)}
              >
                {link.label}
              </Item>
            )
          })}

          <button
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label={lang === "pt" ? "Switch to English" : "Mudar para Português"}
            style={{
              ...navLinkStyle,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              color: "var(--color-accent)",
            }}
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>

          <button
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label={t.cmd_open_aria}
            title={t.cmd_open_aria}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              background: "none",
              border: "1px solid var(--color-border)",
              borderRadius: 4,
              cursor: "pointer",
              padding: "0.3rem 0.5rem",
              color: "var(--color-muted)",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.05em",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-accent)"
              e.currentTarget.style.color = "var(--color-heading)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)"
              e.currentTarget.style.color = "var(--color-muted)"
            }}
          >
            ⌘K
          </button>
        </nav>

        {active && !open && <span className="mobile-location">{active.label}</span>}
        <button
          aria-label={
            lang === "pt"
              ? open
                ? "Fechar menu"
                : "Abrir menu"
              : open
                ? "Close menu"
                : "Open menu"
          }
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            background: "none",
            border: "none",
            padding: "0.5rem",
            cursor: "pointer",
            display: "none",
            flexDirection: "column",
            gap: 5,
            minHeight: 44,
            minWidth: 44,
            justifyContent: "center",
            alignItems: "center",
          }}
          className="nav-hamburger"
        >
          <span
            style={{ ...barStyle, transform: open ? "translateY(7px) rotate(45deg)" : "none" }}
          />
          <span
            style={{ ...barStyle, opacity: open ? 0 : 1, transform: open ? "scaleX(0)" : "none" }}
          />
          <span
            style={{ ...barStyle, transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }}
          />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              background: "rgba(13,13,13,0.98)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              padding:
                "calc(64px + env(safe-area-inset-top)) clamp(1.5rem, 8vw, 4rem) env(safe-area-inset-bottom)",
              overflowY: "auto",
            }}
            aria-modal="true"
            role="dialog"
            aria-label={lang === "pt" ? "Menu de navegação" : "Navigation menu"}
          >
            <motion.nav
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
                visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
              }}
              style={{ display: "flex", flexDirection: "column", gap: 0 }}
            >
              {links.map((link) => {
                const Item = link.href.startsWith("/#") ? SectionLink : Link
                const itemVariants = {
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0 },
                }
                return (
                  <motion.div
                    key={link.href}
                    variants={itemVariants}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Item
                      href={link.href}
                      aria-current={navCurrent(link.href)}
                      onClick={() => setOpen(false)}
                      style={{ ...mobileNavStyle, borderBottom: "1px solid var(--color-border)" }}
                    >
                      {link.label}
                    </Item>
                  </motion.div>
                )
              })}

              <motion.button
                variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  setLang(lang === "pt" ? "en" : "pt")
                  setOpen(false)
                }}
                style={{
                  ...mobileNavStyle,
                  borderBottom: "1px solid var(--color-border)",
                  background: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  color: "var(--color-accent)",
                  width: "100%",
                }}
              >
                {lang === "pt" ? "English" : "Português"}
              </motion.button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1040px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}

const navLinkStyle: React.CSSProperties = {
  fontFamily: "var(--font-dm-mono)",
  fontSize: "0.75rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-body)",
  textDecoration: "none",
  transition: "color 0.2s",
  minHeight: "auto",
}

const mobileNavStyle: React.CSSProperties = {
  letterSpacing: "-.045em",
  fontSize: "clamp(1.35rem, 3.7svh, 2.9rem)",
  fontWeight: 850,
  color: "var(--color-heading)",
  textDecoration: "none",
  padding: "clamp(.35rem,1.25svh,1.25rem) 0",
  display: "block",
  minHeight: "auto",
}

const barStyle: React.CSSProperties = {
  display: "block",
  width: 22,
  height: 1.5,
  background: "var(--color-heading)",
  transition: "transform 0.3s ease, opacity 0.3s ease",
  transformOrigin: "center",
}
