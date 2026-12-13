import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";

const messages = [
  "Acquisizione delle risposte completata",
  "Elaborazione da parte di MASTARNA GPT",
  "FAILING",
  "Richiesta FERIE per giocare a GTA VI",
  "Preparazione del caffè",
  "Verifica se libera casa in SARDEGNA",
  "ANALISI FINALE",
  "Invio a MAGGIOLI dei dati finali",
];

const STEP_MS = 2000; // durata di ogni messaggio

export default function Analysis({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timer = setTimeout(
      () => (step < messages.length ? setStep(step + 1) : onDone()),
      step < messages.length ? STEP_MS : STEP_MS * 2,
    );
    return () => clearTimeout(timer);
  }, [step, onDone]);

  return (
    <section className="panel">
      <p className="tag">ELABORAZIONE IN CORSO</p>
      <ProgressBar value={(step / messages.length) * 100} label="Analisi" />
      <ul className="terminal" aria-live="polite">
        {messages.slice(0, step).map((message) => (
          <li key={message}>&gt; {message}</li>
        ))}
      </ul>
    </section>
  );
}
