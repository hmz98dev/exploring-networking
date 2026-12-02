import { ArrowRight, ArrowUpRight, BookOpen, Cable, CheckCircle2, Github, Globe2, GraduationCap, Layers3, Network, Router, ShieldCheck, TerminalSquare, Waypoints } from 'lucide-react'
import { Link } from 'react-router-dom'
import { allLessons, lessonSections } from '../data/lessons'
import { SiteFooter } from '../components/SiteFooter'
import { Brand } from '../components/Brand'

const highlights = [
  { icon: Network, title: 'Start with the big picture', text: 'Understand what a network does before diving into the technical details.' },
  { icon: Waypoints, title: 'Follow the path of data', text: 'Connect addressing, switching, routing, protocols and services.' },
  { icon: TerminalSquare, title: 'Practise real commands', text: 'Meet the tools used to inspect and troubleshoot everyday networks.' },
]

export function HomePage() {
  const firstLesson = allLessons[0]
  return <div className="home-shell">
    <header className="home-header"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"><Brand /><div className="flex items-center gap-3"><a href="https://github.com/hmz98dev/exploring-networking" target="_blank" rel="noreferrer" className="header-github"><Github size={16} /><span className="hidden sm:inline">GitHub</span><ArrowUpRight size={13} /></a><Link to={`/learn/${firstLesson.slug}`} className="button-primary !px-4 !py-2.5">Start learning <ArrowRight size={15} /></Link></div></div></header>
    <main>
      <section className="home-hero relative overflow-hidden">
        <div className="hero-grid" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.04fr_.96fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="eyebrow-pill"><span className="eyebrow-dot" /> A practical guide to networking fundamentals</div>
            <h1>Understand the <span>network</span> behind everything.</h1>
            <p className="hero-copy">A clear, hands-on introduction to how computers connect, communicate and share information. Build your networking foundation one concept at a time.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3"><Link to={`/learn/${firstLesson.slug}`} className="button-primary">Explore the course <ArrowRight size={16} /></Link><a href="#course-outline" className="button-secondary">View learning path <BookOpen size={15} /></a></div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200/70 pt-6 text-xs font-semibold text-slate-500"><span className="inline-flex items-center gap-2"><BookOpen size={14} className="text-teal-600" /> {allLessons.length} concise lessons</span><span className="inline-flex items-center gap-2"><GraduationCap size={15} className="text-teal-600" /> Beginner-friendly</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} className="text-teal-600" /> Learn at your pace</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-wrap"><img src="https://logtech.in/assets/images/services/networking.png" alt="Network switch rack with Ethernet cabling" /><div className="hero-photo-shade" /><div className="photo-label"><span className="live-dot" /> THE CONNECTED WORLD <span className="font-mono text-[10px] text-white/50">01 / 04</span></div></div>
            <div className="floating-card floating-card-top"><span className="mini-icon teal"><Router size={17} /></span><span><strong>Routing</strong><small>Connecting networks</small></span><span className="status-dot" /></div>
            <div className="floating-card floating-card-bottom"><span className="mini-icon blue"><Globe2 size={17} /></span><span><strong>DNS lookup</strong><small>Names → addresses</small></span><span className="font-mono text-[10px] text-teal-700">OK</span></div>
            <div className="hero-deco hero-deco-one" /><div className="hero-deco hero-deco-two" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-9 max-w-xl"><span className="section-kicker">THE APPROACH</span><h2 className="section-title">Networking, made <span>approachable.</span></h2><p className="section-copy">No assumed experience. Just the essential building blocks, explained in plain language and connected to real IT tasks.</p></div>
        <div className="grid gap-4 md:grid-cols-3">{highlights.map((item, index) => <article className="feature-card" key={item.title}><span className="feature-icon"><item.icon size={20} /></span><span className="feature-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section id="course-outline" className="course-overview-section scroll-mt-20 py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="section-kicker">THE LEARNING PATH</span><h2 className="section-title">From first connection to <span>troubleshooting.</span></h2><p className="section-copy">Follow the lessons in order, or jump to a topic you want to revisit.</p></div><span className="course-total"><BookOpen size={14} /> {allLessons.length} lessons · 4 chapters</span></div>
        <div className="grid gap-5 lg:grid-cols-2">{lessonSections.map((section, index) => <div className="chapter-card" key={section.title}><div className="mb-4 flex items-start justify-between"><div><span className="chapter-number">CHAPTER 0{index + 1}</span><h3>{section.title}</h3><p>{section.description}</p></div><span className="chapter-icon">{index === 0 ? <Cable size={18} /> : index === 1 ? <Layers3 size={18} /> : index === 2 ? <Globe2 size={18} /> : <ShieldCheck size={18} />}</span></div><div className="space-y-1">{section.lessons.map((lesson) => <Link to={`/learn/${lesson.slug}`} className="outline-lesson" key={lesson.slug}><span className="outline-dot" /><span className="min-w-0 flex-1 truncate">{lesson.title}</span><span className="text-[10px] font-medium text-slate-400">{lesson.readTime}</span><ArrowUpRight size={13} className="text-slate-300" /></Link>)}</div></div>)}</div>
        <div className="mt-9 flex justify-center"><Link to={`/learn/${firstLesson.slug}`} className="button-primary">Begin with lesson 01 <ArrowRight size={15} /></Link></div>
      </div></section>
    </main>
    <SiteFooter />
  </div>
}
