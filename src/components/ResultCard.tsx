import type { Result } from "../config/results";

export default function ResultCard({ result, onRestart }: { result: Result; onRestart: () => void }) {
  return (
    <section className="panel result">
      <p className="tag">PROFILO IDENTIFICATO</p>
      <h1>{result.title}</h1>
      <img className="picture" src={import.meta.env.BASE_URL + result.image} alt={result.title} />
      <h2>{result.subtitle}</h2>
      <p>{result.description}</p>
      <button className="primary" onClick={onRestart}>
        Riprova
      </button>
    </section>
  );
}
