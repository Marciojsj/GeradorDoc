import { Button } from '../ui/Button'
import { usePwaInstall } from '../../hooks/usePwaInstall'
import type { ThemeMode } from '../../store/readmeStore'

interface HeaderProps {
  theme: ThemeMode
  onToggleTheme: () => void
}

export const Header = ({ theme, onToggleTheme }: HeaderProps) => {
  const { canInstall, promptInstall } = usePwaInstall()

  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-panel/70 p-6 shadow-panel md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-muted">README Generator</p>
        <h1 className="text-2xl font-semibold text-ink">Crie READMEs de impacto</h1>
        <p className="text-sm text-muted">
          Preencha o formulario, ajuste o preview e exporte um README.md pronto.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {canInstall ? (
          <Button variant="secondary" onClick={promptInstall}>
            Instalar app
          </Button>
        ) : null}
        <Button variant="ghost" onClick={onToggleTheme}>
          Tema: {theme === 'dark' ? 'Escuro' : 'Claro'}
        </Button>
      </div>
    </header>
  )
}
