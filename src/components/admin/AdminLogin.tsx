import { useState, type FormEvent } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { isSupabaseConfigured, supabase, supabaseConfigError } from '../../lib/supabase'
import { navigateToRoute } from '../../utils/router'
import { ReticleIcon } from '../TacticalIcons'

export function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage(null)

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        supabaseConfigError ??
          'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY para habilitar a autenticação.'
      )
      return
    }

    if (!email.trim() || !password) {
      setErrorMessage('Informe seu e-mail e sua senha de acesso.')
      return
    }

    setIsLoading(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        if (
          error.message.toLowerCase().includes('invalid login credentials') ||
          error.message.toLowerCase().includes('invalid credentials')
        ) {
          setErrorMessage('Credenciais inválidas. Verifique seu e-mail e senha e tente novamente.')
        } else if (error.message.toLowerCase().includes('email not confirmed')) {
          setErrorMessage('E-mail ainda não confirmado no Supabase Authentication.')
        } else {
          setErrorMessage(`Não foi possível autenticar: ${error.message}`)
        }
      }
    } catch {
      setErrorMessage('Erro de conexão ao tentar autenticar. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-[400px]">
        {/* Cartão de Login Tático */}
        <section
          aria-labelledby="admin-login-title"
          className="relative rounded-xl border border-[#262A30] bg-[#121417]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.03)]"
        >
          {/* Cantoneiras ópticas */}
          <span
            className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#C8963E]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#C8963E]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#C8963E]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#C8963E]/60"
            aria-hidden="true"
          />

          {/* Cabeçalho do login */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-[#C8963E]/40 bg-[#0D0F12] text-[#C8963E] shadow-[0_0_24px_rgba(200,150,62,0.12)]">
              <ReticleIcon className="h-6 w-6" />
            </div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-sm border border-[#262A30] bg-[#0D0F12] px-2.5 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C] animate-laser-pulse" />
              <span className="font-[family-name:var(--font-tech)] text-[10px] font-bold tracking-[0.22em] text-[#9DA5B1] uppercase">
                ÁREA PROTEGIDA
              </span>
            </div>

            <h1
              id="admin-login-title"
              className="font-[family-name:var(--font-display)] text-[1.35rem] font-bold tracking-[0.1em] text-[#F1F3F5] uppercase"
            >
              ACESSO RESTRITO <span className="text-[#C8963E]">•</span> PAINEL IAT
            </h1>
            <p className="mt-1 text-[12.5px] text-[#8A929E]">
              Alessandro Rodrigues — Gestão de Contatos e Leads
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* E-mail */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.15em] text-[#B0B7C3] uppercase"
              >
                E-mail
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7681]" />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="instrutor@exemplo.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  className="w-full rounded-lg border border-[#262A30] bg-[#0D0F12] py-3 pr-3.5 pl-10 text-[14px] text-[#ECEFF4] placeholder-[#5B636E] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
                />
              </div>
            </div>

            {/* Senha */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block font-[family-name:var(--font-tech)] text-[11.5px] font-semibold tracking-[0.15em] text-[#B0B7C3] uppercase"
              >
                Senha
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7681]" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errorMessage) setErrorMessage(null)
                  }}
                  className="w-full rounded-lg border border-[#262A30] bg-[#0D0F12] py-3 pr-11 pl-10 text-[14px] text-[#ECEFF4] placeholder-[#5B636E] transition-colors outline-none focus:border-[#C8963E] focus:ring-2 focus:ring-[#C8963E]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-[#6E7681] transition-colors hover:text-[#C8963E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Erro de login */}
            {errorMessage ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/65 bg-[#B91C1C]/12 px-3.5 py-2.5 text-[12.5px] leading-snug text-[#FCA5A5]"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            {/* Botão Entrar */}
            <button
              type="submit"
              disabled={isLoading}
              className="metallic-sheen mt-1 flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#E5BC6E]/60 bg-gradient-to-b from-[#D9A74B] via-[#C8963E] to-[#A97B2B] px-5 py-3.5 text-[#08090A] shadow-[0_10px_26px_rgba(200,150,62,0.22),inset_0_1px_0_rgba(255,244,218,0.45)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="font-[family-name:var(--font-display)] text-[14.5px] font-bold tracking-[0.12em] uppercase">
                    AUTENTICANDO...
                  </span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-[family-name:var(--font-display)] text-[14.5px] font-bold tracking-[0.12em] uppercase">
                    ENTRAR NO PAINEL
                  </span>
                </>
              )}
            </button>
          </form>

          {/* Voltar para a página inicial */}
          <div className="mt-5 border-t border-[#262A30]/90 pt-4 text-center">
            <button
              type="button"
              onClick={() => navigateToRoute('home')}
              className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[12.5px] font-medium text-[#9DA5B1] transition-colors hover:text-[#DFB15B] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar à página inicial</span>
            </button>
          </div>
        </section>

        <p className="mt-5 text-center font-[family-name:var(--font-tech)] text-[11px] font-semibold tracking-[0.18em] text-[#5B636E] uppercase">
          © Alessandro Rodrigues <span className="text-[#C8963E]">•</span> IAT
        </p>
      </div>
    </div>
  )
}
