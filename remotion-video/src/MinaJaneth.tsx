import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  random,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Video animado del proyecto Mina Janeth (80 s).
 * Cuenta el problema, el método, la automatización, la aprobación y el
 * resultado publicado. Todas las cifras salen del caso Quebrada Norte.
 */

const VIOLETA = "#A855F7";
const VIOLETA_CLARO = "#D8B4FE";
const PLOMO = "#1E1C24";
const HUESO = "#EDE9F2";
const GRIS = "#A29BB0";
const VERDE = "#4ADE80";
const ROJO = "#FB7185";
const FUENTE = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';

const SUAVE = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const visible = (frame: number, desde: number, dur = 16) =>
  interpolate(frame, [desde, desde + dur], [0, 1], SUAVE);

const op = (frame: number, desde: number, dur = 16) =>
  visible(frame, desde, dur);

const useEntrada = (desde: number, dur = 18) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const avance = spring({
    frame: Math.max(0, frame - desde),
    fps,
    config: { damping: 200, mass: 0.7 },
  });
  return {
    opacidad: visible(frame, desde, dur),
    desplazamiento: interpolate(avance, [0, 1], [30, 0]),
    escala: interpolate(avance, [0, 1], [0.965, 1]),
  };
};

const Fondo: React.FC = () => {
  const frame = useCurrentFrame();
  const dx = interpolate(frame, [0, 300], [0, -55], SUAVE);
  return (
    <AbsoluteFill style={{ backgroundColor: PLOMO }}>
      <AbsoluteFill style={{ opacity: 0.22, translate: `${dx}px 0px` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M -80 ${80 + i * 120} C 260 ${-20 + i * 120}, 520 ${260 + i * 120}, 820 ${130 + i * 120} S 1320 ${-10 + i * 120}, 1580 ${180 + i * 120} S 1860 ${300 + i * 120}, 2040 ${120 + i * 120}`}
              stroke={i % 2 === 0 ? VIOLETA : VIOLETA_CLARO}
              strokeWidth={i % 3 === 0 ? 2 : 1}
              opacity={0.5 - i * 0.035}
            />
          ))}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 70% 24%, rgba(168,85,247,0.20), transparent 55%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 8% 92%, rgba(216,180,254,0.09), transparent 45%)",
        }}
      />
    </AbsoluteFill>
  );
};

const Escena: React.FC<{ frames: number; children: React.ReactNode }> = ({
  frames,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacidad = interpolate(
    frame,
    [0, 7, frames - 8, frames],
    [0, 1, 1, 0],
    SUAVE,
  );
  return <AbsoluteFill style={{ opacity: opacidad }}>{children}</AbsoluteFill>;
};

const Rotulo: React.FC<{
  children: React.ReactNode;
  desde?: number;
  estilo?: React.CSSProperties;
}> = ({ children, desde = 6, estilo }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        opacity: op(frame, desde, 18),
        color: VIOLETA_CLARO,
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: 7,
        textTransform: "uppercase",
        ...estilo,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------ 1. Intro ------------------------------ */

const Intro: React.FC = () => {
  const titulo = useEntrada(16, 24);
  const subtitulo = useEntrada(46, 24);
  const definicion = useEntrada(84, 24);
  const chips = useEntrada(110, 24);

  return (
    <Escena frames={210}>
      <Fondo />
      <AbsoluteFill
        style={{
          fontFamily: FUENTE,
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Rotulo estilo={{ marginBottom: 30 }}>Proyecto final · Agentes de IA</Rotulo>
        <div
          style={{
            fontSize: 154,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 1,
            color: HUESO,
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
            scale: titulo.escala,
          }}
        >
          Mina{" "}
          <span
            style={{
              background: `linear-gradient(100deg, ${VIOLETA_CLARO}, ${VIOLETA})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Janeth
          </span>
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 42,
            color: GRIS,
            opacity: subtitulo.opacidad,
            translate: `0px ${subtitulo.desplazamiento}px`,
          }}
        >
          Tutora de Monte Carlo para proyectos mineros
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 27,
            color: GRIS,
            letterSpacing: 0.4,
            opacity: definicion.opacidad,
            translate: `0px ${definicion.desplazamiento}px`,
          }}
        >
          Un agente no es un chat: decide, usa herramientas y pide permiso.
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 34,
            opacity: chips.opacidad,
            translate: `0px ${chips.desplazamiento}px`,
          }}
        >
          {["Modelo", "Herramientas", "Reglas", "Memoria"].map((texto) => (
            <div
              key={texto}
              style={{
                border: "1px solid rgba(216,180,254,0.32)",
                borderRadius: 999,
                padding: "13px 28px",
                color: VIOLETA_CLARO,
                fontSize: 22,
                letterSpacing: 1.5,
                background: "rgba(168,85,247,0.10)",
              }}
            >
              {texto}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* --------------------------- 2. Un solo número ------------------------ */

const Numero: React.FC = () => {
  const frame = useCurrentFrame();
  const tarjeta = useEntrada(12, 22);
  const aviso = useEntrada(130, 22);
  const latido = 1 + Math.sin(frame / 16) * 0.005;

  return (
    <Escena frames={240}>
      <Fondo />
      <AbsoluteFill style={{ fontFamily: FUENTE, alignItems: "center" }}>
        <Rotulo desde={8} estilo={{ marginTop: 140 }}>
          El pronóstico habitual
        </Rotulo>
        <div
          style={{
            marginTop: 34,
            width: 1000,
            borderRadius: 32,
            border: "1px solid rgba(216,180,254,0.28)",
            background:
              "linear-gradient(160deg, rgba(168,85,247,0.18), rgba(30,28,36,0.94))",
            padding: "58px 40px 52px",
            textAlign: "center",
            opacity: tarjeta.opacidad,
            translate: `0px ${tarjeta.desplazamiento}px`,
            scale: tarjeta.escala * latido,
            boxShadow: "0 40px 120px rgba(0,0,0,0.45)",
          }}
        >
          <div style={{ color: GRIS, fontSize: 26, letterSpacing: 4 }}>
            MARGEN DEL PROYECTO · P50
          </div>
          <div
            style={{
              color: HUESO,
              fontSize: 168,
              fontWeight: 800,
              letterSpacing: -6,
              lineHeight: 1.05,
              marginTop: 10,
            }}
          >
            US$ 121M
          </div>
          <div style={{ color: VIOLETA_CLARO, fontSize: 28, marginTop: 6 }}>
            el número que todos piden
          </div>
        </div>
        <div
          style={{
            marginTop: 56,
            maxWidth: 1040,
            textAlign: "center",
            color: GRIS,
            fontSize: 36,
            lineHeight: 1.4,
            opacity: aviso.opacidad,
            translate: `0px ${aviso.desplazamiento}px`,
          }}
        >
          Pero <span style={{ color: HUESO, fontWeight: 700 }}>P50</span>{" "}
          significa que la mitad de los futuros termina{" "}
          <span style={{ color: ROJO, fontWeight: 700 }}>peor</span> que este
          número.
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* ------------------------- 3. La distribución ------------------------- */

const Distribucion: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = useEntrada(6, 20);
  const pie = useEntrada(300, 22);

  const IZQ = 495;
  const PASO = 26;
  const BASE = 690;
  const barras = Array.from({ length: 36 }, (_, i) => ({
    i,
    altura:
      80 +
      Math.exp(-Math.pow((i - 18) / 8.5, 2)) * 290 +
      random(`dist-${i}`) * 22,
  }));

  const marcas = [
    { pos: 7, nombre: "P10", valor: "−US$ 48,9M", color: ROJO },
    { pos: 18, nombre: "P50", valor: "US$ 121M", color: HUESO },
    { pos: 29, nombre: "P90", valor: "US$ 307M", color: VIOLETA_CLARO },
  ];

  return (
    <Escena frames={420}>
      <Fondo />
      <AbsoluteFill style={{ fontFamily: FUENTE }}>
        <div
          style={{
            position: "absolute",
            top: 74,
            width: "100%",
            textAlign: "center",
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
          }}
        >
          <div
            style={{
              color: HUESO,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            Miles de futuros, no uno.
          </div>
          <div style={{ color: GRIS, fontSize: 28, marginTop: 14 }}>
            10.000 escenarios · misma semilla · mismos números
          </div>
        </div>

        {barras.map(({ i, altura }) => {
          const desde = 46 + i * 2;
          const h = interpolate(
            frame,
            [desde, desde + 22],
            [0, altura],
            { ...SUAVE, easing: Easing.out(Easing.cubic) },
          );
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: IZQ + i * PASO,
                top: BASE - h,
                width: 20,
                height: h,
                borderRadius: 3,
                background:
                  i < 7
                    ? "linear-gradient(to top, #7A4A9E, #B4546A)"
                    : "linear-gradient(to top, #7A4A9E, #A855F7)",
                opacity: 0.92,
              }}
            />
          );
        })}

        {marcas.map((m, idx) => {
          const aparece = op(frame, 208 + idx * 16, 20);
          return (
            <React.Fragment key={m.nombre}>
              <div
                style={{
                  position: "absolute",
                  left: IZQ + m.pos * PASO + 10,
                  top: 322,
                  height: BASE - 322,
                  borderLeft: "2px dashed rgba(237,233,242,0.28)",
                  opacity: aparece,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: IZQ + m.pos * PASO + 10 - 120,
                  top: 236,
                  width: 240,
                  textAlign: "center",
                  opacity: aparece,
                }}
              >
                <div
                  style={{
                    color: m.color,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 4,
                  }}
                >
                  {m.nombre}
                </div>
                <div
                  style={{
                    color: HUESO,
                    fontSize: 34,
                    fontWeight: 700,
                    marginTop: 4,
                  }}
                >
                  {m.valor}
                </div>
              </div>
            </React.Fragment>
          );
        })}

        <div
          style={{
            position: "absolute",
            top: 776,
            width: "100%",
            textAlign: "center",
            opacity: pie.opacidad,
            translate: `0px ${pie.desplazamiento}px`,
          }}
        >
          <div style={{ color: HUESO, fontSize: 36 }}>
            <span style={{ color: ROJO, fontWeight: 700 }}>18,29 %</span> de los
            escenarios termina con margen negativo.
          </div>
          <div style={{ color: GRIS, fontSize: 26, marginTop: 12 }}>
            En el 10 % peor, la pérdida supera US$ 48,9M.
          </div>
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* ----------------------------- 4. El flujo ---------------------------- */

const Paso: React.FC<{
  n: string;
  icono: string;
  titulo: string;
  etiqueta: string;
  texto: string;
  desde: number;
}> = ({ n, icono, titulo, etiqueta, texto, desde }) => {
  const e = useEntrada(desde, 18);
  return (
    <div
      style={{
        width: 390,
        height: 340,
        borderRadius: 26,
        border: "1px solid rgba(216,180,254,0.22)",
        background:
          "linear-gradient(170deg, rgba(168,85,247,0.13), rgba(38,35,46,0.94))",
        padding: "34px 32px",
        opacity: e.opacidad,
        translate: `0px ${e.desplazamiento}px`,
        scale: e.escala,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: VIOLETA_CLARO,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          {n}
        </div>
        <div
          style={{
            color: "rgba(216,180,254,0.4)",
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1,
          }}
        >
          {icono}
        </div>
      </div>
      <div
        style={{
          color: HUESO,
          fontSize: 36,
          fontWeight: 700,
          marginTop: 22,
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 10,
          padding: "6px 14px",
          borderRadius: 999,
          border: "1px solid rgba(216,180,254,0.28)",
          background: "rgba(168,85,247,0.12)",
          color: VIOLETA_CLARO,
          fontSize: 17,
          letterSpacing: 0.6,
        }}
      >
        {etiqueta}
      </div>
      <div style={{ color: GRIS, fontSize: 24, lineHeight: 1.42, marginTop: 12 }}>
        {texto}
      </div>
    </div>
  );
};

const Flujo: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = useEntrada(6, 20);
  const pie = useEntrada(330, 22);

  const pasos = [
    {
      n: "01",
      icono: "{ }",
      titulo: "Brief",
      etiqueta: "Entrada",
      texto: "Cinco números y una pregunta. Nada de prosa.",
    },
    {
      n: "02",
      icono: "∑",
      titulo: "Motor",
      etiqueta: "Herramienta · calcula",
      texto: "10.000 escenarios. Misma semilla, mismos números.",
    },
    {
      n: "03",
      icono: "¶",
      titulo: "Ficha",
      etiqueta: "Modelo + cerebro/ + skill",
      texto: "Tutor y consultor. Seis secciones con fuente.",
    },
    {
      n: "04",
      icono: "✓",
      titulo: "Revisor",
      etiqueta: "Control · 7/7",
      texto: "Siete verificaciones. Si falla, no se publica.",
    },
  ];

  return (
    <Escena frames={480}>
      <Fondo />
      <AbsoluteFill style={{ fontFamily: FUENTE }}>
        <div
          style={{
            position: "absolute",
            top: 88,
            width: "100%",
            textAlign: "center",
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
          }}
        >
          <div
            style={{
              color: HUESO,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            Cuatro pasos, ninguna cifra inventada.
          </div>
          <div style={{ color: GRIS, fontSize: 28, marginTop: 14 }}>
            El agente no calcula de memoria: ejecuta herramientas.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 276,
            left: 120,
            display: "flex",
            gap: 40,
          }}
        >
          {pasos.map((p, i) => (
            <Paso key={p.n} {...p} desde={44 + i * 70} />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            top: 690,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            opacity: pie.opacidad,
            translate: `0px ${pie.desplazamiento}px`,
          }}
        >
          <div
            style={{
              border: "1px solid rgba(216,180,254,0.3)",
              background: "rgba(168,85,247,0.12)",
              borderRadius: 999,
              padding: "20px 42px",
              color: HUESO,
              fontSize: 30,
              letterSpacing: 0.5,
            }}
          >
            El modelo decide · el motor calcula · el revisor controla · tú apruebas
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 790,
            width: "100%",
            textAlign: "center",
            color: GRIS,
            fontSize: 24,
            opacity: visible(frame, 380, 22),
          }}
        >
          Si la revisión está en rojo, la publicación no ocurre.
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* --------------------------- 5. La aprobación ------------------------- */

const Burbuja: React.FC<{
  lado: "izq" | "der";
  desde: number;
  tono?: "normal" | "violeta" | "verde";
  children: React.ReactNode;
}> = ({ lado, desde, tono = "normal", children }) => {
  const e = useEntrada(desde, 14);
  const fondo =
    tono === "violeta"
      ? "rgba(168,85,247,0.30)"
      : tono === "verde"
        ? "rgba(74,222,128,0.16)"
        : "rgba(255,255,255,0.07)";
  const borde =
    tono === "violeta"
      ? "rgba(168,85,247,0.45)"
      : tono === "verde"
        ? "rgba(74,222,128,0.4)"
        : "rgba(255,255,255,0.10)";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: lado === "der" ? "flex-end" : "flex-start",
        opacity: e.opacidad,
        translate: `0px ${e.desplazamiento}px`,
      }}
    >
      <div
        style={{
          maxWidth: 720,
          background: fondo,
          border: `1px solid ${borde}`,
          borderRadius: 18,
          padding: "16px 24px",
          color: HUESO,
          fontSize: 27,
          lineHeight: 1.35,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Aprobacion: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = useEntrada(6, 20);
  const panel = useEntrada(24, 20);
  const texto = "apruebo";
  const escritos = Math.max(
    0,
    Math.min(texto.length, Math.floor((frame - 188) / 5)),
  );
  const cursor = Math.floor(frame / 8) % 2 === 0;
  const enviado = frame >= 246;
  const sello = useEntrada(150, 18);

  return (
    <Escena frames={420}>
      <Fondo />
      <AbsoluteFill style={{ fontFamily: FUENTE }}>
        <div
          style={{
            position: "absolute",
            top: 78,
            width: "100%",
            textAlign: "center",
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
          }}
        >
          <div
            style={{
              color: HUESO,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            La acción delicada es publicar.
          </div>
          <div style={{ color: GRIS, fontSize: 28, marginTop: 14 }}>
            Por eso el agente se detiene y espera una palabra.
          </div>
        </div>

        {/* Ventana de chat */}
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 226,
            width: 1000,
            height: 640,
            borderRadius: 24,
            border: "1px solid rgba(216,180,254,0.2)",
            background: "rgba(32,29,39,0.94)",
            boxShadow: "0 40px 120px rgba(0,0,0,0.5)",
            opacity: panel.opacidad,
            translate: `0px ${panel.desplazamiento}px`,
            scale: panel.escala,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 62,
              background: "rgba(255,255,255,0.04)",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              padding: "0 24px",
              gap: 8,
            }}
          >
            {["#FB7185", "#FBBF24", "#4ADE80"].map((c) => (
              <div
                key={c}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 999,
                  background: c,
                  opacity: 0.55,
                }}
              />
            ))}
            <div
              style={{
                marginLeft: 16,
                color: GRIS,
                fontSize: 19,
                letterSpacing: 1,
              }}
            >
              OpenCode · mina-janeth
            </div>
          </div>

          <div
            style={{
              padding: "20px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <Burbuja lado="der" desde={34} tono="violeta">
              Publica la ficha de Quebrada Norte.
            </Burbuja>
            <Burbuja lado="izq" desde={92}>
              Revisión 7/7. Ruta:{" "}
              <span style={{ color: VIOLETA_CLARO }}>
                /informes/quebrada-norte.html
              </span>
              <br />
              ¿Publico?
            </Burbuja>
            <Burbuja lado="der" desde={250} tono="violeta">
              apruebo
            </Burbuja>
            <Burbuja lado="izq" desde={296} tono="verde">
              Publicado. La ficha está en la web{" "}
              <span style={{ color: VERDE }}>✓</span>
            </Burbuja>
          </div>

          <div
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              bottom: 22,
              height: 58,
              borderRadius: 14,
              border: "1px solid rgba(216,180,254,0.22)",
              background: "rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              color: enviado ? GRIS : HUESO,
              fontSize: 26,
            }}
          >
            {enviado ? "Enviado" : escritos > 0 || frame >= 188 ? texto.slice(0, escritos) : ""}
            {!enviado && (
              <span
                style={{
                  opacity: cursor ? 1 : 0,
                  color: VERDE,
                  marginLeft: 2,
                }}
              >
                ▍
              </span>
            )}
            <div
              style={{
                marginLeft: "auto",
                color: "rgba(237,233,242,0.35)",
                fontSize: 18,
              }}
            >
              Enter para enviar
            </div>
          </div>
        </div>

        {/* Panel de regla */}
        <div
          style={{
            position: "absolute",
            left: 1160,
            top: 300,
            width: 660,
            borderRadius: 26,
            border: "1px solid rgba(216,180,254,0.22)",
            background: "rgba(38,35,46,0.9)",
            padding: "40px 38px",
            opacity: sello.opacidad,
            translate: `0px ${sello.desplazamiento}px`,
          }}
        >
          <svg width="74" height="84" viewBox="0 0 24 28" fill="none">
            <path
              d="M12 1.4 21.6 5.2v7.6c0 6.8-5.4 11.6-9.6 13.6C7.8 24.4 2.4 19.6 2.4 12.8V5.2L12 1.4Z"
              fill="rgba(168,85,247,0.20)"
              stroke={VIOLETA_CLARO}
              strokeWidth="1.2"
            />
            <path
              d="m7.2 13.2 3.3 3.3 6.4-6.6"
              stroke={VERDE}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              color: HUESO,
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.15,
              marginTop: 24,
            }}
          >
            Sin «apruebo» no hay publicación.
          </div>
          <div
            style={{
              color: GRIS,
              fontSize: 24,
              lineHeight: 1.45,
              marginTop: 16,
            }}
          >
            La palabra vale para esta ficha y esta vez. Si cambia el caso, se
            vuelve a pedir.
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 26,
              border: "1px solid rgba(74,222,128,0.45)",
              background: "rgba(74,222,128,0.10)",
              borderRadius: 10,
              padding: "10px 18px",
              color: VERDE,
              fontSize: 24,
              fontFamily: "Consolas, monospace",
            }}
          >
            apruebo
          </div>
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* ---------------------------- 6. La web real -------------------------- */

const Web: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titulo = useEntrada(6, 20);
  const navegador = useEntrada(18, 24);
  const pie = useEntrada(220, 22);
  const pulso = interpolate(
    spring({ frame: Math.max(0, frame - 210), fps, config: { damping: 200 } }),
    [0, 1],
    [0.6, 1],
  );

  const datos = [
    { etiqueta: "P10", valor: "−US$ 48,9M", color: "#C23B5A" },
    { etiqueta: "P50", valor: "US$ 121M", color: "#23232B" },
    { etiqueta: "P90", valor: "US$ 307M", color: "#7C3AED" },
  ];

  return (
    <Escena frames={390}>
      <Fondo />
      <AbsoluteFill style={{ fontFamily: FUENTE }}>
        <div
          style={{
            position: "absolute",
            top: 74,
            width: "100%",
            textAlign: "center",
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
          }}
        >
          <div
            style={{
              color: HUESO,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            Y queda en la web real.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 210,
            top: 196,
            width: 1500,
            height: 736,
            borderRadius: 22,
            background: "#F6F3FA",
            overflow: "hidden",
            boxShadow: "0 50px 140px rgba(0,0,0,0.55)",
            opacity: navegador.opacidad,
            translate: `0px ${navegador.desplazamiento}px`,
            scale: navegador.escala,
          }}
        >
          <div
            style={{
              height: 58,
              background: "#26232E",
              display: "flex",
              alignItems: "center",
              padding: "0 22px",
              gap: 8,
            }}
          >
            {["#FB7185", "#FBBF24", "#4ADE80"].map((c) => (
              <div
                key={c}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 999,
                  background: c,
                  opacity: 0.5,
                }}
              />
            ))}
            <div
              style={{
                margin: "0 auto",
                width: 1040,
                height: 34,
                borderRadius: 8,
                background: "#1A181F",
                color: "#C9C3D6",
                fontSize: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                letterSpacing: 0.4,
              }}
            >
              monte-carlo-mineria.vercel.app/informes/quebrada-norte.html
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "#9BE7B4",
                fontSize: 16,
                fontFamily: "Consolas, monospace",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: VERDE,
                }}
              />
              200
            </div>
          </div>

          <div style={{ padding: "44px 48px" }}>
            <div
              style={{
                color: "#8A8398",
                fontSize: 17,
                letterSpacing: 3,
                fontWeight: 600,
              }}
            >
              MONTE-CARLO-MINERIA / INFORMES
            </div>
            <div
              style={{
                color: "#23232B",
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: -1.5,
                marginTop: 12,
              }}
            >
              Quebrada Norte
            </div>
            <div style={{ color: "#6B6577", fontSize: 22, marginTop: 8 }}>
              Ficha de aprendizaje y lectura de riesgo · 9 de diciembre de 2026
            </div>

            <div style={{ display: "flex", gap: 24, marginTop: 34 }}>
              {datos.map((d) => (
                <div
                  key={d.etiqueta}
                  style={{
                    width: 440,
                    borderRadius: 16,
                    border: "1px solid #E4DFEC",
                    background: "#FFFFFF",
                    padding: "22px 26px",
                  }}
                >
                  <div
                    style={{
                      color: "#8A8398",
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: 3,
                    }}
                  >
                    {d.etiqueta}
                  </div>
                  <div
                    style={{
                      color: d.color,
                      fontSize: 46,
                      fontWeight: 800,
                      letterSpacing: -1,
                      marginTop: 8,
                    }}
                  >
                    {d.valor}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 40 }}>
              <div
                style={{
                  width: 1320,
                  height: 13,
                  borderRadius: 99,
                  background: "#E4DFEC",
                }}
              />
              <div
                style={{
                  width: 1120,
                  height: 13,
                  borderRadius: 99,
                  background: "#EDE9F2",
                  marginTop: 14,
                }}
              />
              <div
                style={{
                  width: 1240,
                  height: 13,
                  borderRadius: 99,
                  background: "#EDE9F2",
                  marginTop: 14,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: 14,
                marginTop: 38,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  border: "1px solid #E4DFEC",
                  borderRadius: 999,
                  padding: "9px 18px",
                  color: "#6B6577",
                  fontSize: 18,
                }}
              >
                Datos inventados
              </div>
              <div
                style={{
                  border: "1px solid #B7E4C7",
                  background: "#EDFBF1",
                  borderRadius: 999,
                  padding: "9px 18px",
                  color: "#1F7A44",
                  fontSize: 18,
                  fontWeight: 600,
                  scale: pulso,
                }}
              >
                Publicado ✓
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 976,
            width: "100%",
            textAlign: "center",
            color: GRIS,
            fontSize: 30,
            opacity: pie.opacidad,
            translate: `0px ${pie.desplazamiento}px`,
          }}
        >
          Una URL real, generada por el agente. Sin copiar, sin pegar.
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* ----------------------------- 7. Cierre ------------------------------ */

