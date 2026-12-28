import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  KeyRound,
  Megaphone,
  Menu,
  MessagesSquare,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  Search,
  Share2,
  TrendingUp,
  Upload,
  Workflow,
  X,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Content
---------------------------------------------------------------- */
const BRAND = 'RD Marketing'
const CTA = 'Start a project'
const MAX_FILES = 5

// Set VITE_FORM_ENDPOINT to the URL that should receive contact form posts.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    icon: Megaphone,
    title: 'Paid ads',
    text: 'Google, Meta and TikTok campaigns built around the customers you want, with retargeting for the ones who need a second look.',
  },
  {
    icon: Search,
    title: 'SEO and content',
    text: 'Technical fixes, local search and useful articles that help people find you when they are already looking.',
  },
  {
    icon: Share2,
    title: 'Social media',
    text: 'Planning, posting and community replies, so your channels stay active without eating up your week.',
  },
  {
    icon: Palette,
    title: 'Brand and creative',
    text: 'Identity, ad creative and short-form video that make you recognisable everywhere you show up.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Websites and landing pages',
    text: 'Fast, clear pages with one job: turning a visitor into an enquiry, a booking or a sale.',
  },
  {
    icon: Workflow,
    title: 'Automation and CRM',
    text: 'Email flows, lead follow-up and pipelines that reply for you and keep every enquiry in one place.',
  },
]

/* ----------------------------------------------------------------
   Hooks and shared pieces
---------------------------------------------------------------- */
const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/** Runs GSAP setup scoped to `ref`, only when the visitor allows motion. */
function useMotion(ref, setup, query = MOTION_OK) {
  useEffect(() => {
    const mm = gsap.matchMedia(ref)
    mm.add(query, setup)
    return () => mm.revert()
    // Setup functions are static, so this only needs to run on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** True once the element has scrolled into view. */
function useSeen(ref, threshold = 0.15) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])
  return seen
}

/** Counts up through `length` steps on a timer, then starts over. */
function useCycle(length, ms) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return
    const id = setInterval(() => setStep((s) => (s + 1) % length), ms)
    return () => clearInterval(id)
  }, [length, ms])
  return step
}

function Logo({ className = '' }) {
  return (
    <span className="flex items-center gap-2 group">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary">
        <TrendingUp className="h-5 w-5 text-deep" strokeWidth={2.6} />
        <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-4 transition-all" />
      </span>
      <span className={`font-display font-bold tracking-tight text-lg transition-colors ${className}`}>{BRAND}</span>
    </span>
  )
}

