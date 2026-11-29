import { createFileRoute } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import {
  Mail,
  ExternalLink,
  Phone,
  DownloadIcon,
  ArrowDown,
} from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { MagneticText } from "@/components/magnetic-text"
import { TopographyBackground } from "@/components/animate-ui/backgrounds/topography"
import { cn } from "@/lib/utils"

// --- Data Object ---
const portfolioData = {
  name: "Mark Evan Delos Reyes",
  tagline: "Web Developer",
  location: "Angono, Rizal",
  contact: {
    email: "markevancoc@gmail.com",
    phone: "+639851783114",
  },
  socials: [
    { name: "GitHub", url: "https://github.com/thispoppyv2", icon: GithubIcon },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mark-evan-delos-reyes/",
      icon: LinkedinIcon,
    },
  ],
  seo: {
    title: "Mark Evan Delos Reyes | Full Stack Web Developer Portfolio",
    description:
      "Portfolio of Mark Evan Delos Reyes, a Full Stack Web Developer specializing in TanStack Start, React, TypeScript, and modern web architectures. View featured capstone projects and engineering work.",
    keywords:
      "Mark Evan Delos Reyes, Web Developer, Full Stack Developer, TanStack Start, Next.js, React Developer Philippines, Portfolio, University of Rizal System, HTML Developer, CSS Developer",
    siteUrl: "https://markevandelosreyes-portfolio.vercel.app/", // Replace with your actual deployment URL
    ogImage: "", // Replace with your preferred open-graph image link
  },
  work: [
    {
      id: "w0",
      title: "Front End Developer",
      company: "WPP Production",
      date: "July 2026 - October 2026",
      type: "Contract",
      link: "https://wppproduction.com/",
      description:
        "Worked with multiple developers, project managers and quality assurance testers to build web pages for our clients. Minimal AI was used during the development due to the nature of the project. The project was completed and delivered to the client on time.",
      thumbnail: "image.png",
      technologies: ["HTML", "CSS"],
    },
    {
      id: "w1",
      title: "Full Stack Developer",
      company: "Heavy Duty System (Heavy Duty Industrial Enterprises Inc.)",
      date: "January 2026 - April 2026",
      type: "Contract",
      link: "https://heavydutyph.com",
      description:
        "Built an e-commerce and stock management system for multiple brands and branches. Revived and improved their Value Card program for customers. Used Tanstack Start to develop the system with performance in mind, making everything almost instant on capable devices. The system is currently in use by almost all departments for their internal processes.",
      thumbnail: "https://www.heavydutyph.com/images/heavydutylogo.png",
      technologies: ["Tanstack Start", "React", "TypeScript", "Supabase"],
    },
    {
      id: "w2",
      title: "Messenger",
      company: "JUMERLANIQUE",
      date: "July 2022 - June 2026",
      type: "Angono, Rizal",
      description:
        "An independent rental enterprise providing essential business services, managing end-to-end logistics and community-focused client relations. Managed the employer's Social Security System and other related accounts. Managed and distributed multiple documents used for day-to-day operations.",
      thumbnail: "",
      technologies: ["Logistics", "Document Management", "Client Relations"],
    },
  ],
  academicProjects: [
    {
      id: "p1",
      title:
        "Management Information System for Darangan Water Service Development Cooperative",
      link: "https://dwsdc-mis.vercel.app/customer/",
      date: "Academic — Capstone Project",
      role: "Lead Developer",
      school: "University of Rizal System",
      description:
        "Led full-stack development using NextJS, managing the entire software development lifecycle (SDLC) from UI/UX design to database management. Applied SDLC principles to manage the project from conceptualization to deployment. The final project was approved, defended, and published in the university library's hardbound collection.",
      technologies: ["Next.js", "Tailwind", "Shadcn", "Pocketbase", "Vercel"],
    },
  ],
  personalProjects: [
    {
      id: "pp0",
      title: "Tarrots of the Internet",
      date: "School Project",
      link: "https://tarroted-memes.vercel.app/",
      description:
        "Pull your tarrot cards but its memes!, made for fun. Made with Klipy",
      technologies: ["HTML", "Tailwind", "JavaScript"],
    },
    {
      id: "pp1",
      title: "LoreHub",
      date: "School Project",
      link: "https://thispoppyv2.github.io/finalgenshin/",
      description:
        "My Final Project submission to my finals in Web Development Subject in my university. No AI and frameworks was used in this project since this was my first time touching HTML and CSS.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
      id: "pp2",
      title: "Genshin Impact Character Globe",
      date: "Personal Project",
      link: "https://genshinpaspas.vercel.app/",
      description:
        "A project that were made for showcasing in a small university event. Showcasing Genshin Impact Characters skills and talents.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind"],
    },
  ],
  education: [
    {
      id: "e1",
      degree: "Bachelor of Science in Information Systems (BSIS)",
      school: "University of Rizal System",
      date: "Graduation: June 2026",
      description:
        "Studied Information Systems at the Binangonan, Rizal campus. Completed a capstone project on a Management Information System that was published in the university library's hardbound collection.",
      thumbnail:
        "https://imgs.search.brave.com/vIeJvILOPuuP5QqyvznGN-KLZmeSRIbmUHo4RMCjA1k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvZW4vdGh1bWIv/MS8xMS9Vbml2ZXJz/aXR5X29mX1JpemFs/LnBuZy81MTJweC1V/bml2ZXJzaXR5X29m/X1JpemFsLnBuZw",
      gwa: "1.46",
    },
    {
      id: "e2",
      degree: "ICT - Animation",
      school: "Angono National High School",
      date: "2020 - 2022",
      description:
        "Completed a technical-vocational track specializing in ICT with a focus on Animation.",
    },
  ],
  certifications: [
    { id: "c1", name: "Computer System Servicing NC II", issuer: "TESDA" },
  ],
  skills: [
    "Technical Support",
    "Web Development",
    "UI/UX Design",
    "Video Editing",
  ],
  technologies: [
    "React",
    "Supabase",
    "Tanstack Start",
    "Next.js",
    "CSS",
    "Tailwind",
    "Microsoft Suite",
    "Google Workspace",
    "DaVinci Resolve",
    "VS Code",
  ],
}