const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = useEntrada(8, 22);
  const linea = interpolate(frame, [34, 62], [0, 360], {
    ...SUAVE,
    easing: Easing.out(Easing.cubic),
  });
  const datos = useEntrada(52, 22);
  const curso = useEntrada(72, 22);

  return (
    <Escena frames={240}>
      <Fondo />
      <AbsoluteFill
        style={{
          fontFamily: FUENTE,
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            color: HUESO,
            fontSize: 132,
            fontWeight: 800,
            letterSpacing: -5,
            lineHeight: 1,
            opacity: titulo.opacidad,
            translate: `0px ${titulo.desplazamiento}px`,
            scale: titulo.escala,
          }}
        >
          Mina <span style={{ color: VIOLETA_CLARO }}>Janeth</span>
        </div>
        <div style={{ color: GRIS, fontSize: 38, marginTop: 22 }}>
          Tutora de Monte Carlo
        </div>
        <div
          style={{
            height: 2,
            width: linea,
            marginTop: 44,
            background: `linear-gradient(90deg, transparent, ${VIOLETA}, transparent)`,
          }}
        />
        <div
          style={{
            marginTop: 40,
            color: HUESO,
            fontSize: 30,
            letterSpacing: 1,
            opacity: datos.opacidad,
            translate: `0px ${datos.desplazamiento}px`,
          }}
        >
          Datos inventados · cifras ilustrativas · sin claves
        </div>
        <div
          style={{
            marginTop: 74,
            color: VIOLETA_CLARO,
            fontSize: 25,
            letterSpacing: 2,
            opacity: curso.opacidad,
            translate: `0px ${curso.desplazamiento}px`,
          }}
        >
          Desarrollo y Automatización de Agentes de IA
        </div>
        <div
          style={{
            marginTop: 12,
            color: "rgba(162,155,176,0.85)",
            fontSize: 21,
            letterSpacing: 1,
            opacity: curso.opacidad,
          }}
        >
          OpenCode · motor determinista · Remotion
        </div>
      </AbsoluteFill>
    </Escena>
  );
};

