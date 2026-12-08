import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { ReticleIcon } from '../TacticalIcons'
import { AdminDashboard } from './AdminDashboard'
import { AdminLogin } from './AdminLogin'

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [isCheckingSession, setIsCheckingSession] = useState(Boolean(supabase))

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Painel IAT • Controle de Leads | Alessandro Rodrigues'
    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    if (!supabase) {
      setIsCheckingSession(false)
      return
    }

    let isMounted = true

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!isMounted) return
        setSession(data.session ?? null)
        setIsCheckingSession(false)
      })
      .catch(() => {
        if (!isMounted) return
        setSession(null)
        setIsCheckingSession(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) return
      setSession(nextSession)
      setIsCheckingSession(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (isCheckingSession) {
    return (
      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 text-center">
        <ReticleIcon className="mb-3 h-8 w-8 animate-spin text-[#C8963E]" />
        <p className="font-[family-name:var(--font-tech)] text-[12px] font-bold tracking-[0.22em] text-[#8A929E] uppercase">
          Verificando credenciais...
        </p>
      </div>
    )
  }

  if (!session) {
    return <AdminLogin />
  }

  return <AdminDashboard userEmail={session.user?.email} />
}