// --- TanStack Router SEO Integration ---
export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: portfolioData.seo.title },
      { name: "description", content: portfolioData.seo.description },
      { name: "keywords", content: portfolioData.seo.keywords },
      { name: "author", content: portfolioData.name },
      // Open Graph / Facebook / LinkedIn
      { property: "og:type", content: "website" },
      { property: "og:url", content: portfolioData.seo.siteUrl },
      { property: "og:title", content: portfolioData.seo.title },
      { property: "og:description", content: portfolioData.seo.description },
      { property: "og:image", content: portfolioData.seo.ogImage },
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: portfolioData.seo.siteUrl },
      { name: "twitter:title", content: portfolioData.seo.title },
      { name: "twitter:description", content: portfolioData.seo.description },
      { name: "twitter:image", content: portfolioData.seo.ogImage },
      {
        name: "google-site-verification",
        content: "irEiwszl4pQp35xqfNR9ZvFDvjxURrvZTGVqdBWK48c",
      },
    ],
  }),
})

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function LinkPreview({ url }: { url: string }) {
  const domain = new URL(url).hostname

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline decoration-white/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-white/60"
      aria-label={`Visit ${domain} (opens in a new tab)`}
    >
      {domain}
      <ExternalLink className="size-3" />
    </a>
  )
}

function ScrollReveal({
  children,
  className,
  onFocusCapture,
  ...props
}: React.ComponentProps<"section">) {
  const sectionRef = useRef<HTMLElement>(null)
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true)
      return
    }

    setArmed(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={cn(
        "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        armed && (visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"),
        className,
      )}
      onFocusCapture={(event) => {
        setVisible(true)
        onFocusCapture?.(event)
      }}
      {...props}
    >
      {children}
    </section>
  )
}

type SectionCardItem = {
  id: string
  description: string
  date: string
  type?: string
  link?: string
  thumbnail?: string
  company?: string
  school?: string
  role?: string
  gwa?: string
  technologies?: string[]
} & ({ title: string; degree?: never } | { title?: never; degree: string })

