import type { Locale } from "@/lib/LocaleProvider";

export type HomeContent = Readonly<{
  eyebrow: string;
  title: string;
  highlightedTitle: string;
  introduction: string;
  primaryAction: string;
  secondaryAction: string;
  imageAlt: string;
  principles: readonly string[];
}>;

export const HOME_CONTENT: Record<Locale, HomeContent> = {
  en: {
    eyebrow: "Youth-led · Zwolnieni z Teorii",
    title: "Looks convincing.",
    highlightedTitle: "Is it true?",
    introduction:
      "Knowing is not enough. Learn how to check. We help you recognize manipulation, verify information, and make safer decisions in the age of AI through realistic situations.",
    primaryAction: "Break down a message",
    secondaryAction: "Explore our method",
    imageAlt:
      "Two linked loops illustrate a message being checked against a reliable source.",
    principles: [
      "Less automatic trust",
      "More thoughtful questions",
      "Practice, not just theory",
    ],
  },
  pl: {
    eyebrow: "Młodzieżowy · Zwolnieni z Teorii",
    title: "Wygląda prawdziwie.",
    highlightedTitle: "Sprawdź, czy jest.",
    introduction:
      "Nie tylko wiedzieć. Umieć sprawdzić. Uczymy rozpoznawać manipulacje, weryfikować informacje i podejmować bezpieczniejsze decyzje w erze AI. Przez sytuacje z życia nie same definicje.",
    primaryAction: "Rozłóż wiadomość na części",
    secondaryAction: "Poznaj naszą metodę",
    imageAlt:
      "Dwa połączone ogniwa symbolizują sprawdzanie wiadomości w wiarygodnym źródle.",
    principles: [
      "Mniej automatycznego zaufania",
      "Więcej dobrych pytań",
      "Praktyka zamiast samej teorii",
    ],
  },
};
