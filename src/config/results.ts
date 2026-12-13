export interface Result {
  title: string;
  subtitle: string;
  description: string;
  image: string; // percorso dentro public/
}

// Per aggiungere un finale basta aggiungere una voce qui:
// il tipo ResultId si aggiorna da solo.
export const results = {
  comunista: {
    title: "COMUNISTA",
    subtitle: "Il proletariato ti accoglie.",
    description:
      "La proprietà privata è un furto. Tranne la mia Switch. <<Dario>>",
    image: "results/comunista.png",
  },
  fascista: {
    title: "FASCISTA",
    subtitle: "Prossimo vice di Vannacci.",
    description: "Meglio un giorno da leone che cento da Milo. <<Dario>>",
    image: "results/fascista.png",
  },
  anarchico: {
    title: "ANARCHICO",
    subtitle: "ACAB.",
    description:
      "Siate realistici, chiedete l'impossibile. Ma non chiedete a Pier di lavorare. <<Dario>>",
    image: "results/anarchico.png",
  },
  democristiano: {
    title: "DEMOCRISTIANO",
    subtitle: "Il compromesso è il tuo unico credo.",
    description:
      "Date a Cesare quel che è di Cesare e a Mastarna un lavoro in biblioteca. <<Dario>>",
    image: "results/democristiano.png",
  },
} satisfies Record<string, Result>;

export type ResultId = keyof typeof results;

// Spareggio deterministico: a parità di punti vince chi compare prima.
export const tieBreakOrder: ResultId[] = [
  "fascista",
  "democristiano",
  "anarchico",
  "comunista",
];
