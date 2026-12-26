# Una Plana

Haz tu currículum respondiendo una pregunta a la vez y descárgalo en PDF. Es gratis, no pide cuenta y está pensado para personas que no saben de diseño ni de programación.

**Pruébalo:** https://una-plana.vercel.app

![Portada de Una Plana, con un currículum de ejemplo escrito sobre una hoja de cuaderno](docs/portada.png)

## Qué hace

- Te guía en siete pasos: tus datos, experiencia, estudios, habilidades, presentación, revisión y descarga.
- Muestra la hoja mientras escribes, y el PDF sale igual.
- Avisa si falta algo o si una frase se puede mejorar. Solo sugiere, no escribe por ti.
- Tiene tres diseños, cinco colores y hoja carta o A4.
- El texto del PDF se puede seleccionar y copiar, para que también lo lean los filtros automáticos de las empresas.
- Si borras algo por error, lo recuperas con Deshacer.
- Puedes guardar una copia y abrirla en otro equipo.

![Paso de experiencia, con el formulario a la izquierda y la hoja a la derecha](docs/experiencia.png)

## Privacidad

El currículum se guarda en tu navegador y el PDF se crea ahí mismo. No hay servidor ni base de datos. Si borras los datos del navegador también se borra el currículum, por eso existe la copia de seguridad.

## Tecnologías

React 19, TypeScript, Vite, Zustand y `@react-pdf/renderer`. Las pruebas usan Vitest y Testing Library.

## Cómo correrlo

Necesitas Node 22 o superior.

```bash
npm ci
npm run dev
```

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Abrir la app en modo desarrollo |
| `npm test` | Correr las pruebas |
| `npm run lint` | Revisar el código |
| `npm run build` | Crear la versión para publicar |

## Cómo está organizado

```
src/
  domain/   Datos del currículum, revisión y formatos. No depende de React.
  sheet/    La hoja: contenido, diseños y vista previa
  pdf/      Creación del PDF
  steps/    Los siete pasos
  store/    Guardado en el navegador
  ui/       Campos, avisos y ventanas
```

La vista previa y el PDF parten del mismo contenido (`src/sheet/toSheet.ts`), así no se separan cuando cambia algo.

## Licencias

El código usa la licencia MIT. Las fuentes Source Sans 3, Source Serif 4 y Atkinson Hyperlegible Next usan la SIL Open Font License 1.1.