function CtaLink({ className = '', ...props }) {
  return (
    <a
      href="#contact"
      className={`magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-deep font-semibold px-7 py-4 rounded-full shadow-xl shadow-primary/25 ${className}`}
      {...props}
    >
      {CTA}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    // The overlay is hidden from lg upwards, so close it if the window grows.
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl border ${
          scrolled ? 'glass shadow-lg shadow-deep/10' : 'on-dark border-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home">
            <Logo className={scrolled ? 'text-ink' : 'text-white'} />
          </a>
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`lift-on-hover text-sm font-medium ${
                  scrolled ? 'text-ink/75 hover:text-primary-dark' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-deep px-4 py-2 rounded-full text-sm font-semibold"
          >
            {CTA}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <div
        inert={!open}
        className={`fixed inset-0 z-[60] transition-opacity duration-500 lg:hidden ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={close} />
        <div
          className={`absolute top-0 inset-x-0 max-h-full overflow-y-auto bg-background rounded-b-5xl px-6 pt-8 pb-10 transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-8">
            <Logo className="text-ink" />
            <button type="button" onClick={close} className="p-2 rounded-full bg-divider/60" aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="block font-display text-3xl font-semibold text-ink py-3 border-b border-divider"
            >
              {link.label}
            </a>
          ))}
          <CtaLink onClick={close} className="mt-8 w-full" />
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const ref = useRef(null)
  useMotion(ref, () => {
    gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' })
    gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.4, ease: 'power3.out' })
    gsap.from('.hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.7, stagger: 0.12, ease: 'power3.out' })
    gsap.fromTo('.hero-img', { scale: 1.12 }, { scale: 1, duration: 3, ease: 'power2.out' })
  })

  return (
    <section id="home" ref={ref} className="on-dark relative min-h-[100dvh] w-full overflow-hidden bg-deep">
      <img
        src="/images/hero.jpg"
        alt=""
        fetchPriority="high"
        className="hero-img absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-deep/80 via-deep/45 to-accent/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[
          { top: '22%', right: '16%', size: 22, delay: '0s' },
          { top: '34%', right: '8%', size: 14, delay: '1.5s' },
          { top: '16%', right: '29%', size: 12, delay: '3s' },
        ].map((p) => (
          <span
            key={p.delay}
            className="absolute animate-float text-primary/70"
            style={{ top: p.top, right: p.right, animationDelay: p.delay }}
          >
            <MousePointerClick style={{ width: p.size, height: p.size }} strokeWidth={1.6} />
          </span>
        ))}
      </div>

      <div className="relative z-10 flex min-h-[100dvh] items-center justify-center text-center px-6 sm:px-10 pt-28 pb-20">
        <div className="max-w-5xl">
          <h1 className="font-display font-bold text-white tracking-tight">
            <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl leading-none">Marketing that</span>
            <span className="hero-line-2 block font-serif italic font-medium text-primary text-[2.75rem] sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] mt-2">
              moves the numbers.
            </span>
          </h1>
          <p className="hero-meta mx-auto max-w-xl text-white/80 text-base sm:text-lg mt-8 leading-relaxed">
            Ads, search, social and web, run as one connected system by one team.
            <span className="text-white"> So more of your clicks turn into customers.</span>
          </p>
          <div className="hero-meta mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <CtaLink />
            <a
              href="#process"
              className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/25 font-medium px-7 py-4 rounded-full"
            >
              See how we work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature demos (decorative)
---------------------------------------------------------------- */
const CAMPAIGNS = [
  { tag: 'Search ads', label: 'Reach people already looking for you', stage: 'Intent' },
  { tag: 'Social ads', label: 'Get in front of the right new audience', stage: 'Discovery' },
  { tag: 'Retargeting', label: 'Bring back visitors who left', stage: 'Return' },
]

function CampaignShuffler() {
  const step = useCycle(CAMPAIGNS.length, 3000)
  return (
    <div className="relative h-44 w-full pr-7 pb-7">
      <div className="relative h-full">
        {CAMPAIGNS.map((item, i) => {
          const offset = (i + step) % CAMPAIGNS.length
          return (
            <div
              key={item.tag}
              style={{
                transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.04})`,
                zIndex: CAMPAIGNS.length - offset,
                opacity: 1 - offset * 0.25,
                transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
              }}
              className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/15 px-2 py-1 rounded-full">
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-muted">{item.stage}</span>
              </div>
              <div className="mt-3 font-display text-lg font-semibold leading-tight">{item.label}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const LEAD_STATUSES = [
  { text: 'Campaign live on 3 channels', label: 'Live', color: 'text-accent-dark', dot: 'bg-accent' },
  { text: 'Visitor on landing page', label: 'Click', color: 'text-primary-dark', dot: 'bg-primary-dark' },
  { text: 'Follow-up email sent', label: 'Reply', color: 'text-accent-dark', dot: 'bg-accent' },
  { text: 'Call booked in calendar', label: 'Lead', color: 'text-emerald-800', dot: 'bg-emerald-600' },
]

const CLICKS = [
  { left: '12%', delay: '0s', dur: '2.6s', size: 17 },
  { left: '25%', delay: '1.3s', dur: '3s', size: 14 },
  { left: '38%', delay: '0.6s', dur: '2.8s', size: 19 },
  { left: '50%', delay: '1.8s', dur: '2.4s', size: 15 },
  { left: '63%', delay: '0.9s', dur: '3.1s', size: 18 },
  { left: '75%', delay: '2s', dur: '2.7s', size: 14 },
  { left: '88%', delay: '0.4s', dur: '2.9s', size: 17 },
]

const RIPPLES = [
  { left: '25%', top: '70%', delay: '0.2s' },
  { left: '50%', top: '50%', delay: '1s' },
  { left: '75%', top: '35%', delay: '1.8s' },
]

/** Signature animation: clicks drop from the channels into a rising trend line. */
function LeadFlow() {
  const status = LEAD_STATUSES[useCycle(LEAD_STATUSES.length, 2300)]
  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/30"
      style={{ background: 'linear-gradient(180deg, #FBF8EF 0%, #F3E8C8 70%, #E9D8A4 100%)' }}
    >
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-white/60 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-white/50 blur-xl" />

      <div className="absolute top-3 inset-x-4 flex items-center justify-between font-mono text-[10px] uppercase">
        <span className="tracking-[0.18em] text-primary-dark">Lead flow</span>
        <span className="tracking-widest text-muted">Example</span>
      </div>

      {/* Source: channel rail */}
      <div className="absolute top-9 inset-x-4 h-1.5 rounded-full bg-deep/15 flex items-center justify-around">
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className="h-3 w-3 rounded-full bg-deep border-2 border-primary" />
        ))}
      </div>

      {/* Falling clicks */}
      <div className="absolute inset-x-3 top-12 bottom-9 overflow-hidden">
        {CLICKS.map((c) => (
          <svg
            key={c.left}
            viewBox="0 0 24 24"
            className="absolute top-0 opacity-0"
            style={{
              left: c.left,
              width: c.size,
              height: c.size,
              animation: `click-fall ${c.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${c.delay} infinite`,
            }}
          >
            <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#E0B044" stroke="#0A1530" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        ))}
      </div>

      {/* Surface: rising trend line */}
      <div className="absolute inset-x-3 bottom-9 h-10">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 34 L50 28 L100 20 L150 14 L200 4 V40 H0Z" fill="#0A1530" fillOpacity="0.07" />
          <path
            d="M0 34 L50 28 L100 20 L150 14 L200 4"
            fill="none"
            stroke="#0A1530"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {RIPPLES.map((r) => (
          <span
            key={r.left}
            className="absolute h-1.5 w-1.5 rounded-full border border-deep/60 opacity-0"
            style={{ left: r.left, top: r.top, animation: `click-ripple 2.4s ease-out ${r.delay} infinite` }}
          />
        ))}
      </div>

      <div className={`absolute bottom-3 inset-x-4 flex items-center justify-between gap-2 font-mono text-[10px] ${status.color}`}>
        <span key={status.text} className="flex items-center gap-2 min-w-0" style={{ animation: 'status-in 0.35s ease-out' }}>
          <span className={`h-2 w-2 shrink-0 rounded-full ${status.dot}`} />
          <span className="truncate">{status.text}</span>
        </span>
        <span className="uppercase tracking-[0.2em]">{status.label}</span>
      </div>
    </div>
  )
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const ACTIVE_DAY = 2
const DAY_X = `calc(20px + (100% - 40px) * ${(ACTIVE_DAY + 0.5) / 7})`
const CURSOR_STEPS = [
  { left: '8%', top: 150, opacity: 0 },
  { left: '15%', top: 110, opacity: 1 },
  { left: DAY_X, top: 74, opacity: 1 },
  { left: DAY_X, top: 74, opacity: 1, transform: 'scale(0.8)' },
  { left: '60%', top: 132, opacity: 1 },
]

function ContentScheduler() {
  const step = useCycle(CURSOR_STEPS.length, 1400)
  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3 font-mono text-[10px] uppercase tracking-widest">
        <span className="text-muted">Content plan</span>
        <span className="text-primary-dark bg-primary/15 px-2 py-0.5 rounded-full">This week</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 mb-4">
        {DAYS.map((day, i) => (
          <div
            key={i}
            className={`flex flex-col items-center justify-center h-10 rounded-xl transition-all duration-300 ${
              step >= 3 && i === ACTIVE_DAY ? 'bg-primary scale-110 shadow-lg shadow-primary/30' : 'bg-background'
            }`}
          >
            <span className="font-mono text-[9px] leading-none text-ink/70">{day}</span>
            <span className="font-display font-semibold text-sm leading-tight">{i + 7}</span>
          </div>
        ))}
      </div>
      <div
        className={`py-2.5 rounded-2xl text-center font-medium text-xs transition-all duration-300 ${
          step === 4 ? 'bg-deep text-white' : 'bg-divider/50 text-muted'
        }`}
      >
        {step === 4 ? 'Post scheduled' : 'Pick a day'}
      </div>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className="absolute transition-all duration-500 ease-out"
        style={CURSOR_STEPS[step]}
      >
        <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#0E1A33" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features
---------------------------------------------------------------- */
const FEATURES = [
  {
    eyebrow: '01 / Attract',
    heading: 'Get found',
    sub: 'Paid ads and search',
    text: 'We put you in front of people when they search, scroll and compare, then shift budget toward whatever brings in real enquiries.',
    Demo: CampaignShuffler,
  },
  {
    eyebrow: '02 / Convert',
    heading: 'Turn clicks into leads',
    sub: 'Web and automation',
    text: 'Focused landing pages catch the interest. Automatic follow-up answers it, so a good lead never goes cold in an inbox.',
    Demo: LeadFlow,
  },
  {
    eyebrow: '03 / Grow',
    heading: 'Stay in mind',
    sub: 'Social and branding',
    text: 'A consistent look and a steady content plan keep people coming back, long after the first ad they saw.',
    Demo: ContentScheduler,
  },
]

function Features() {
  const ref = useRef(null)
  useMotion(ref, () => {
    const reveal = { opacity: 0, duration: 0.8, ease: 'power3.out' }
    gsap.from('.feature-heading > *', {
      ...reveal,
      scrollTrigger: { trigger: '.feature-heading', start: 'top 88%', once: true },
      y: 30,
      stagger: 0.08,
    })
    gsap.from('.feature-card', {
      ...reveal,
      scrollTrigger: { trigger: '.feature-grid', start: 'top 88%', once: true },
      y: 40,
      stagger: 0.15,
    })
  })

  return (
    <section id="services" ref={ref} className="relative py-24 sm:py-36 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-14 sm:mb-20">
          <span className="eyebrow text-primary-dark">What we do</span>
          <h2 className="h-section mt-4">
            Three jobs.
            <span className="flourish text-primary-dark mt-1">One system.</span>
          </h2>
        </div>
        <div className="feature-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ eyebrow, heading, sub, text, Demo }) => (
            <article
              key={heading}
              className="feature-card bg-surface border border-divider rounded-5xl p-6 sm:p-7 hover:border-primary transition-colors duration-500 shadow-sm"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-6">{eyebrow}</p>
              <div aria-hidden="true">
                <Demo />
              </div>
              <h3 className="font-display font-bold text-2xl leading-tight mt-6">{heading}</h3>
              <p className="font-serif italic text-primary-dark text-lg mt-1">{sub}</p>
              <p className="text-muted text-[15px] mt-3 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pillars
---------------------------------------------------------------- */
function CountUp({ target, run, duration = 1800 }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!run) return
    if (!window.matchMedia(MOTION_OK).matches) {
      setCount(target)
      return
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(Math.max(now - start, 0) / duration, 1)
      setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, target, duration])
  return count
}

const PILLARS = [
  {
    title: 'Ownership',
    target: 100,
    suffix: '%',
    label: 'yours to keep',
    text: 'Your ad accounts, your data and your creative stay in your name, whatever happens next.',
  },
  {
    title: 'Coverage',
    target: 4,
    suffix: 'in 1',
    label: 'channels, one team',
    text: 'Ads, search, social and web are planned together, so they push in the same direction.',
  },
  {
    title: 'Clarity',
    target: 1,
    suffix: 'report',
    label: 'in plain English',
    text: 'One clear view of what we spent, what it brought in and what we will change next.',
  },
]

function Pillars() {
  const ref = useRef(null)
  const seen = useSeen(ref)
  return (
    <section id="approach" ref={ref} className="relative py-24 sm:py-36 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20 transition-all duration-1000 ease-out ${
            seen ? 'opacity-100' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="eyebrow text-primary-dark">Our approach</span>
            <h2 className="h-section mt-4">
              Numbers we can
              <span className="flourish text-primary-dark">promise today.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md">
            We are a new agency, so we won't show you borrowed statistics. These are the terms we work by.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-deep/5">
          {PILLARS.map((p, i) => (
            <article key={p.title} className="relative bg-surface p-8 lg:p-12 overflow-hidden">
              <div
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`transition-all duration-1000 ease-out ${seen ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted mb-8">{p.title}</h3>
                <p className="flex items-end gap-2 whitespace-nowrap">
                  <span className="font-display font-bold text-8xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.85] tabular-nums tracking-tight">
                    <CountUp target={p.target} run={seen} duration={1600 + i * 200} />
                  </span>
                  <span className="font-serif italic font-medium text-4xl md:text-3xl lg:text-5xl leading-none text-primary-dark">
                    {p.suffix}
                  </span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-dark mt-6">{p.label}</p>
                <p className="text-muted text-[15px] mt-5 leading-relaxed max-w-xs">{p.text}</p>
              </div>
              <div className="absolute bottom-0 inset-x-8 lg:inset-x-12 h-px overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Process: cards stack as you scroll (desktop)
---------------------------------------------------------------- */
const STEPS = [
  {
    title: 'Listen and plan',
    tagline: 'Your goals come first.',
    text: 'We look at your business, your customers and what you have already tried. You get a short written plan with priorities, budget and scope before any work starts.',
    image: '/images/plan.jpg',
    alt: 'Team planning at a wall of sticky notes',
  },
  {
    title: 'Build and launch',
    tagline: 'Everything connected.',
    text: 'We set up the campaigns, pages, content and follow-up together. Tracking goes in first, so we can see where each enquiry came from.',
    image: '/images/build.jpg',
    alt: 'People working on laptops around a shared table',
  },
  {
    title: 'Measure and improve',
    tagline: 'Keep what works.',
    text: 'We test, cut what underperforms and put more behind what brings in customers. You see the same numbers we do, with our reasoning beside them.',
    image: '/images/measure.jpg',
    alt: 'Laptop showing an analytics dashboard',
  },
]

function Process() {
  const ref = useRef(null)
  useMotion(
    ref,
    () => {
      const cards = gsap.utils.toArray('.process-card')
      cards.slice(0, -1).forEach((card, i) => {
        // Explicit start values: GSAP would otherwise begin saturate() at 0 (grey).
        gsap.fromTo(
          card,
          { scale: 1, filter: 'blur(0px) saturate(1)', opacity: 1 },
          {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 65%', // stay sharp until the next card starts to cover this one
              end: 'top top+=112',
              scrub: 1,
            },
            scale: 0.92,
            filter: 'blur(6px) saturate(0.7)',
            opacity: 0.5,
            ease: 'none',
          }
        )
      })
    },
    `(min-width: 1024px) and ${MOTION_OK}`
  )

  return (
    <section id="process" ref={ref} className="relative px-4 sm:px-6 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto mb-14 px-2">
        <span className="eyebrow text-primary-dark">How we work</span>
        <h2 className="h-section mt-4">
          Three steps.
          <span className="flourish text-primary-dark">No guesswork.</span>
        </h2>
      </div>

      <div className="space-y-8">
        {STEPS.map((step, i) => (
          <article
            key={step.title}
            className="process-card lg:sticky lg:top-28 mx-auto max-w-6xl bg-surface border border-divider rounded-5xl lg:rounded-6xl overflow-hidden shadow-2xl shadow-deep/10"
          >
            <div className="grid lg:grid-cols-5 lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                <span className="font-display font-bold text-8xl sm:text-9xl leading-none text-primary/35" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="font-display font-bold text-4xl sm:text-5xl leading-[1.02] tracking-tight mt-4">{step.title}</h3>
                <p className="font-serif italic text-primary-dark text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg mt-8">{step.text}</p>
              </div>
              <div className="lg:col-span-2 relative min-h-[240px] sm:min-h-[320px] bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-deep/10 to-deep/20" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services grid
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useMotion(ref, () => {
    gsap.from('.svc-content', {
      scrollTrigger: { trigger: '.svc-grid', start: 'top 88%', once: true },
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: 'power3.out',
    })
  })

  return (
    <section ref={ref} className="on-dark relative py-24 sm:py-28 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-5xl lg:rounded-6xl">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="eyebrow text-primary">All services</span>
            <h2 className="h-section mt-4">
              Everything you need,
              <span className="flourish text-primary">under one roof.</span>
            </h2>
          </div>
          <p className="text-white/70 max-w-sm leading-relaxed">
            Start with one service or combine them. We will tell you which ones you don't need yet.
          </p>
        </div>

        <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group bg-deep p-7 sm:p-9 hover:bg-[#101D3D] transition-colors duration-500">
              <div className="svc-content">
                <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                  <Icon className="h-5 w-5 text-primary group-hover:text-deep transition-colors duration-500" strokeWidth={2.2} />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{title}</h3>
                <p className="text-white/70 text-[15px] leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Trust signals
---------------------------------------------------------------- */
const TRUST = [
  {
    Icon: MessagesSquare,
    title: 'Direct contact',
    text: 'You talk to the people doing the work. No account-manager relay, no lost messages.',
  },
  {
    Icon: BarChart3,
    title: 'Honest reporting',
    text: 'When something isn\'t working, you hear it from us first, along with what we plan to do.',
  },
  {
    Icon: KeyRound,
    title: 'Full access',
    text: 'You can open your accounts and dashboards whenever you like and see exactly what we see.',
  },
]

function TrustSignals() {
  const ref = useRef(null)
  const seen = useSeen(ref)
  return (
    <section ref={ref} className="relative pt-24 sm:pt-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow text-primary-dark">Why work with us</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mt-3 tracking-tight">Nothing hidden.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {TRUST.map(({ Icon, title, text }, i) => (
            <div
              key={title}
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`bg-surface border border-divider rounded-4xl p-7 transition-all duration-700 ease-out shadow-sm ${
                seen ? 'opacity-100' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary-dark mb-4" strokeWidth={2} />
              <h3 className="font-display font-bold text-lg mb-1.5">{title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <CtaLink />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact form
---------------------------------------------------------------- */
const INPUT_CLASS =
  'w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder:text-muted/80 focus:border-primary-dark focus:ring-4 focus:ring-primary/25 outline-none transition'
const LABEL_CLASS = 'block text-sm font-medium text-ink mb-2'

function Field({ label, name, required, ...props }) {
  return (
    <div>
      <label htmlFor={name} className={LABEL_CLASS}>
        {label} {required ? '*' : ''}
      </label>
      <input id={name} name={name} required={required} className={INPUT_CLASS} {...props} />
    </div>
  )
}

async function sendEnquiry(form, files) {
  if (!FORM_ENDPOINT) {
    // Never tell a real visitor their message was sent when it went nowhere.
    if (!import.meta.env.DEV) throw new Error('VITE_FORM_ENDPOINT is not set')
    await new Promise((resolve) => setTimeout(resolve, 1200))
    return
  }
  const data = new FormData(form)
  files.forEach((file) => data.append('attachments', file))
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`)
}

function ContactForm() {
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [dragging, setDragging] = useState(false)

  const addFiles = (list) => {
    const allowed = Array.from(list).filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf')
    setFiles((prev) => [...prev, ...allowed].slice(0, MAX_FILES))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    setStatus('sending')
    try {
      await sendEnquiry(form, files)
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="eyebrow text-primary-dark">Contact</span>
          <h2 className="h-section mt-4">
            What are you
            <span className="flourish text-primary-dark">trying to grow?</span>
          </h2>
          <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
            Tell us where you are and where you want to be. We will read it properly and reply by email.
          </p>
          <ol className="mt-10 space-y-5">
            {['You send a few lines about your business.', 'We reply with questions or a time to talk.', 'You get a written plan and decide from there.'].map(
              (text, i) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="h-11 w-11 shrink-0 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center font-display font-bold text-primary-dark">
                    {i + 1}
                  </span>
                  <span className="font-medium">{text}</span>
                </li>
              )
            )}
          </ol>
        </div>

        <div className="lg:col-span-7 bg-surface border border-divider rounded-5xl p-6 sm:p-10 shadow-xl shadow-deep/5">
          {status === 'sent' ? (
            <div role="status" className="text-center py-16">
              <div className="h-16 w-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-6">
                <CheckCircle2 className="h-8 w-8 text-primary-dark" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">Thanks, we've got it</h3>
              <p className="text-muted max-w-md mx-auto">We will read your message and reply by email.</p>
              {!FORM_ENDPOINT && (
                <p className="mt-6 font-mono text-xs text-primary-dark">
                  Preview mode: nothing was sent. Set VITE_FORM_ENDPOINT to receive messages.
                </p>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" autoComplete="name" required />
                <Field label="Email" name="email" type="email" autoComplete="email" required />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
                <Field label="Website" name="website" autoComplete="url" placeholder="yourcompany.com" />
              </div>
              <div className="mt-5">
                <label htmlFor="message" className={LABEL_CLASS}>
                  Your message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What do you sell, and what would you like more of?"
                  className={`${INPUT_CLASS} resize-none`}
                />
              </div>

              <div className="mt-5">
                <input
                  id="attachments"
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  className="peer sr-only"
                  onChange={(e) => {
                    addFiles(e.target.files)
                    e.target.value = '' // lets the same file be picked again after removal
                  }}
                />
                <label
                  htmlFor="attachments"
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragging(false)
                    addFiles(e.dataTransfer.files)
                  }}
                  className={`block border-2 border-dashed rounded-3xl p-6 text-center cursor-pointer transition-colors hover:border-primary peer-focus-visible:border-accent ${
                    dragging ? 'border-primary bg-primary/10' : 'border-divider'
                  }`}
                >
                  <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                  <span className="block font-display font-semibold text-sm">Add a brief or brand files</span>
                  <span className="block text-xs text-muted mt-1">Click or drop images and PDFs here, up to {MAX_FILES}</span>
                </label>
                {files.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {files.map((file, i) => (
                      <li key={`${file.name}-${i}`} className="inline-flex items-center gap-1.5 max-w-full bg-primary/15 text-primary-dark text-xs pl-3 pr-1.5 py-1 rounded-full font-mono">
                        <span className="truncate max-w-[12rem]">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => setFiles((prev) => prev.filter((_, n) => n !== i))}
                          aria-label={`Remove ${file.name}`}
                          className="p-1 rounded-full hover:bg-primary/30"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm px-4 py-3">
                  Your message wasn't sent. Your text is still here, so please try again in a moment.
                </p>
              )}

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-muted">
                  Fields with * are required. See our{' '}
                  <Link to="/privacy" className="underline hover:text-ink">
                    privacy policy
                  </Link>
                  .
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="magnetic-btn inline-flex shrink-0 items-center justify-center gap-2 bg-primary text-deep font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/25 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
const FOOTER_LINK = 'text-white/75 hover:text-primary transition text-sm'

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">{title}</p>
      <ul className="space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className={FOOTER_LINK}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="on-dark relative bg-deep text-white rounded-t-5xl lg:rounded-t-6xl overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-bold text-5xl sm:text-7xl leading-[0.95] tracking-tight">
            Let's move
            <span className="flourish text-primary">your numbers.</span>
          </h2>
          <CtaLink className="self-start lg:self-auto" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2 lg:col-span-3">
            <Logo className="text-white" />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs mt-4">
              Ads, search, social and web, run as one connected system.
            </p>
          </div>
          <FooterColumn title="Services" links={SERVICES.map((s) => ({ label: s.title, href: '#services' }))} />
          <FooterColumn title="Company" links={NAV_LINKS.slice(2)} />
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs font-mono text-white/70">
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open for new projects
          </span>
          <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-primary transition">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-primary transition">
              Terms
            </Link>
            <span>
              © {new Date().getFullYear()} {BRAND}
            </span>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    // Fonts change text height, so measure scroll positions again once loaded.
    let active = true
    document.fonts.ready.then(() => active && ScrollTrigger.refresh())
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Process />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
