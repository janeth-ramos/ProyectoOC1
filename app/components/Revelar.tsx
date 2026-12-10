"use client";

import { useEffect } from "react";

/** Revela secciones al entrar en pantalla y añade brillo que sigue al cursor. */
export function Revelar() {
  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const objetivos = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reducir) {
      objetivos.forEach((el) => el.classList.add("visto"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visto");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    objetivos.forEach((el) => observador.observe(el));

    const alMover = (e: PointerEvent) => {
      const objetivo = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-spot]");
      if (!objetivo) return;
      const caja = objetivo.getBoundingClientRect();
      objetivo.style.setProperty("--px", `${((e.clientX - caja.left) / caja.width) * 100}%`);
      objetivo.style.setProperty("--py", `${((e.clientY - caja.top) / caja.height) * 100}%`);
    };

    window.addEventListener("pointermove", alMover, { passive: true });
    return () => {
      observador.disconnect();
      window.removeEventListener("pointermove", alMover);
    };
  }, []);

  return null;
}

/** Barra fina de avance de lectura, fija bajo la cabecera. */
export function ProgresoLectura() {
  useEffect(() => {
    const barra = document.querySelector<HTMLElement>(".progreso-lectura span");
    if (!barra) return;
    let pendiente = false;

    const actualizar = () => {
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = `scaleX(${alto > 0 ? Math.min(1, window.scrollY / alto) : 0})`;
      pendiente = false;
    };

    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
    };
  }, []);

  return (
    <div className="progreso-lectura" aria-hidden="true">
      <span />
    </div>
  );
}
