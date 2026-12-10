"use client";

import { useEffect, useState } from "react";

const FORMA_BASE = [
  0.18, 0.24, 0.31, 0.4, 0.5, 0.62, 0.73, 0.85, 0.95, 1, 0.98, 0.9, 0.8, 0.68, 0.56, 0.45, 0.36, 0.28, 0.21, 0.15, 0.1, 0.07,
];

const formatear = (v: number) =>
  v.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function PanelVivo() {
  const [barras, setBarras] = useState(FORMA_BASE);
  const [p50, setP50] = useState(81.8);
  const [iter, setIter] = useState(10000);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setBarras((prev) => prev.map((v) => Math.min(1, Math.max(0.05, v + (Math.random() - 0.5) * 0.16))));
      setP50((v) => Math.min(128, Math.max(35, v + (Math.random() - 0.5) * 7)));
      setIter((v) => v + 250);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="panel-vivo" data-reveal>
      <div className="panel-vivo-brillo" aria-hidden="true" />
      <div className="panel-vivo-cabecera">
        <span className="panel-vivo-estado"><i /> Motor de simulación</span>
        <span className="panel-vivo-latido">EN VIVO</span>
      </div>

      <p className="panel-vivo-etiqueta">Margen operativo · P50</p>
      <p className="panel-vivo-cifra">
        <span className="panel-vivo-moneda">US$</span>
        <strong>{formatear(p50)}</strong>
        <span className="panel-vivo-unidad">M</span>
      </p>

      <div className="panel-vivo-grafico" aria-hidden="true">
        {barras.map((v, i) => (
          <i
            key={i}
            style={{
              height: `${Math.round(v * 100)}%`,
              opacity: 0.3 + (i / barras.length) * 0.7,
              transitionDelay: `${i * 12}ms`,
            }}
          />
        ))}
      </div>

      <div className="panel-vivo-percentiles">
        <span><small>P10</small> 42,6 M</span>
        <span><small>P50</small> {formatear(p50)} M</span>
        <span><small>P90</small> 121,4 M</span>
      </div>

      <div className="panel-vivo-pie">
        <span><strong>{iter.toLocaleString("es-ES")}</strong> escenarios</span>
        <span className="panel-vivo-tiempo">0,42 s</span>
      </div>
      <p className="panel-vivo-nota">Datos ilustrativos, no técnicos.</p>
    </div>
  );
}
