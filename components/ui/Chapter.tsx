"use client"

import { useInView } from "@/hooks/useInView"
import Image from "next/image"

export function Chapter({
  number,
  label,
  title,
  accent,
}: {
  number: string
  label: string
  title: string
  accent: string
}) {
  const { ref, isVisible } = useInView<HTMLElement>({ once: false, rootMargin: "0px" })
  return (
    <header className="chapter" ref={ref}>
      <div className="folio-label">
        <span>{number}</span> / {label}
      </div>
      <h2 data-entered={isVisible}>
        <span>{title}</span> <em>{accent}</em>
      </h2>
    </header>
  )
}

export function PageTitle({ title, audio }: { title: string; audio?: boolean }) {
  return (
    <div className={audio ? "page-title audio-title" : "page-title"}>
      <h1>{title}</h1>
      {audio && <Image src="/headphones.webp" alt="" width={1280} height={1280} sizes="32vw" />}
    </div>
  )
}
