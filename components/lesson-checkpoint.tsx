"use client";

import { useId, useState } from "react";
import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw } from "lucide-react";
import type { Checkpoint } from "@/lib/learning-content";
import MathFormula, { MathText } from "./math-formula";

export default function LessonCheckpoint({ exercise }: { exercise: Checkpoint }) {
  const id = useId();
  const [selected, setSelected] = useState("");
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const correct = selected === exercise.answer;
  return (
    <form className="lesson-checkpoint" onSubmit={(event) => { event.preventDefault(); if (selected) setChecked(true); }}>
      <div className="checkpoint-heading"><span className="lesson-tag">TU TURNO</span><h3>Ahora inténtalo tú</h3><p>No necesitas hacerlo perfecto. Prueba, comprueba y aprende.</p></div>
      <fieldset>
        <legend><MathText text={exercise.question} /></legend>
        {exercise.latex && <MathFormula latex={exercise.latex} display />}
        <div className="checkpoint-options">
          {exercise.options.map((option, index) => <label key={option} className={selected === option ? "is-selected" : ""}>
            <input type="radio" name={id} value={option} checked={selected === option} onChange={() => { setSelected(option); setChecked(false); }} />
            <span className="option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span><span><MathText text={option} /></span>
          </label>)}
        </div>
      </fieldset>
      <div className="checkpoint-actions">
        <button className="button primary" type="submit" disabled={!selected}>Comprobar respuesta <ArrowRight size={17} /></button>
        <button className="hint-button" type="button" onClick={() => setHint(!hint)} aria-expanded={hint} aria-controls={`${id}-hint`}><Lightbulb size={17} /> {hint ? "Ocultar pista" : "Dame una pista"}</button>
      </div>
      {hint && <p id={`${id}-hint`} className="checkpoint-hint"><MathText text={exercise.hint} /></p>}
      <div aria-live="polite" aria-atomic="true">
        {checked && <div className={`checkpoint-feedback ${correct ? "correct" : "try-again"}`}>
          <strong>{correct ? <CheckCircle2 size={19} /> : <RotateCcw size={19} />}{correct ? "¡Lo has entendido!" : "Vamos a revisarlo juntos"}</strong>
          <p><MathText text={exercise.explanation} /></p>
          {exercise.workedSteps && <details className="checkpoint-development"><summary>Ver el desarrollo paso a paso</summary><ol>{exercise.workedSteps.map((step,index) => <li key={index}><h4>{step.title}</h4><p>{step.explanation}</p>{step.latex && <MathFormula latex={step.latex} display />}</li>)}</ol></details>}
          {!correct && <button type="button" className="hint-button" onClick={() => { setSelected(""); setChecked(false); }}>Volver a intentarlo</button>}
        </div>}
      </div>
    </form>
  );
}
