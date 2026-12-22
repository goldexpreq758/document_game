
import type { LanguageCode } from "./types";

export interface LanguageDefinition {
  code: LanguageCode;
  name: string;
  direction: "ltr" | "rtl";
  isDefault: boolean;
}

export const LANGUAGES: LanguageDefinition[] = [
  { code: "en", name: "English", direction: "ltr", isDefault: true },
  { code: "zh-CN", name: "Chinese (Simplified)", direction: "ltr", isDefault: false },
  { code: "es", name: "Spanish", direction: "ltr", isDefault: false },
  { code: "hi", name: "Hindi", direction: "ltr", isDefault: false },
  { code: "ar", name: "Arabic", direction: "rtl", isDefault: false },
  { code: "fr", name: "French", direction: "ltr", isDefault: false },
  { code: "bn", name: "Bengali", direction: "ltr", isDefault: false },
  { code: "pt", name: "Portuguese", direction: "ltr", isDefault: false },
  { code: "ru", name: "Russian", direction: "ltr", isDefault: false },
  { code: "ur", name: "Urdu", direction: "rtl", isDefault: false },
  { code: "id", name: "Indonesian", direction: "ltr", isDefault: false },
  { code: "de", name: "German", direction: "ltr", isDefault: false },
  { code: "ja", name: "Japanese", direction: "ltr", isDefault: false },
  { code: "ha", name: "Hausa", direction: "ltr", isDefault: false },
  { code: "pa", name: "Punjabi", direction: "ltr", isDefault: false },
  { code: "mr", name: "Marathi", direction: "ltr", isDefault: false },
  { code: "te", name: "Telugu", direction: "ltr", isDefault: false },
  { code: "tr", name: "Turkish", direction: "ltr", isDefault: false },
  { code: "vi", name: "Vietnamese", direction: "ltr", isDefault: false },
  { code: "gu", name: "Gujarati", direction: "ltr", isDefault: false },
  { code: "ko", name: "Korean", direction: "ltr", isDefault: false },
  { code: "it", name: "Italian", direction: "ltr", isDefault: false },
  { code: "th", name: "Thai", direction: "ltr", isDefault: false },
  { code: "nl", name: "Dutch", direction: "ltr", isDefault: false },
  { code: "pl", name: "Polish", direction: "ltr", isDefault: false },
  { code: "uk", name: "Ukrainian", direction: "ltr", isDefault: false },
  { code: "ro", name: "Romanian", direction: "ltr", isDefault: false },
  { code: "el", name: "Greek", direction: "ltr", isDefault: false },
  { code: "cs", name: "Czech", direction: "ltr", isDefault: false },
  { code: "sv", name: "Swedish", direction: "ltr", isDefault: false },
  { code: "hu", name: "Hungarian", direction: "ltr", isDefault: false },
  { code: "he", name: "Hebrew", direction: "rtl", isDefault: false },
  { code: "fa", name: "Persian", direction: "rtl", isDefault: false },
  { code: "ms", name: "Malay", direction: "ltr", isDefault: false },
  { code: "fil", name: "Filipino", direction: "ltr", isDefault: false },
  { code: "sw", name: "Swahili", direction: "ltr", isDefault: false },
  { code: "ta", name: "Tamil", direction: "ltr", isDefault: false },
  { code: "yo", name: "Yoruba", direction: "ltr", isDefault: false },
  { code: "kn", name: "Kannada", direction: "ltr", isDefault: false },
  { code: "si", name: "Sinhala", direction: "ltr", isDefault: false }
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export function getLanguage(
  code: LanguageCode
): LanguageDefinition | undefined {
  return LANGUAGES.find(
    language => language.code === code
  );
}

export function getLanguageDirection(
  code: LanguageCode
): "ltr" | "rtl" {
  return getLanguage(code)?.direction ?? "ltr";
}
