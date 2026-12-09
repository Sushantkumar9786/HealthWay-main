/**
 * HealthWay Translations Registry
 * Integrated Healthcare Platform
 */

import en from './en';

export { en };

export const TRANSLATIONS = {
  en
} as const;

export type SupportedLanguage = keyof typeof TRANSLATIONS;
export default TRANSLATIONS;
