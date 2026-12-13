# MASTARNA-GPT

Quiz scherzoso per il Secret Santa di Dario (React + TypeScript + Vite).

## Provarlo sul computer
Serve Node.js 22 o superiore.

    npm install
    npm run dev

## Pubblicarlo su GitHub Pages
1. Crea un repository vuoto su GitHub.
2. Da questa cartella:

        git init -b main
        git add .
        git commit -m "MASTARNA-GPT"
        git remote add origin https://github.com/TUO-UTENTE/NOME-REPO.git
        git push -u origin main

3. Nel repository: **Settings → Pages → Source → GitHub Actions**.
4. Nella scheda **Actions** avvia (o riavvia) "Deploy su GitHub Pages".

Il sito sarà su `https://TUO-UTENTE.github.io/NOME-REPO/`.
Controlla che la cartella nascosta `.github` sia stata caricata.

## Personalizzare
| Cosa | Dove |
| --- | --- |
| Domande e punteggi | `src/config/questions.ts` |
| Finali e spareggio | `src/config/results.ts` |
| Intro | `src/components/Intro.tsx` |
| Messaggi e durata analisi | `src/components/Analysis.tsx` |
| Tornare indietro sì/no | `ALLOW_BACK` in `src/App.tsx` |
| Immagini domande | `public/images/questions/` |
| Immagini finali | `public/results/` (quelle incluse sono segnaposto) |
