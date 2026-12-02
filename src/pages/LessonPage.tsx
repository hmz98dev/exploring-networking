import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, GraduationCap, Menu, PanelLeftClose } from 'lucide-react'
import { getLessons } from '../data/lessons'
import { Brand } from '../components/Brand'
import { Sidebar } from '../components/Sidebar'
import { ContentRenderer } from '../components/ContentRenderer'
import { SiteFooter } from '../components/SiteFooter'
import { LanguageSelector } from '../components/LanguageSelector'
import { ThemeToggle } from '../components/ThemeToggle'
import { useLanguage } from '../i18n'

export function LessonPage({ completed, setCompleted }: { completed: string[]; setCompleted: (next: string[]) => void }) {
  const { language, t } = useLanguage()
  const { slug = '' } = useParams()
  const allLessons = getLessons(language)
  const lessonIndex = allLessons.findIndex((item) => item.slug === slug)
  const lesson = allLessons[lessonIndex]
  const isComplete = completed.includes(slug)
  const previous = allLessons[lessonIndex - 1]
  const next = allLessons[lessonIndex + 1]
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [slug])
  if (!lesson) return <Navigate to="/" replace />

  const toggleComplete = () => {
    setCompleted(isComplete ? completed.filter((item) => item !== slug) : [...completed, slug])
  }

  return <div className="docs-shell min-h-screen">
    <header className="docs-header">
      <div className="flex h-[66px] items-center justify-between px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3"><button className="icon-button md:hidden" onClick={() => setSidebarOpen(true)} aria-label={t('Open lesson navigation')}><Menu size={20} /></button><div className="hidden md:block"><Brand /></div><div className="md:hidden"><Brand compact /></div><span className="header-divider hidden md:block" /><span className="hidden truncate text-xs font-semibold text-slate-400 md:block">{t('Documentation / Fundamentals')}</span></div>
      <div className="flex items-center gap-3"><LanguageSelector /><ThemeToggle /><Link to="/" className="docs-home-link">{t('Home')}</Link><a href="https://github.com/hmz98dev/exploring-networking" target="_blank" rel="noreferrer" className="docs-source-link">{t('Source')} <ArrowRight size={13} /></a></div>
      </div>
    </header>
    <div className="docs-layout">
      <Sidebar activeSlug={slug} completed={completed} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="docs-main">
        <div className="reading-column">
          <div className="lesson-breadcrumb"><span>{t('Course')}</span><span className="breadcrumb-slash">/</span><span>{lesson.section}</span></div>
          <div className="lesson-heading-block">
            <div className="mb-4 flex flex-wrap items-center gap-2"><span className="level-pill"><GraduationCap size={12} /> {t(lesson.level)}</span><span className="read-time"><Clock3 size={12} /> {lesson.readTime}</span><span className="lesson-count">{t('LESSON')} {String(lessonIndex + 1).padStart(2, '0')} / {String(allLessons.length).padStart(2, '0')}</span></div>
            <h1>{lesson.title}</h1>
            <p>{lesson.description}</p>
          </div>
          <div className="reading-divider" />
          <ContentRenderer blocks={lesson.blocks} />
          <section className="takeaways-card">
            <div className="takeaways-title"><span className="takeaways-check"><Check size={16} /></span><div><span>{t('KEY TAKEAWAYS')}</span><h2>{t('What you should remember')}</h2></div></div>
            <ul>{lesson.takeaways.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul>
          </section>
          <div className="completion-row"><div><strong>{isComplete ? t('Lesson completed') : t('Finished this lesson?')}</strong><p>{isComplete ? t('progress saved') : t('mark progress')}</p></div><button onClick={toggleComplete} className={`complete-button ${isComplete ? 'is-complete' : ''}`}>{isComplete ? <CheckCircle2 size={16} /> : <Check size={16} />}{isComplete ? t('Completed') : t('Mark complete')}</button></div>
          <div className="lesson-pagination">
            {previous ? <Link to={`/learn/${previous.slug}`} className="pagination-card pagination-previous"><span><ArrowLeft size={14} /> {t('PREVIOUS LESSON')}</span><strong>{previous.title}</strong></Link> : <span />}
            {next ? <Link to={`/learn/${next.slug}`} className="pagination-card pagination-next"><span>{t('NEXT LESSON')} <ArrowRight size={14} /></span><strong>{next.title}</strong></Link> : <Link to="/" className="pagination-card pagination-next"><span>{t('COURSE FINISHED')} <ArrowRight size={14} /></span><strong>{t('Back to the overview')}</strong></Link>}
          </div>
          <div className="docs-mobile-footer"><Link to="/" className="inline-flex items-center gap-2"><PanelLeftClose size={14} /> {t('Course overview')}</Link><span>{t('Exploring Networking')}</span></div>
        </div>
      </main>
    </div>
    <SiteFooter />
  </div>
}