/* ---------------------------- Composición ----------------------------- */

export const MinaJaneth: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PLOMO }}>
      <Audio
        src={staticFile("remotion/musica.m4a")}
        volume={(f) =>
          interpolate(
            f,
            [0, 50, durationInFrames - 110, durationInFrames],
            [0, 0.55, 0.55, 0],
            SUAVE,
          )
        }
      />

      <Sequence from={0} durationInFrames={210}>
        <Intro />
      </Sequence>
      <Sequence from={210} durationInFrames={240}>
        <Numero />
      </Sequence>
      <Sequence from={450} durationInFrames={420}>
        <Distribucion />
      </Sequence>
      <Sequence from={870} durationInFrames={480}>
        <Flujo />
      </Sequence>
      <Sequence from={1350} durationInFrames={420}>
        <Aprobacion />
      </Sequence>
      <Sequence from={1770} durationInFrames={390}>
        <Web />
      </Sequence>
      <Sequence from={2160} durationInFrames={240}>
        <Cierre />
      </Sequence>

      <div
        style={{
          position: "absolute",
          right: 42,
          bottom: 26,
          fontSize: 17,
          letterSpacing: 1.4,
          color: "rgba(237,233,242,0.28)",
          fontFamily: FUENTE,
        }}
      >
        Mina Janeth · datos inventados
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 2,
          width: `${(frame / durationInFrames) * 100}%`,
          background: `linear-gradient(90deg, ${VIOLETA}, ${VIOLETA_CLARO})`,
          opacity: 0.3,
        }}
      />
    </AbsoluteFill>
  );
};
