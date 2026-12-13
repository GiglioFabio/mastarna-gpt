import type { Question } from "../config/questions";
import ProgressBar from "./ProgressBar";

interface Props {
  question: Question;
  index: number;
  total: number;
  selected?: string;
  onAnswer: (answerId: string) => void;
  onBack?: () => void;
}

export default function QuestionCard({ question, index, total, selected, onAnswer, onBack }: Props) {
  return (
    <section className="panel">
      <p className="tag">
        CAMPIONE {index + 1} DI {total}
      </p>
      <ProgressBar value={(index / total) * 100} label="Avanzamento" />
      <h2>{question.title}</h2>
      {question.description && <p className="muted">{question.description}</p>}
      {question.image && (
        <img className="picture" src={import.meta.env.BASE_URL + question.image} alt="" />
      )}
      <div className="answers">
        {question.answers.map((answer) => (
          <button
            key={answer.id}
            className={answer.id === selected ? "selected" : ""}
            onClick={() => onAnswer(answer.id)}
          >
            {answer.label}
          </button>
        ))}
      </div>
      {onBack && (
        <button className="link" onClick={onBack}>
          ← Domanda precedente
        </button>
      )}
    </section>
  );
}
