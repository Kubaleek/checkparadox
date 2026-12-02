import type { Locale } from "@/lib/LocaleProvider";

export type PracticeStage = 0 | 1 | 2;
export type PracticeStep = Readonly<{
  label: string;
  question: string;
  description: string;
  action: string;
}>;
export type PracticeSectionCopy = Readonly<{
  eyebrow: string;
  title: string;
  intro: string;
  postLabel: string;
  fiction: string;
  post: string;
  pressure: string;
  sourceHint: string;
  sceneLabel: string;
  stepsLabel: string;
  actionLabel: string;
  steps: readonly [PracticeStep, PracticeStep, PracticeStep];
}>;

export const PRACTICE_SECTION_COPY: Record<Locale, PracticeSectionCopy> = {
  pl: {
    eyebrow: "02 / Praktyka",
    title: "Zatrzymaj się. Sprawdź. Podaj dalej świadomie.",
    intro: "Trzy proste kroki pomagają sprawdzić, co kryje się za mocnym twierdzeniem.",
    postLabel: "Wpis do sprawdzenia",
    fiction: "Fikcyjny przykład edukacyjny",
    post: "Po dzisiejszym głosowaniu rachunki wzrosną każdej rodzinie! Zobaczcie, co przegłosowano w Sejmie.",
    pressure: "Udostępnij, zanim usuną nagranie.",
    sourceHint: "Wpis nie podaje projektu, pełnego nagrania ani wyniku głosowania.",
    sceneLabel: "Od twierdzenia do źródła",
    stepsLabel: "Wybierz krok",
    actionLabel: "Co możesz zrobić",
    steps: [
      { label: "Wpis", question: "Co dokładnie jest twierdzeniem?", description: "Oddziel sprawdzalną tezę od emocji i presji na szybkie udostępnienie.", action: "Zapisz główną tezę jednym zdaniem. Zwróć uwagę na słowa, które wywołują pośpiech." },
      { label: "Kontekst", question: "Czego nie pokazuje sam wpis?", description: "Krótki fragment może pomijać wypowiedź lub szczegół zmieniający sens.", action: "Znajdź pełne nagranie debaty i sprawdź, co padło przed cytatem oraz po nim." },
      { label: "Źródło", question: "Czy dowody potwierdzają taki skutek?", description: "Samo głosowanie nie dowodzi, że zmieni ono wysokość rachunków.", action: "Porównaj projekt i oficjalny wykaz głosowań z rzetelnym omówieniem. Udostępnij dopiero po potwierdzeniu." },
    ],
  },
  en: {
    eyebrow: "02 / Practice",
    title: "Pause. Check. Share with care.",
    intro: "Three simple steps help reveal what sits behind a striking claim.",
    postLabel: "A post to check",
    fiction: "Fictional learning example",
    post: "After today’s vote, every family’s bills will go up! See what parliament passed.",
    pressure: "Share it before they delete the recording.",
    sourceHint: "The post links to no bill, full recording, or voting record.",
    sceneLabel: "From claim to source",
    stepsLabel: "Choose a step",
    actionLabel: "What you can do",
    steps: [
      { label: "Post", question: "What exactly is the claim?", description: "Separate a checkable claim from emotion and pressure to share quickly.", action: "Write the main claim in one sentence. Notice words that create urgency." },
      { label: "Context", question: "What does the post leave out?", description: "A short excerpt may omit a statement or detail that changes its meaning.", action: "Find the full debate recording. Check what was said before and after the quote." },
      { label: "Source", question: "Does the evidence support the outcome?", description: "A vote alone does not prove it will change household bills.", action: "Compare the bill and official voting record with reliable reporting. Share only when verified." },
    ],
  },
};
