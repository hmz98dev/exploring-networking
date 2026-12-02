import { ArrowRight, ArrowUpRight, BookOpen, Cable, CheckCircle2, Github, Globe2, GraduationCap, Layers3, Network, Router, ShieldCheck, TerminalSquare, Waypoints } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getLessons, getLessonSections } from '../data/lessons'
import { SiteFooter } from '../components/SiteFooter'
import { Brand } from '../components/Brand'
import { LanguageSelector } from '../components/LanguageSelector'
import { ThemeToggle } from '../components/ThemeToggle'
import { useLanguage } from '../i18n'

export function HomePage() {
  const { language, t } = useLanguage()
  const allLessons = getLessons(language)
  const lessonSections = getLessonSections(language)
  const highlights = [
    { icon: Network, title: t('Start with the big picture'), text: t('big picture description') },
    { icon: Waypoints, title: t('Follow the path of data'), text: t('path of data description') },
    { icon: TerminalSquare, title: t('Practise real commands'), text: t('commands description') },
  ]
  const firstLesson = allLessons[0]
  return <div className="home-shell">
    <header className="home-header"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"><Brand /><div className="flex items-center gap-3"><LanguageSelector /><ThemeToggle /><a href="https://github.com/hmz98dev/exploring-networking" target="_blank" rel="noreferrer" className="header-github"><Github size={16} /><span className="hidden sm:inline">GitHub</span><ArrowUpRight size={13} /></a><Link to={`/learn/${firstLesson.slug}`} className="button-primary !px-4 !py-2.5">{t('Start learning')} <ArrowRight size={15} /></Link></div></div></header>
    <main>
      <section className="home-hero relative overflow-hidden">
        <div className="hero-grid" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.04fr_.96fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="eyebrow-pill"><span className="eyebrow-dot" /> {t('A practical guide to networking fundamentals')}</div>
            <h1>{t('Understand the')} <span>{t('network')}</span> {t('behind everything.')}</h1>
            <p className="hero-copy">{t('hero description')}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3"><Link to={`/learn/${firstLesson.slug}`} className="button-primary">{t('Explore the course')} <ArrowRight size={16} /></Link><a href="#course-outline" className="button-secondary">{t('View learning path')} <BookOpen size={15} /></a></div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200/70 pt-6 text-xs font-semibold text-slate-500"><span className="inline-flex items-center gap-2"><BookOpen size={14} className="text-teal-600" /> {allLessons.length} {t('concise lessons')}</span><span className="inline-flex items-center gap-2"><GraduationCap size={15} className="text-teal-600" /> {t('Beginner-friendly')}</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} className="text-teal-600" /> {t('Learn at your pace')}</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-wrap"><img src="https://logtech.in/assets/images/services/networking.png" alt={t('Network switch rack with Ethernet cabling')} /><div className="hero-photo-shade" /><div className="photo-label"><span className="live-dot" /> {t('THE CONNECTED WORLD')} <span className="font-mono text-[10px] text-white/50">01 / 04</span></div></div>
            <div className="floating-card floating-card-top"><span className="mini-icon teal"><Router size={17} /></span><span><strong>Routing</strong><small>{t('Connecting networks')}</small></span><span className="status-dot" /></div>
            <div className="floating-card floating-card-bottom"><span className="mini-icon blue"><Globe2 size={17} /></span><span><strong>{t('DNS lookup')}</strong><small>{t('Names → addresses')}</small></span><span className="font-mono text-[10px] text-teal-700">OK</span></div>
            <div className="hero-deco hero-deco-one" /><div className="hero-deco hero-deco-two" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-9 max-w-xl"><span className="section-kicker">{t('THE APPROACH')}</span><h2 className="section-title">{t('Networking, made approachable.')}</h2><p className="section-copy">{t('approach description')}</p></div>
        <div className="grid gap-4 md:grid-cols-3">{highlights.map((item, index) => <article className="feature-card" key={item.title}><span className="feature-icon"><item.icon size={20} /></span><span className="feature-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section id="course-outline" className="course-overview-section scroll-mt-20 py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="section-kicker">{t('THE LEARNING PATH')}</span><h2 className="section-title">{t('From first connection to troubleshooting.')}</h2><p className="section-copy">{t('learning path description')}</p></div><span className="course-total"><BookOpen size={14} /> {allLessons.length} {t('lessons · 4 chapters')}</span></div>
        <div className="grid gap-5 lg:grid-cols-2">{lessonSections.map((section, index) => <div className="chapter-card" key={section.title}><div className="mb-4 flex items-start justify-between"><div><span className="chapter-number">{t('CHAPTER')} 0{index + 1}</span><h3>{section.title}</h3><p>{section.description}</p></div><span className="chapter-icon">{index === 0 ? <Cable size={18} /> : index === 1 ? <Layers3 size={18} /> : index === 2 ? <Globe2 size={18} /> : <ShieldCheck size={18} />}</span></div><div className="space-y-1">{section.lessons.map((lesson) => <Link to={`/learn/${lesson.slug}`} className="outline-lesson" key={lesson.slug}><span className="outline-dot" /><span className="min-w-0 flex-1 truncate">{lesson.title}</span><span className="text-[10px] font-medium text-slate-400">{lesson.readTime}</span><ArrowUpRight size={13} className="text-slate-300" /></Link>)}</div></div>)}</div>
        <div className="mt-9 flex justify-center"><Link to={`/learn/${firstLesson.slug}`} className="button-primary">{t('Begin with lesson 01')} <ArrowRight size={15} /></Link></div>
      </div></section>
    </main>
    <SiteFooter />
  </div>
}
