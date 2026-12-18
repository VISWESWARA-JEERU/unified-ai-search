import {
  BookOpen,
  Cloud,
  Database,
  FileText,
  Folder,
  Globe,
  HardDrive,
  Inbox,
  Mail,
  Plug,
  Server,
  Table,
} from 'lucide-react'

const ICONS = {
  gmail: Mail,
  outlook: Inbox,
  postgresql: Database,
  mysql: Server,
  google_drive: HardDrive,
  onedrive: Cloud,
  sharepoint: Folder,
  internal_documents: FileText,
  web_search: Globe,
  external_apis: Plug,
  public_datasets: Table,
  research_sources: BookOpen,
}

export default function SourceGlyph({ id, className = 'h-4 w-4' }) {
  const Icon = ICONS[id] || FileText
  return <Icon className={className} aria-hidden="true" />
}
