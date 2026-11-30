import { ModulePanel, ServerPanel } from '../components/WorkspacePanels'

export default function StudentView({ modul, health }) {
  return (
    <div className="workspace-panels student-workspace">
      <ModulePanel modul={modul} />
      <ServerPanel health={health} />
    </div>
  )
}
