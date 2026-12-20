export interface LegalDocument {
  name: string
  href: string
  lastUpdated: string
  developer: string
  body: {
    title?: string
    header?: { title?: string; body: string }[]
    list?: string[]
    footer?: { title?: string; body: string }[]
  }[]
}
