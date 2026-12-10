"use client";

import { useEffect, useRef } from "react";

/**
 * Campo de probabilidad: curvas de nivel y partículas que responden al puntero.
 * Canvas 2D para mantenerlo ligero, sin dependencias 3D.
 */
export function CampoVivo() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let ancho = 0;
    let alto = 0;
    let raf = 0;
    let t = 0;
    let visible = true;

    const puntero = { x: 0.5, y: 0.4, activo: false };

    type Particula = { x: number; y: number; v: number; r: number; a: number; fase: number };
    let particulas: Particula[] = [];

    const medir = () => {
      const caja = canvas.getBoundingClientRect();
      ancho = caja.width;
      alto = caja.height;
      canvas.width = Math.max(1, Math.floor(ancho * dpr));
      canvas.height = Math.max(1, Math.floor(alto * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particulas = Array.from({ length: Math.min(90, Math.round(ancho / 16)) }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        v: 0.08 + Math.random() * 0.22,
        r: 0.7 + Math.random() * 1.7,
        a: 0.12 + Math.random() * 0.5,
        fase: Math.random() * Math.PI * 2,
      }));
      if (reducir) dibujar(0);
    };

    const dibujar = (tiempo: number) => {
      ctx.clearRect(0, 0, ancho, alto);

      // Atmósfera: dos focos de luz que respiran.
      const focoX = ancho * (0.72 + Math.sin(tiempo * 0.00012) * 0.05);
      const focoY = alto * (0.28 + Math.cos(tiempo * 0.00016) * 0.08);
      const radio = Math.max(ancho, alto) * 0.55;
      const halo = ctx.createRadialGradient(focoX, focoY, 0, focoX, focoY, radio);
      halo.addColorStop(0, "rgba(139, 61, 255, 0.16)");
      halo.addColorStop(0.45, "rgba(88, 28, 145, 0.06)");
      halo.addColorStop(1, "rgba(21, 18, 28, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, ancho, alto);

      // Curvas de nivel que ondulan y se inclinan hacia el puntero.
      const filas = 22;
      const paso = alto * 1.5 / filas;
      for (let i = 0; i < filas; i += 1) {
        const base = -alto * 0.25 + i * paso;
        const desfase = i * 0.55;
        ctx.beginPath();
        for (let x = -40; x <= ancho + 40; x += 22) {
          const u = x / ancho;
          const influencia = puntero.activo
            ? Math.max(0, 1 - Math.hypot(u - puntero.x, base / alto - puntero.y) * 1.6)
            : 0;
          const y =
            base +
            Math.sin(u * 5.2 + tiempo * 0.00042 + desfase) * (16 + i * 0.7) +
            Math.sin(u * 11 - tiempo * 0.0007 + desfase * 1.7) * 7 +
            Math.sin(u * 2.1 + tiempo * 0.00024) * 28 -
            influencia * 46;
          if (x === -40) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alfa = 0.045 + (i % 5 === 0 ? 0.09 : 0) + (i / filas) * 0.05;
        const trazo = ctx.createLinearGradient(0, 0, ancho, 0);
        trazo.addColorStop(0, `rgba(168, 85, 247, ${alfa * 0.15})`);
        trazo.addColorStop(0.5, `rgba(196, 132, 252, ${alfa})`);
        trazo.addColorStop(1, `rgba(109, 40, 217, ${alfa * 0.25})`);
        ctx.strokeStyle = trazo;
        ctx.lineWidth = i % 5 === 0 ? 1.1 : 0.6;
        ctx.stroke();
      }

      // Partículas a la deriva.
      for (const p of particulas) {
        const flujo =
          Math.sin(p.x * 0.006 + tiempo * 0.0004 + p.fase) +
          Math.cos(p.y * 0.005 - tiempo * 0.0003 + p.fase * 0.7);
        p.x += Math.cos(flujo) * p.v;
        p.y += Math.sin(flujo) * p.v + 0.04;
        if (p.x < -10) p.x = ancho + 10;
        if (p.x > ancho + 10) p.x = -10;
        if (p.y > alto + 10) p.y = -10;
        if (p.y < -10) p.y = alto + 10;

        const pulso = 0.55 + Math.sin(tiempo * 0.0012 + p.fase) * 0.45;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.8 + pulso * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 180, 254, ${p.a * pulso})`;
        ctx.fill();
      }

      // Rejilla tenue de "escenarios".
      ctx.strokeStyle = "rgba(237, 233, 242, 0.035)";
      ctx.lineWidth = 1;
      for (let x = 0; x < ancho; x += 96) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, alto);
        ctx.stroke();
      }
    };

    const animar = (tiempo: number) => {
      if (!visible) return;
      if (tiempo - t > 40) {
        t = tiempo;
        dibujar(tiempo);
      }
      raf = requestAnimationFrame(animar);
    };

    const alMover = (e: PointerEvent) => {
      const caja = canvas.getBoundingClientRect();
      const dentro =
        e.clientX >= caja.left && e.clientX <= caja.right &&
        e.clientY >= caja.top && e.clientY <= caja.bottom;
      puntero.activo = dentro;
      if (!dentro) return;
      puntero.x = (e.clientX - caja.left) / caja.width;
      puntero.y = (e.clientY - caja.top) / caja.height;
    };
    const alOcultar = () => { visible = !document.hidden; if (visible && !reducir) { raf = requestAnimationFrame(animar); } };

    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(canvas);

    if (!reducir) {
      raf = requestAnimationFrame(animar);
      window.addEventListener("pointermove", alMover, { passive: true });
      document.addEventListener("visibilitychange", alOcultar);
    }

    return () => {
      cancelAnimationFrame(raf);
      observador.disconnect();
      window.removeEventListener("pointermove", alMover);
      document.removeEventListener("visibilitychange", alOcultar);
    };
  }, []);

  return <canvas ref={ref} className="campo-vivo" aria-hidden="true" />;
}
