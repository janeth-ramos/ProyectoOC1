# Monte Carlo en la minería

**Demo:** https://monte-carlo-mineria.vercel.app  
**Repositorio:** https://github.com/janeth-ramos/ProyectoOC1

Plataforma educativa interactiva en español creada por **Janeth Ramos**. La portada es una ruta guiada de siete pasos que empieza en la historia del método y termina en una aplicación minera con simulador en vivo.

## Qué incluye

- **Ruta educativa guiada**: historia, probabilidad sin miedo, distribuciones, método, fórmulas, aplicación en minería y síntesis. Avanza con los botones, el índice lateral o las flechas `←`/`→`.
- **Experimentos interactivos**: lanzamiento de monedas para ver la ley de los grandes números, selector de distribuciones y animación de burbujas/textos al cambiar de paso.
- **Player de Remotion**: pieza animada “De un número a una distribución”, reproducible dentro de la web con controles y pantalla completa.
- **Simulador en vivo**: ajusta ley, tonelaje, precio y costo; el histograma y los percentiles P10/P50/P90 se recalculan al instante.
- **Bibliografía verificada**: 11 referencias históricas, metodológicas y mineras con enlaces a repositorios institucionales o editoriales.
- **Asistente de IA** con AI SDK: usa **OpenRouter** (modelos gratuitos) o **Vercel AI Gateway** según las credenciales disponibles.

> Todos los números del simulador son ilustrativos. No constituyen un estudio técnico ni una recomendación de inversión.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000. La ruta y el simulador funcionan sin credenciales. Para el chat, crea un archivo `.env.local` a partir de `.env.example` y añade **una** de estas credenciales:

```bash
cp .env.example .env.local
```

### Chat gratis con OpenRouter (recomendado)

1. Crea una clave en https://openrouter.ai/keys. El formato es `sk-or-v1-…`.
2. En `.env.local` escribe `OPENROUTER_API_KEY=sk-or-v1-…` y reinicia `npm run dev`.
3. Por defecto se usa `nvidia/nemotron-3-ultra-550b-a55b:free`. Puedes cambiarlo con `OPENROUTER_MODEL` (por ejemplo `inclusionai/ling-3.2-flash:free`).
4. La clave solo se lee en el servidor (`app/api/chat/route.ts`); el navegador nunca la recibe.

> Los modelos gratuitos de OpenRouter tienen límites de uso. Si se agotan, cambia de modelo o usa AI Gateway.

### Alternativa: Vercel AI Gateway

En local, define `AI_GATEWAY_API_KEY`. En Vercel, AI Gateway se autentica por OIDC y no requiere clave, pero el equipo necesita un método de pago válido para desbloquear los créditos gratuitos.

### Remotion Studio

La composición se comparte entre Studio y el Player web. Ejecuta Studio desde la raíz del proyecto para usar una sola copia de React y Remotion:

```bash
npm run remotion:studio
```

Esto abre la vista previa de Remotion Studio. La animación usa `useCurrentFrame()`, `interpolate()` y elementos `Interactive`, según las prácticas de `remotion-best-practices`. No se genera ningún MP4 salvo que se solicite explícitamente.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio de GitHub, GitLab o Bitbucket.
2. En Vercel, elige **Add New → Project** e importa el repositorio. El framework se detecta como Next.js; no hace falta cambiar ajustes de build.
3. El chat usa **AI Gateway con OIDC** automáticamente en deployments de Vercel; no hace falta copiar ninguna clave API.
4. Para habilitar las solicitudes, el equipo de Vercel debe tener un **método de pago válido** y créditos de AI Gateway. Si aparece `customer_verification_required`, agrega una tarjeta en la configuración de AI Gateway para desbloquear los créditos gratuitos.
5. Opcionalmente añade `AI_GATEWAY_MODEL` si quieres usar otro modelo. Por defecto se usa `google/gemini-2.5-flash`.
6. Haz clic en **Deploy**. Si conectas el repositorio de GitHub en Vercel, cada push a `main` generará un despliegue automático.

Si prefieres usar una clave en lugar de OIDC, añade `AI_GATEWAY_API_KEY` en **Project Settings → Environment Variables** para Production, Preview y Development. Nunca subas esa clave al repositorio.

### Notas sobre costos

El asistente consume tokens del modelo configurado a través de AI Gateway. Revisa los límites y tarifas en el panel de Vercel. La ruta y el simulador se ejecutan en el navegador y no generan costos de modelo.

## Estructura

```
app/
  api/chat/route.ts              Endpoint del chat (AI SDK + AI Gateway)
  components/
    ChatIA.tsx                   Interfaz del asistente
    Contornos.tsx                Curvas de nivel decorativas
    DemoMonedas.tsx              Experimento de probabilidad
    Glyph.tsx                    Glifos SVG
    Histogram.tsx                Gráfico del histograma
    Reproductor.tsx              Player de Remotion incrustado
    RutaEducativa.tsx            Ruta guiada de siete pasos
    SelectorDistribuciones.tsx   Pestañas de distribuciones
    Simulador.tsx                Consola interactiva
  lib/
    contenido.ts                 Historia, formulas y bibliografia
    montecarlo.ts                Motor de simulación determinista
  globals.css                    Sistema visual violeta eléctrico + plomo
  layout.tsx                     Metadatos y fuentes
  page.tsx                       Página principal
remotion-video/
  src/DeUnNumero.tsx             Composición animada compartida
  src/Root.tsx                   Registro de la composición
  src/index.ts                   Punto de entrada de Remotion Studio
remotion.config.ts               Configuración de Remotion en la raíz
```

## Comandos

```bash
npm run dev             # servidor de desarrollo
npm run build           # compilación de producción
npm run start           # servir la compilación
npm run lint            # ESLint
npm run remotion:studio # vista previa de la animación
```
