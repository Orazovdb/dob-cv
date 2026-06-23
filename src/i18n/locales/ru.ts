import type { Translation } from '../types'

export const ru: Translation = {
  meta: {
    title: 'Довран Оразов — Portfolio',
    description:
      'Довран Оразов — Frontend / React Developer. React, Next.js, TypeScript.',
  },
  nav: {
    about: 'Обо мне',
    skills: 'Навыки',
    backend: 'Backend',
    contact: 'Контакты',
    menu: 'Меню',
  },
  hero: {
    badge: 'Открыт к предложениям',
    role: 'Frontend / React Developer',
    greeting:
      'Создаю быстрые и масштабируемые интерфейсы на React, TypeScript и React Native.',
    experienceBtn: 'Мой опыт',
    tags: ['Frontend', 'Mobile', 'FSD'],
  },
  skills: {
    label: 'Опыт',
    title: 'Frontend & Mobile',
    description: 'Стек, с которым работаю в продакшене',
    mobileNote:
      'Есть опыт кроссплатформенной мобильной разработки под iOS и Android с использованием React Native и Expo.',
    items: [
      { name: 'React / Next.js', years: '2–3 года' },
      { name: 'TypeScript', years: '2–3 года' },
      { name: 'React Native (Expo)', years: '~2 года' },
      { name: 'TanStack Query', years: '2–2.5 года' },
      { name: 'MobX / Effector', years: '2–2.5 года' },
      { name: 'Radix UI / MUI / Mantine', years: '~2 года' },
      { name: 'FSD', years: '~2 года' },
      { name: 'Docker', years: '~1 год' },
    ],
  },
  backend: {
    label: 'Дополнительно',
    title: 'Backend опыт',
    description:
      'Понимаю полный цикл разработки и умею работать с серверной частью',
    items: [
      { name: 'NestJS', years: '' },
      { name: 'PostgreSQL', years: '' },
      { name: 'Redis', years: '' },
    ],
  },
  contact: {
    label: 'Связь',
    title: 'Контакты',
    closing: 'Буду рад обсудить, как могу быть полезен вашей команде!',
  },
  cv: {
    downloadBtn: 'Скачать CV',
  },
  footer: {
    copyright: 'Довран Оразов',
  },
  language: {
    switchTo: 'Switch to English',
  },
}
