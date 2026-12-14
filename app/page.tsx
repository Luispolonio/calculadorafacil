import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Check, Code2, Compass, Lightbulb, PencilLine } from "lucide-react";
import { Header, Footer } from "@/components/site-chrome";
import ToolCatalog from "@/components/tool-catalog";
import LearningIllustration from "@/components/learning-illustration";
import { AdHorizontal } from "@/components/ads";

const paths = [
  { title: "Empieza con una incógnita", topic: "ÁLGEBRA", description: "De una balanza en equilibrio a tu primera ecuación. Aprende a despejar y comprueba cada paso.", href: "/ecuaciones-lineales", icon: PencilLine, tone: "peach" },
  { title: "Descubre cómo cambia todo", topic: "CÁLCULO", description: "Pendientes, movimiento y acumulación. Conecta las fórmulas con lo que representan.", href: "/derivadas", icon: Compass, tone: "lavender" },
  { title: "Dale sentido a los datos", topic: "ESTADÍSTICA", description: "Compara la media y la mediana. Entiende qué cuentan los números y qué dejan fuera.", href: "/estadistica", icon: Lightbulb, tone: "green" },
];
export default function Home() {
  return <><Header /><main id="contenido">
    <section className="welcome-hero section-container">
      <div className="welcome-copy"><span className="welcome-eyebrow"><span /> UN PEQUEÑO PASO. UNA GRAN IDEA.</span>
        <h1>Las mates también<br />pueden ser <em>tu lugar.</em></h1>
        <p>Ese «no lo entiendo» tiene solución. Explora una idea, descubre el porqué y atrévete a resolver tu próximo reto.</p>
        <div className="welcome-actions"><Link className="button primary" href="#rutas">Vamos a aprender <ArrowRight size={18} /></Link><Link className="text-action" href="#herramientas">Busco una calculadora <ArrowUpRight size={18} /></Link></div>
        <div className="welcome-promises"><span><Check size={16} /> Gratis y sin registro</span><span><Check size={16} /> A tu ritmo</span><span><Check size={16} /> Con ejercicios</span></div>
      </div><div className="welcome-art"><LearningIllustration /><p>Menos memorizar. Más momentos de «¡ah, claro!».</p></div>
    </section>
    <section className="learning-strip" aria-label="Nuestra forma de aprender"><div className="section-container"><span><BookOpen size={21} /><strong>Comprende</strong> la idea</span><ArrowRight size={18} /><span><Lightbulb size={21} /><strong>Descubre</strong> cada paso</span><ArrowRight size={18} /><span><PencilLine size={21} /><strong>Inténtalo</strong> tú</span></div></section>
    <section className="start-paths section-container" id="rutas"><div className="friendly-section-heading"><div><span className="lesson-tag">NO HACE FALTA SABERLO TODO</span><h2>Elige tu punto de partida.</h2></div><p>Tres formas de empezar.<br />El siguiente paso lo marcas tú.</p></div>
      <div className="start-path-grid">{paths.map(({title,topic,description,href,icon:Icon,tone}) => <Link href={href} key={href} className={`start-path ${tone}`}><span className="path-icon"><Icon size={28} /></span><span className="lesson-tag">{topic}</span><h3>{title}</h3><p>{description}</p><span className="path-link">Explorar la lección <ArrowUpRight size={20} /></span></Link>)}</div>
    </section>
    <ToolCatalog />
    <section className="friendly-method section-container" id="metodo"><div className="method-intro"><span className="lesson-tag">EL RESULTADO ES SOLO EL PRINCIPIO</span><h2>No solo cuánto.<br /><em>También por qué.</em></h2><p>Una fórmula deja de ser un misterio cuando puedes explicar qué hace. Por eso acompañamos las herramientas con ejemplos, límites y preguntas para pensar.</p><Link className="text-action" href="/ecuaciones-cuadraticas#aprende">Ver una lección por dentro <ArrowRight size={18} /></Link></div><ol className="method-list"><li><span>01</span><div><h3>Empieza por algo que tenga sentido</h3><p>Descubre para qué sirve la idea y qué necesitas saber antes de calcular.</p></div></li><li><span>02</span><div><h3>Sigue el camino, no solo la respuesta</h3><p>Un ejemplo resuelto explica las operaciones y los errores que conviene evitar.</p></div></li><li><span>03</span><div><h3>Ahora inténtalo tú</h3><p>Responde, pide una pista y recibe una explicación. Equivocarte también te ayuda a avanzar.</p></div></li></ol></section>
    <section className="coding-invite section-container"><div><span className="lesson-tag"><Code2 size={17} /> TAMBIÉN HAY ESPACIO PARA PROGRAMAR</span><h2>De «¿y si…?» a tu primer programa.</h2><p>28 lecciones de Python con conceptos, ejemplos y retos que puedes ejecutar en tu navegador.</p><Link className="button primary" href="/programacion">Explorar programación <ArrowUpRight size={18} /></Link></div><div className="coding-sample"><span>un_pequeño_comienzo.py</span><pre><code>{'def aprender(intentos):\n    for paso in range(intentos):\n        print("Un poco más cerca")\n\naprender(3)'}</code></pre><p>Un poco más cerca<br />Un poco más cerca<br />Un poco más cerca</p></div></section>
    <div className="section-container"><AdHorizontal /></div>
  </main><Footer /></>;
}
