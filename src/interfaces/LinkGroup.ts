export interface LinkGroup {
  groupName?: string
  links: {
    text: string
    href: string
    internal?: boolean
  }[]
}