function SectionCard({ item }: { item: SectionCardItem }) {
  const title = item.title ?? item.degree
  const subtitle = item.company ?? item.school ?? item.role

  return (
    <article className="grid min-w-0 grid-cols-1 gap-y-4 border-t border-white/10 py-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-x-12">
      <header className="flex min-w-0 items-start gap-4">
        {item.thumbnail && (
          <img
            src={item.thumbnail}
            alt={subtitle ?? title}
            className="size-12 shrink-0 rounded-lg bg-white object-contain p-2 sm:size-14"
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
          <h3 className="text-lg leading-snug font-semibold text-balance sm:text-xl">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm font-medium text-balance text-muted-foreground">
              {subtitle}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            {item.type && `${item.type} · `}
            {item.date}
          </p>
          {item.link && <LinkPreview url={item.link} />}
        </div>
      </header>

      <div className="flex flex-col items-start gap-4">
        <p className="max-w-[72ch] text-sm leading-relaxed text-pretty text-muted-foreground">
          {item.description}
        </p>

        {(item.gwa || (item.technologies && item.technologies.length > 0)) && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {item.gwa && <span>GWA {item.gwa}</span>}
            {item.gwa && item.technologies?.length ? " · " : ""}
            {item.technologies?.join(" · ")}
          </p>
        )}
      </div>
    </article>
  )
}

function Portfolio() {
  const [showStickyHeader, setShowStickyHeader] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const bgContainerRef = useRef<HTMLDivElement>(null)
  const latestExperience = portfolioData.work[0]

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return
      const heroBottom = heroRef.current.getBoundingClientRect().bottom
      setShowStickyHeader(window.scrollY > 50 && heroBottom <= 80)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Forward global pointer/click events to the background canvas/element
  useEffect(() => {
    const forwardEventToBackground = (e: MouseEvent) => {
      if (!e.isTrusted || !bgContainerRef.current) return

      // Target the inner canvas if TopographyBackground renders one, otherwise the wrapper's first child
      const target =
        bgContainerRef.current.querySelector("canvas") ||
        (bgContainerRef.current.firstElementChild as HTMLElement | null)

      if (!target) return

      // Dispatch matching MouseEvent & PointerEvent so whichever listener TopographyBackground uses fires
      target.dispatchEvent(
        new MouseEvent(e.type, {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX: e.clientX,
          clientY: e.clientY,
          screenX: e.screenX,
          screenY: e.screenY,
          button: e.button,
          buttons: e.buttons,
        })
      )

      if (
        e.type === "mousedown" ||
        e.type === "mousemove" ||
        e.type === "mouseup"
      ) {
        const pointerType =
          e.type === "mousedown"
            ? "pointerdown"
            : e.type === "mousemove"
              ? "pointermove"
              : "pointerup"

        target.dispatchEvent(
          new PointerEvent(pointerType, {
            bubbles: true,
            cancelable: true,
            view: window,
            clientX: e.clientX,
            clientY: e.clientY,
            screenX: e.screenX,
            screenY: e.screenY,
            button: e.button,
            buttons: e.buttons,
            pointerId: 1,
            pointerType: "mouse",
            isPrimary: true,
          })
        )
      }
    }

    // Use capture phase (true) so clicks are forwarded even if a child calls e.stopPropagation()
    const events: Array<keyof WindowEventMap> = [
      "click",
      "mousedown",
      "mouseup",
      "mousemove",
    ]
    events.forEach((eventName) => {
      window.addEventListener(
        eventName,
        forwardEventToBackground as EventListener,
        true
      )
    })

    return () => {
      events.forEach((eventName) => {
        window.removeEventListener(
          eventName,
          forwardEventToBackground as EventListener,
          true
        )
      })
    }
  }, [])

  return (
    <div className="relative isolate flex min-h-svh justify-center bg-background  text-pretty text-foreground max-lg:p-4">
      {/* Background: pointer-events-none so it never blocks UI clicks, while receiving forwarded window events */}
      <div
        ref={bgContainerRef}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-35 select-none"
      >
        <TopographyBackground className="h-full w-full text-neutral-600" />
      </div>

      {/* Sticky Header */}
      <header
        aria-hidden={!showStickyHeader}
        inert={!showStickyHeader}
        className={`fixed top-0 right-0 left-0 z-50 border-b bg-background/80 px-6 py-3 backdrop-blur-md transition-all duration-300 ease-in-out ${showStickyHeader
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
          }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-base font-bold max-sm:text-sm md:text-lg">
              {portfolioData.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {portfolioData.tagline}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <nav
              aria-label="Page sections"
              className="hidden items-center gap-5 text-sm text-muted-foreground sm:flex"
            >
              <a
                className="transition-colors hover:text-foreground"
                href="#experience"
              >
                Experience
              </a>
              <a
                className="transition-colors hover:text-foreground"
                href="#projects"
              >
                Projects
              </a>
              <a
                className="transition-colors hover:text-foreground"
                href="#education"
              >
                Education
              </a>
            </nav>
            <Button size="sm" asChild className="gap-2">
              <a href="medr-resume.pdf" download="medr-resume.pdf">
                <DownloadIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Resume</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex h-full w-full max-w-6xl flex-col gap-20">
        <section
          ref={heroRef}
          className="grid min-h-dvh grid-cols-1 items-center gap-10  lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.8fr)] lg:gap-12"
        >
          <div className="flex flex-col items-start gap-5">
            <div className="max-w-4xl">
              <MagneticText
                as="h1"
                className="text-[clamp(3rem,7vw,5.75rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance"
                text={portfolioData.name}
              />
              <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
                {portfolioData.tagline} · {portfolioData.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2">
                <a href="#experience">
                  View experience
                  <ArrowDown className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2">
                <a href="medr-resume.pdf" download="medr-resume.pdf">
                  <DownloadIcon className="h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>
            <div className="flex gap-3">
              {portfolioData.socials.map((social) => {
                const Icon = social.icon
                return (
                  <Button
                    key={social.name}
                    variant="secondary"
                    size="icon"
                    asChild
                    className="w-max p-4"
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {social.name}
                    </a>
                  </Button>
                )
              })}
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> {portfolioData.contact.email}
              </a>
              <a
                href={`tel:${portfolioData.contact.phone}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4" /> {portfolioData.contact.phone}
              </a>
            </div>


          </div>

          {latestExperience && (
            <aside
              aria-labelledby="latest-experience-heading"
              className="w-full max-w-xl border-t border-white/10 pt-6 lg:justify-self-end lg:pt-8"
            >
              <h2
                id="latest-experience-heading"
                className="text-sm font-medium text-muted-foreground"
              >
                Latest experience
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                {latestExperience.type && `${latestExperience.type} · `}
                {latestExperience.date}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-balance">
                {latestExperience.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {latestExperience.company}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-pretty text-muted-foreground">
                {latestExperience.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {latestExperience.technologies?.length ? (
                  <p className="text-xs text-muted-foreground">
                    {latestExperience.technologies.join(" · ")}
                  </p>
                ) : null}
                {latestExperience.link && (
                  <LinkPreview url={latestExperience.link} />
                )}
              </div>
            </aside>
          )}
        </section>

        <ScrollReveal
          id="experience"
          aria-labelledby="experience-heading"
          className="flex scroll-mt-24 flex-col gap-6"
        >
          <div>
            <h2
              id="experience-heading"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Experience
            </h2>
          </div>
          <div className="flex flex-col">
            {portfolioData.work.map((job) => (
              <SectionCard key={job.id} item={job} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal
          id="projects"
          aria-labelledby="featured-projects-heading"
          className="flex scroll-mt-24 flex-col gap-6"
        >
          <div>
            <h2
              id="featured-projects-heading"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Featured Projects
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {portfolioData.academicProjects.map((project) => (
              <SectionCard key={project.id} item={project} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal
          id="side-projects"
          aria-labelledby="side-projects-heading"
          className="flex scroll-mt-24 flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <h2
              id="side-projects-heading"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Side Quests
            </h2>
            <p className="max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
              A collection of small tools and experiments built purely for fun,
              exploratory learning, and scratch-building custom solutions.
            </p>
          </div>
          <div className="grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
            {portfolioData.personalProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col items-start gap-3 border-t border-white/10 py-6"
              >
                <p className="text-xs text-muted-foreground">{project.date}</p>
                <h3 className="text-lg font-semibold text-balance">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-col gap-x-4 gap-y-2 pt-2">
                  {project.technologies.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {project.technologies.join(" · ")}
                    </p>
                  )}

                  {project.link && <LinkPreview url={project.link} />}
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal
          id="education"
          aria-labelledby="education-heading"
          className="flex scroll-mt-24 flex-col gap-6"
        >
          <div>
            <h2
              id="education-heading"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Education
            </h2>
          </div>
          <div className="flex flex-col gap-4">
            {portfolioData.education.map((edu) => (
              <SectionCard key={edu.id} item={edu} />
            ))}
          </div>
          <div className="mt-4 grid gap-10 border-t border-white/10 pt-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-medium">Skills</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {portfolioData.skills.join(" · ")}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium">Tools & technologies</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {portfolioData.technologies.join(" · ")}
              </p>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-sm font-medium">Certification</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {portfolioData.certifications
                  .map((certification) => `${certification.name} — ${certification.issuer}`)
                  .join(" · ")}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <footer className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {portfolioData.name}. Built with
            TanStack Start, shadcn/ui & Tailwind.
          </p>
        </footer>
      </main>
    </div>
  )
}
