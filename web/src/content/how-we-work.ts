import type { Locale } from "@/lib/LocaleProvider";

export type HowWeWorkGoal = Readonly<{
  number: string;
  title: string;
  detail: string;
  symbol: "school" | "community" | "world";
}>;

export type HowWeWorkCopy = Readonly<{
  eyebrow: string;
  title: string;
  intro: string;
  manifestoLabel: string;
  manifestoTitle: string;
  manifestoBody: string;
  direction: string;
  goalsLabel: string;
  mapCaption: string;
  desktopMapLabels: readonly [string, string, string];
  mobileMapLabels: readonly [string, string, string];
  goals: readonly [HowWeWorkGoal, HowWeWorkGoal, HowWeWorkGoal];
}>;

export const HOW_WE_WORK_COPY: Record<Locale, HowWeWorkCopy> = {
  pl: {
    eyebrow: "03 / Jak działamy",
    title: "Informacja może prowadzić do ciekawości, nie do odruchu.",
    intro: "Paradox tworzy młodzieżowy zespół w ramach Zwolnionych z Teorii. Chcemy, by sprawdzanie faktów i świadome reagowanie stały się codziennym nawykiem, niezależnie od miejsca i języka.",
    manifestoLabel: "Nasz kierunek",
    manifestoTitle: "Nie mówimy, co myśleć. Pomagamy pytać lepiej.",
    manifestoBody: "Kto stworzył tę treść? Na czym opiera swoje twierdzenia? Czego jeszcze nie wiemy? Tak zaczyna się samodzielne myślenie o wiadomościach, obrazach AI i publicznych opowieściach.",
    direction: "Zaczynamy lokalnie. Uczymy się od siebie nawzajem. Dzielimy się perspektywą szerzej.",
    goalsLabel: "Gdzie celujemy z naszym działaniem",
    mapCaption: "Trzy kierunki, które chcemy rozwijać od pierwszych spotkań.",
    desktopMapLabels: ["01 / UCZ SIĘ PYTAĆ", "02 / BUDUJ RAZEM", "03 / DZIEL SIĘ"],
    mobileMapLabels: ["01 / UCZ SIĘ", "02 / RAZEM", "03 / SZERZEJ"],
    goals: [
      { number: "01", title: "Szkoły i rozmowy z młodzieżą", detail: "Wchodzimy tam, gdzie codzienne nawyki dopiero się kształtują.", symbol: "school" },
      { number: "02", title: "Lokalne społeczności", detail: "Budujemy pierwsze spotkania i otwartą wymianę doświadczeń blisko ludzi.", symbol: "community" },
      { number: "03", title: "Rozmowa międzynarodowa", detail: "Rozwijamy projekt z myślą o wspólnym standardzie ponad granicami.", symbol: "world" },
    ],
  },
  en: {
    eyebrow: "03 / How we work",
    title: "Information can lead to curiosity, not reflex.",
    intro: "Paradox is a youth led team within Zwolnieni z Teorii. We want checking facts and responding thoughtfully to become everyday habits, wherever you are and whatever language you speak.",
    manifestoLabel: "Our direction",
    manifestoTitle: "We do not tell you what to think. We help you ask better questions.",
    manifestoBody: "Who made this? What supports its claims? What do we still not know? That is where independent thinking about messages, AI images, and public stories begins.",
    direction: "We begin locally. We learn from one another. We share perspectives further.",
    goalsLabel: "Where we are taking the project",
    mapCaption: "Three directions we want to grow from our first gatherings.",
    desktopMapLabels: ["01 / LEARN TO ASK", "02 / BUILD TOGETHER", "03 / SHARE THE VIEW"],
    mobileMapLabels: ["01 / LEARN", "02 / TOGETHER", "03 / BEYOND"],
    goals: [
      { number: "01", title: "Schools and conversations with young people", detail: "We start where everyday habits are still taking shape.", symbol: "school" },
      { number: "02", title: "Local communities", detail: "We are building our first gatherings and open exchanges close to people.", symbol: "community" },
      { number: "03", title: "International dialogue", detail: "We are growing the project around a shared standard across borders.", symbol: "world" },
    ],
  },
};
