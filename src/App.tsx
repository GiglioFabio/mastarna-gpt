import { useCallback, useState } from "react";
import Analysis from "./components/Analysis";
import Intro from "./components/Intro";
import QuestionCard from "./components/QuestionCard";
import ResultCard from "./components/ResultCard";
import { questions } from "./config/questions";
import { results } from "./config/results";
import { computeResult } from "./logic/scoring";

const ALLOW_BACK = true; // false per impedire di cambiare risposta

type Phase = "intro" | "quiz" | "analysis" | "result";

export default function App() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const showResult = useCallback(() => setPhase("result"), []);

  function toIntro() {
    setPhase("intro");
  }

  function start() {
    setSelected({});
    setIndex(0);
    setPhase("quiz");
  }

  function answer(answerId: string) {
    setSelected({ ...selected, [questions[index].id]: answerId });
    if (index + 1 < questions.length) setIndex(index + 1);
    else setPhase("analysis");
  }

  return (
    <main>
      {phase === "intro" && <Intro onStart={start} />}
      {phase === "quiz" && (
        <QuestionCard
          key={questions[index].id}
          question={questions[index]}
          index={index}
          total={questions.length}
          selected={selected[questions[index].id]}
          onAnswer={answer}
          onBack={
            ALLOW_BACK && index > 0 ? () => setIndex(index - 1) : undefined
          }
        />
      )}
      {phase === "analysis" && <Analysis onDone={showResult} />}
      {phase === "result" && (
        <ResultCard
          result={results[computeResult(questions, selected)]}
          onRestart={toIntro}
        />
      )}
    </main>
  );
}
