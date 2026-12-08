export interface LegalDocument {
  name: string
  href: string
  lastUpdated: string
  developer: string
  body: {
    title?: string
    header?: string[]
    list?: string[]
    footer?: string[]
  }[]
}
