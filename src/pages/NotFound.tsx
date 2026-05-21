import { Button } from '../components/ui/Button'

export const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <h2 className="text-2xl font-semibold text-ink">Pagina nao encontrada</h2>
    <p className="text-sm text-muted">A rota solicitada nao existe.</p>
    <Button variant="secondary" onClick={() => window.location.assign('/')}
      Voltar ao inicio
    </Button>
  </div>
)
