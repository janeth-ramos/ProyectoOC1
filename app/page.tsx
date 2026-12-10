import { CampoVivo } from "./components/CampoVivo";
import { ChatIA } from "./components/ChatIA";
import { Glyph } from "./components/Glyph";
import { PanelVivo } from "./components/PanelVivo";
import { ProgresoLectura, Revelar } from "./components/Revelar";
import { RutaEducativa } from "./components/RutaEducativa";
import { BIBLIOGRAFIA } from "./lib/contenido";

const MARQUESINA = [
  "Historia",
  "Probabilidad",
  "Distribuciones",
  "Método",
  "Fórmulas",
  "Minería",
  "Riesgo",
  "Decisión",
];

const CASOS = [
  {
    glyph: "balanza" as const,
    titulo: "Valoración de proyectos",
    texto: "Pasar de un único VPN a un rango de valores probables y justificar decisiones con una curva de confianza.",
    tag: "FLUJO DE CAJA",
    destacado: true,
  },
  {
    glyph: "montana" as const,
    titulo: "Planeación de mina",
    texto: "Evaluar secuencias de extracción frente a precios y leyes inciertos.",
    tag: "PLANIFICACIÓN",
    destacado: false,
  },
  {
    glyph: "escudo" as const,
    titulo: "Cobertura de precios",
    texto: "Cuantificar la exposición al precio antes de cubrirse.",
    tag: "RIESGO COMERCIAL",
    destacado: false,
  },
  {
    glyph: "brujula" as const,
    titulo: "Reservas y ley",
    texto: "Medir el efecto de la incertidumbre geológica en el recurso.",
    tag: "GEOLOGÍA",
    destacado: false,
  },
  {
    glyph: "reloj" as const,
    titulo: "Cierre de mina",
    texto: "Estimar pasivos ambientales y su variación en el tiempo.",
    tag: "CICLO DE VIDA",
    destacado: false,
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="contenedor header-inner">
          <a className="marca" href="#inicio" aria-label="Monte Carlo en minería, inicio">
            <span className="marca-simbolo">MC</span>
            <span className="marca-texto">
              <strong>MONTE CARLO</strong>
              <span>una experiencia de Janeth Ramos</span>
            </span>
          </a>
          <nav className="nav" aria-label="Navegación principal">
            <a href="#ruta">Ruta interactiva</a>
            <a href="#casos">Aplicaciones</a>
            <a href="#chat-ia">Asistente</a>
            <a href="#bibliografia">Bibliografía</a>
          </nav>
          <a className="header-cta" href="#paso-1">
            <Glyph name="flecha" size={15} />
            <span>Empezar ruta</span>
          </a>
        </div>
      </header>
      <ProgresoLectura />
      <Revelar />

      <main id="inicio">
        <section className="hero">
          <CampoVivo />
          <div className="hero-aurora" aria-hidden="true"><i /><i /><i /></div>
          <div className="contenedor hero-grid">
            <div className="hero-inner">
              <p className="eyebrow"><span className="eyebrow-pulso" aria-hidden="true" /> Plataforma educativa interactiva</p>
              <h1>
                <span className="linea">Aprende a decidir</span>
                <span className="linea">cuando <em>el futuro</em></span>
                <span className="linea"><em>es incierto.</em></span>
              </h1>
              <p className="lede">
                Una ruta guiada de siete pasos: desde el solitario de Ulam en 1946 hasta una mina real bajo incertidumbre. Con animaciones, experimentos, fórmulas y un asistente que responde tus preguntas.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#paso-1">
                  Comenzar la ruta
                  <Glyph name="flecha" size={17} />
                </a>
                <a className="btn btn-ghost" href="#paso-6">Ir al simulador</a>
              </div>
              <dl className="hero-datos">
                <div><dt>07</dt><dd>pasos guiados</dd></div>
                <div><dt>10k</dt><dd>escenarios por corrida</dd></div>
                <div><dt>P10·P50·P90</dt><dd>decidir con el rango completo</dd></div>
              </dl>
              <p className="hero-firma">Diseñado y construido por <strong>Janeth Ramos</strong></p>
            </div>
            <PanelVivo />
          </div>

          <div className="marquesina" aria-hidden="true">
            <div className="marquesina-pista">
              {[...MARQUESINA, ...MARQUESINA].map((t, i) => (
                <span key={`${t}-${i}`}>{t}<i>✦</i></span>
              ))}
            </div>
          </div>
        </section>

        <RutaEducativa />

        <section className="seccion" id="casos" data-num="01">
          <div className="contenedor">
            <div className="seccion-cabecera" data-reveal>
              <p className="eyebrow">Después de los conceptos</p>
              <h2>Donde la minería usa Monte Carlo</h2>
              <p>La incertidumbre está en cada etapa del proyecto. Estas son cinco aplicaciones donde la simulación aporta información que un promedio no puede dar.</p>
            </div>
            <div className="casos-grid">
              {CASOS.map((caso, i) => (
                <article
                  className={caso.destacado ? "caso destacado" : "caso"}
                  key={caso.titulo}
                  data-reveal
                  data-spot
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="caso-glyph"><Glyph name={caso.glyph} size={caso.destacado ? 34 : 26} /></div>
                  <div>
                    <h3>{caso.titulo}</h3>
                    <p>{caso.texto}</p>
                  </div>
                  {caso.destacado && (
                    <div className="caso-rango" aria-hidden="true">
                      <div><small>P10</small><i style={{ height: "34%" }} /><b>−12,3</b></div>
                      <div><small>P50</small><i style={{ height: "64%" }} /><b>81,8</b></div>
                      <div><small>P90</small><i style={{ height: "94%" }} /><b>121,4</b></div>
                    </div>
                  )}
                  <span className="caso-tag">{caso.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="seccion chat-seccion" id="chat-ia" data-num="02">
          <div className="contenedor chat-layout">
            <div className="chat-lado" data-reveal>
              <p className="eyebrow">Asistente de IA</p>
              <h2>Sigue explorando con preguntas</h2>
              <p>¿Qué significa realmente P10? ¿Cuántas iteraciones bastan? ¿Cómo se modela la incertidumbre geológica? Escríbelo y el asistente te responde en español.</p>
              <ul>
                <li><span>01</span> Conceptos del método con ejemplos mineros.</li>
                <li><span>02</span> Interpretación de percentiles y curvas de riesgo.</li>
                <li><span>03</span> Buenas prácticas y errores frecuentes al modelar.</li>
              </ul>
            </div>
            <div data-reveal data-spot className="chat-reveal">
              <ChatIA />
            </div>
          </div>
        </section>

        <section className="seccion bibliografia" id="bibliografia" data-num="03">
          <div className="contenedor">
            <div className="seccion-cabecera" data-reveal>
              <p className="eyebrow">Para profundizar</p>
              <h2>Bibliografía y fuentes</h2>
              <p>Referencias verificadas que sostienen el contenido histórico, metodológico y minero de esta ruta. Los enlaces proceden de repositorios institucionales, editoriales y publicaciones técnicas.</p>
            </div>
            <ol className="refs">
              {BIBLIOGRAFIA.map((ref, i) => (
                <li key={ref.url} data-reveal style={{ transitionDelay: `${Math.min(i, 6) * 45}ms` }}>
                  <span>{ref.autores} ({ref.ano}).</span>
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.titulo}</a>
                  <small>{ref.tipo}</small>
                  <p>{ref.nota}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="contenedor footer-inner">
          <div>
            <div className="footer-marca">Monte Carlo en la minería</div>
            <p>
              Proyecto educativo de <strong>Janeth Ramos</strong>. Todos los valores del simulador son ilustrativos y no representan yacimientos, estudios de factibilidad ni recomendaciones de inversión.
            </p>
          </div>
          <div className="footer-enlaces">
            <a href="#ruta">Ruta</a>
            <a href="#casos">Aplicaciones</a>
            <a href="#bibliografia">Fuentes</a>
            <a href="/informes/">Informes</a>
          </div>
        </div>
      </footer>
    </>
  );
}
