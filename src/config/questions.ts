import type { ResultId } from "./results";

export interface Answer {
  id: string;
  label: string;
  scores: Partial<Record<ResultId, number>>;
}

export interface Question {
  id: string;
  title: string;
  description?: string;
  image?: string; // es. "images/questions/sabato.jpg" (dentro public/)
  answers: Answer[];
}

export const questions: Question[] = [
  {
    id: "sabato",
    title: "Il sabato sera preferisci?",
    answers: [
      { id: "polo", label: "Uscire con il Polo", scores: { anarchico: 1 } },
      { id: "piras", label: "Uscire con le Piras", scores: { comunista: 1 } },
      {
        id: "gang",
        label: "Uscire con la Gang",
        scores: { democristiano: 1 },
      },
      { id: "pier", label: "Uscire con Pier", scores: { fascista: 1 } },
    ],
  },
  {
    id: "andare",
    title: "Per un sabato devi decidere se andare a:",
    answers: [
      {
        id: "linkin",
        label: "Concerto dei Linkin Park",
        scores: { fascista: 3 },
      },
      {
        id: "pride",
        label: "Pride a Bologna",
        scores: { comunista: 3 },
      },
      {
        id: "cavalli",
        label: "Vedere due cavalli a Giola Stradone",
        scores: { democristiano: 3 },
      },
      {
        id: "cavalli",
        label: "Serata al PVB",
        scores: { anarchico: 3 },
      },
    ],
  },
  {
    id: "gatto",
    title: "Il tuo gatto preferito",
    answers: [
      { id: "grigione", label: "Grigione", scores: { democristiano: 1 } },
      { id: "tigrino", label: "Tigrino", scores: { fascista: 1 } },
      { id: "biscotto", label: "Biscotto", scores: { comunista: 1 } },
    ],
  },
  {
    id: "bombardare",
    title: "Devi decidere se bombardare",
    description: "Bersagli rigorosamente immaginari (forse).",
    answers: [
      {
        id: "palestina",
        label: "Palestina",
        scores: { fascista: 1, anarchico: 1, comunista: 1, democristiano: 1 },
      },
      {
        id: "israele",
        label: "Israele",
        scores: { fascista: 1, anarchico: 1, comunista: 1, democristiano: 1 },
      },
    ],
  },
];
