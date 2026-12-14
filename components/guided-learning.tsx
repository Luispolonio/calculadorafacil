import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Lightbulb } from "lucide-react";
import type { Tool } from "@/lib/catalog";
import { learningContent } from "@/lib/learning-content";
import { solve } from "@/lib/math-engine";
import { generateExercise } from "@/lib/practice";
import MathFormula, { MathText } from "./math-formula";
import LessonCheckpoint from "./lesson-checkpoint";

export default function GuidedLearning({ tool }: { tool: Tool }) {
  const lesson = learningContent[tool.slug];
  const values = Object.fromEntries(tool.fields.map(field => [field.key, field.value]));
  const example = solve(tool.slug, values);
  // Generated during static export, then passed unchanged to the client.
  const practice = generateExercise(tool.slug, "Inicial");
  return <article className="learning-path" id="aprende">
    <header className="learning-heading"><span className="lesson-tag"><BookOpen size={15} /> APRENDE A TU RITMO</span><h2>Entenderlo cambia todo.</h2><p>Una idea clara, un ejemplo guiado y una oportunidad para probarlo.</p></header>
    <section className="learning-chapter">
      <div className="chapter-number">01</div><div className="chapter-body"><span className="lesson-tag">LA IDEA</span><h2>¿Qué estamos resolviendo?</h2>
        <p>{lesson.purpose}</p><h3>Cómo razonar el problema</h3><p>{lesson.reasoning}</p>
        <div className="concept-formula"><MathText text={tool.theory} /></div>
        <aside className="learning-tip"><Lightbulb size={23} /><div><strong>Un error que puedes evitar</strong><p>{lesson.pitfall}</p></div></aside>
        <LessonCheckpoint exercise={lesson.checkpoint} />
      </div>
    </section>
    <section className="learning-chapter" id="ejemplo">
      <div className="chapter-number">02</div><div className="chapter-body"><span className="lesson-tag">DEL PAPEL AL RESULTADO</span><h2>Hagamos un ejemplo juntos.</h2>
        <p>Estos son los datos del ejemplo inicial de la calculadora. Sigue las operaciones y comprueba qué aporta cada paso.</p>
        <dl className="example-inputs">{tool.fields.map(field => <div key={field.key}><dt>{field.label}</dt><dd><code>{field.value}</code></dd></div>)}</dl>
        <ol className="guided-steps">{example.workedSteps?.map((step,index) => <li key={`${index}-${step.title}`}><span aria-hidden="true">{index+1}</span><div><h3>{step.title}</h3><p><MathText text={step.explanation} /></p>{step.latex && <MathFormula latex={step.latex} display />}{step.check && <p className="step-check"><MathText text={step.check} /></p>}</div></li>)}</ol>
        <aside className="learning-tip"><Compass size={23} /><div><strong>Antes de darlo por terminado</strong><p><MathText text={tool.caution} /></p></div></aside>
        <LessonCheckpoint exercise={{question:practice.question,latex:practice.latex,workedSteps:practice.workedSteps,options:practice.options,answer:practice.correct,hint:"Vuelve a la regla del tema y escribe los datos antes de operar. Puedes usar la calculadora para contrastar tu razonamiento.",explanation:practice.explanation}} />
      </div>
    </section>
    <footer className="learning-finish"><div><span className="lesson-tag">SIGUIENTE PASO</span><h2>Una idea se aprende practicándola.</h2><p>Prueba más ejercicios de este tema y elige tu dificultad.</p></div><Link className="button primary" href={`/practica?tema=${tool.slug}`}>Seguir practicando <ArrowUpRight size={18} /></Link></footer>
    <p className="learning-source">Para ampliar: <a href={tool.category === "Cálculo" ? "https://openstax.org/details/books/calculus-volume-1" : tool.category === "Estadística" ? "https://openstax.org/details/books/introductory-statistics-2e" : "https://openstax.org/details/books/precalculus-2e"} target="_blank" rel="noopener noreferrer">{tool.category === "Cálculo" ? "Calculus, volumen 1" : tool.category === "Estadística" ? "Introductory Statistics 2e" : "Precalculus 2e"} · OpenStax</a>. Lección y ejercicios elaborados para CalculadoraFácil. ¿Algo no encaja? <Link href="/legal/contacto">Cuéntanos el problema</Link>.</p>
  </article>;
}
