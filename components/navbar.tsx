"use client"

import type { MouseEvent } from "react"
import { useEffect, useRef, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"

const primaryLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
]

const researchLinks = [
  { id: "publications", label: "Selected Publications" },
  { id: "talks", label: "Talks & Presentations" },
  { id: "projects", label: "Additional Research Projects" },
]

const otherLinks = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "involvement", label: "Leadership & Service" },
  { id: "contact", label: "Contact" },
]

const sectionIds = [...primaryLinks, ...researchLinks, ...otherLinks].map((link) => link.id)

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home")
  const [researchOpen, setResearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const researchButton = useRef<HTMLButtonElement>(null)
  const mobileButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = (navRef.current?.offsetHeight ?? 64) + 24
      let current = "home"

      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= offset) current = id
      }

      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = "contact"
      }

      setActiveSection(current)
    }

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setResearchOpen(false)
        setMobileOpen(false)
      }
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    window.addEventListener("resize", updateActiveSection)
    document.addEventListener("pointerdown", closeOutside)

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
      document.removeEventListener("pointerdown", closeOutside)
    }
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const section = document.getElementById(id)
    if (!section) return

    event.preventDefault()
    setResearchOpen(false)
    setMobileOpen(false)
    setActiveSection(id)

    const offset = (navRef.current?.offsetHeight ?? 64) + 12
    const top = id === "home" ? 0 : section.getBoundingClientRect().top + window.scrollY - offset

    window.history.replaceState(null, "", "#" + id)
    window.scrollTo({
      top: Math.max(0, top),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
  }

  const researchActive = researchLinks.some((link) => link.id === activeSection)

  function renderLink(link: { id: string; label: string }, variant: "desktop" | "dropdown" | "mobile") {
    const active = link.id === activeSection
    const layout = variant === "desktop"
      ? "px-3 py-2 rounded-md whitespace-nowrap"
      : "block w-full px-4 py-3 rounded-md"
    return (
      <a
        key={link.id}
        href={"#" + link.id}
        aria-current={active ? "location" : undefined}
        onClick={(event) => navigate(event, link.id)}
        className={`${layout} text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          active ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
        }`}
      >
        {link.label}
      </a>
    )
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (researchOpen) researchButton.current?.focus()
          if (mobileOpen) mobileButton.current?.focus()
          setResearchOpen(false)
          setMobileOpen(false)
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:flex h-16 items-center justify-center gap-2">
          {primaryLinks.map((link) => renderLink(link, "desktop"))}

          <div className="relative">
            <button
              ref={researchButton}
              type="button"
              aria-expanded={researchOpen}
              aria-controls="research-navigation"
              onClick={() => setResearchOpen((open) => !open)}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                researchActive ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              Research
              <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${researchOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="research-navigation"
              hidden={!researchOpen}
              className="absolute left-0 top-full mt-2 min-w-[260px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
            >
              {researchLinks.map((link) => renderLink(link, "dropdown"))}
            </div>
          </div>

          {otherLinks.map((link) => renderLink(link, "desktop"))}
        </div>

        <div className="flex h-16 items-center justify-between lg:hidden">
          <a
            href="#home"
            onClick={(event) => navigate(event, "home")}
            className="text-sm font-semibold text-gray-900 px-2 py-2"
          >
            Home
          </a>
          <button
            ref={mobileButton}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {mobileOpen ? "Close" : "Menu"}
            {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="absolute left-0 right-0 top-full max-h-[80vh] overflow-y-auto border-b border-gray-200 bg-white px-4 py-3 shadow-lg lg:hidden"
      >
        {renderLink(primaryLinks[1], "mobile")}
        <div className="my-2 border-y border-gray-100 py-2">
          <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Research</p>
          <div className="pl-3">
            {researchLinks.map((link) => renderLink(link, "mobile"))}
          </div>
        </div>
        {otherLinks.map((link) => renderLink(link, "mobile"))}
      </div>
    </nav>
  )
}
