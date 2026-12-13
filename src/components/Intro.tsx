export default function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="panel">
      <p className="tag">PROTOCOLLO FAIL // SECRET SANTA</p>
      <h1>MASTARNA-GPT</h1>
      <p>
        Benvenuto. Sei stato selezionato per addestrare la migliore intelligenza
        artificiale.
      </p>
      <p>Rispondi con sincerità. MASTARNA-GPT se ne accorge.</p>
      <button className="primary" onClick={onStart}>
        Avvia addestramento
      </button>
    </section>
  );
}
