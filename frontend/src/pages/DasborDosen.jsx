import { ModulePanel, ServerPanel } from '../components/WorkspacePanels'

export default function DasborDosen({ modul, health }) {
  return (
    <div className="workspace-panels">
      <ModulePanel modul={modul} />
      <ServerPanel health={health} />
    </div>
  )
}
