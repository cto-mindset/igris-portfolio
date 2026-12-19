import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { TechNotesSection } from './components/TechNotesSection'
import { StackAndMentor } from './components/StackAndMentor'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ToastProvider } from './components/ToastProvider'
import { I18nProvider } from './lib/I18nProvider'
import { useI18n } from './lib/i18n'
import { ui } from './config/copy'

function Page() {
  const { t } = useI18n()
  return (
    <>
      <a
        href="#top"
        className="sr-only z-50 rounded-md bg-ink px-3 py-2 text-sm text-obsidian focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t(ui.nav.skip)}
      </a>
      <Navbar />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <ProjectsSection />
        <TechNotesSection />
        <StackAndMentor />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <ToastProvider>
        <Page />
      </ToastProvider>
    </I18nProvider>
  )
}
