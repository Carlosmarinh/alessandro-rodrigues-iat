import { useEffect, useState } from 'react'
import { DirectActions } from './components/DirectActions'
import { Footer } from './components/Footer'
import { HeroHeader } from './components/HeroHeader'
import { LeadForm } from './components/LeadForm'
import { PillarsSection } from './components/PillarsSection'
import { TelemetryDivider } from './components/TacticalIcons'
import { AdminPage } from './components/admin/AdminPage'
import { resolveCurrentRoute, type AppRoute } from './utils/router'

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveCurrentRoute())

  useEffect(() => {
    const syncRoute = () => setRoute(resolveCurrentRoute())
    window.addEventListener('popstate', syncRoute)
    window.addEventListener('hashchange', syncRoute)
    return () => {
      window.removeEventListener('popstate', syncRoute)
      window.removeEventListener('hashchange', syncRoute)
    }
  }, [])

  return (
    <div className="bg-carbon-tactical relative min-h-dvh w-full overflow-x-hidden">
      {/* Malha tática / retícula de fundo */}
      <div
        className="bg-reticle-grid pointer-events-none fixed inset-0"
        aria-hidden="true"
      />

      {/* Mira óptica gigante ultra-sutil no topo do background */}
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none fixed top-[-140px] left-1/2 h-[540px] w-[540px] -translate-x-1/2 opacity-[0.06]"
        aria-hidden="true"
      >
        <circle cx="300" cy="300" r="240" fill="none" stroke="#C8963E" strokeWidth="1" />
        <circle
          cx="300"
          cy="300"
          r="170"
          fill="none"
          stroke="#E6E8EB"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <line x1="300" y1="10" x2="300" y2="590" stroke="#E6E8EB" strokeWidth="0.75" />
        <line x1="10" y1="300" x2="590" y2="300" stroke="#E6E8EB" strokeWidth="0.75" />
      </svg>

      {route === 'admin' ? (
        <AdminPage />
      ) : (
        /* Container Mobile-First (máximo de 480px centralizado no desktop) */
        <main className="relative z-10 mx-auto w-full max-w-[480px] px-4 py-6 sm:px-5 sm:py-8">
          <HeroHeader />

          <DirectActions />

          <TelemetryDivider label="PILARES DA INSTRUÇÃO" code="01—03" />

          <PillarsSection />

          <TelemetryDivider label="ATENDIMENTO & ORÇAMENTO" code="IAT" />

          <LeadForm />

          <Footer />
        </main>
      )}
    </div>
  )
}
