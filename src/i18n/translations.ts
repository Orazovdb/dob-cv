import { en } from './locales/en'
import { ru } from './locales/ru'
import type { Language, Translation } from './types'

export const translations: Record<Language, Translation> = {
  ru,
  en,
}
