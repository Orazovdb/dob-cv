export type Language = 'ru' | 'en'

export type SkillItem = {
  name: string
  years: string
}

export type NavLink = {
  id: string
  label: string
}

export type Translation = {
  meta: {
    title: string
    description: string
  }
  nav: {
    about: string
    skills: string
    backend: string
    contact: string
    menu: string
  }
  hero: {
    badge: string
    role: string
    greeting: string
    experienceBtn: string
    tags: [string, string, string]
  }
  skills: {
    label: string
    title: string
    description: string
    mobileNote: string
    items: SkillItem[]
  }
  backend: {
    label: string
    title: string
    description: string
    items: SkillItem[]
  }
  contact: {
    label: string
    title: string
    closing: string
  }
  cv: {
    downloadBtn: string
  }
  footer: {
    copyright: string
  }
  language: {
    switchTo: string
  }
}
