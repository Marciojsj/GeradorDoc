import { Button } from '../ui/Button'
import type { ActiveTab } from '../../store/readmeStore'

interface MobileTabsProps {
  activeTab: ActiveTab
  onChange: (tab: ActiveTab) => void
}

export const MobileTabs = ({ activeTab, onChange }: MobileTabsProps) => (
  <div className="flex gap-2 lg:hidden">
    <Button
      variant={activeTab === 'form' ? 'primary' : 'secondary'}
      onClick={() => onChange('form')}
    >
      Formulario
    </Button>
    <Button
      variant={activeTab === 'preview' ? 'primary' : 'secondary'}
      onClick={() => onChange('preview')}
    >
      Preview
    </Button>
  </div>
)
