export type NavigationItem = {
  label: string
  description: string
  active?: boolean
}

export type NavigationSection = {
  heading: string
  items: NavigationItem[]
}

export type StatCard = {
  label: string
  value: string
  trendLabel: string
  trendVariant: 'positive' | 'negative' | 'neutral'
}

export type Initiative = {
  title: string
  description: string
  status: string
  eta: string
}

export type ActivityEvent = {
  actor: string
  action: string
  time: string
}

export type Member = {
  name: string
  email: string
  role: string
  since: string
}

export type User = {
  name: string
  email: string
}