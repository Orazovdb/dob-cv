import type { Translation } from '../types'

export const en: Translation = {
  meta: {
    title: 'Dovran Orazov — Portfolio',
    description:
      'Dovran Orazov — Frontend / React Developer. React, Next.js, TypeScript.',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    backend: 'Backend',
    contact: 'Contact',
    menu: 'Menu',
  },
  hero: {
    badge: 'Open to opportunities',
    role: 'Frontend / React Developer',
    greeting:
      'I build fast, scalable interfaces with React, TypeScript, and React Native.',
    experienceBtn: 'My experience',
    tags: ['Frontend', 'Mobile', 'FSD'],
  },
  skills: {
    label: 'Experience',
    title: 'Frontend & Mobile',
    description: 'Stack I use in production',
    mobileNote:
      'Experienced in cross-platform mobile development for iOS and Android using React Native and Expo.',
    items: [
      { name: 'React / Next.js', years: '2–3 years' },
      { name: 'TypeScript', years: '2–3 years' },
      { name: 'React Native (Expo)', years: '~2 years' },
      { name: 'TanStack Query', years: '2–2.5 years' },
      { name: 'MobX / Effector', years: '2–2.5 years' },
      { name: 'Radix UI / MUI / Mantine', years: '~2 years' },
      { name: 'FSD', years: '~2 years' },
      { name: 'Docker', years: '~1 year' },
    ],
  },
  backend: {
    label: 'Additionally',
    title: 'Backend Experience',
    description:
      'I understand the full development cycle and can work with server-side technologies',
    items: [
      { name: 'NestJS', years: '' },
      { name: 'PostgreSQL', years: '' },
      { name: 'Redis', years: '' },
    ],
  },
  contact: {
    label: 'Contact',
    title: "Let's connect",
    closing: "I'd be happy to discuss how I can contribute to your team!",
  },
  cv: {
    downloadBtn: 'Download CV',
  },
  footer: {
    copyright: 'Dovran Orazov',
  },
  language: {
    switchTo: 'Переключить на русский',
  },
}
