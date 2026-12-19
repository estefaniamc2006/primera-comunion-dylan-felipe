# Invitación virtual · Primera Comunión de Dylan Felipe

Invitación digital interactiva hecha con **React + Vite + Framer Motion**. Se abre con un sobre
que se sella y se abre, y luego recorre la historia del evento en seis secciones.

## 1. Requisitos

- Node.js 18 o superior (recomendado 20 o 22).
- npm (viene con Node).
- Visual Studio Code (opcional, para editar).

## 2. Ejecutar en local

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

## 3. Navegación

- **Sobre:** pulsa, haz clic o toca el sobre (también funciona con Enter o la barra espaciadora).
- **Transición de cruces:** tras abrir el sobre, cruces doradas entran desde los lados y desde arriba, se ordenan alrededor del centro y se iluminan. Pulsar la pantalla la omite.
- **Cambiar de sección:** botones `‹` `›`, puntos inferiores, flechas del teclado o deslizar con el dedo en el celular.
- **Orden de la historia:** sobre → Dylan → invitación → gran día → padres y padrinos → mensaje a Jesús → cierre.

## 4. Editar textos y datos

Todos los textos están en **`src/data/invitationData.js`**. Cambia un valor ahí y la invitación se actualiza.
No es necesario tocar los componentes.

## 5. Estructura del proyecto

```
PrimeraComunion/
├── public/
│   ├── images/
│   │   ├── background/     fondo-escritorio.png  (horizontal, para computador)
│   │   │                   fondo-movil.png       (vertical, para celular)
│   │   ├── characters/     nino-angel.png        (niño con libro y ángel)
│   │   ├── decorations/    (reservada para flores o decoraciones separadas)
│   │   ├── religious/      composicion-religiosa.png (paloma, cruz, vela, Biblia, cáliz)
│   │   └── photos/         dylan-felipe.png      (fotografía de Dylan)
│   ├── music/              (vacía: la música no está incluida por ahora)
│   └── fonts/              (vacía: las fuentes se cargan desde Google Fonts)
├── src/
│   ├── components/
│   │   ├── Envelope/           sobre interactivo (pantalla inicial)
│   │   ├── CrossTransition/    escena de cruces animadas tras abrir el sobre
│   │   ├── Hero/               sección 1 · Dylan Felipe
│   │   ├── InvitationMessage/  sección 2 · Una invitación desde el corazón
│   │   ├── EventDetails/       sección 3 · El gran día (fecha, horas, lugares)
│   │   ├── Family/             sección 4 · Padres y padrinos
│   │   ├── SpiritualMessage/   sección 5 · Mi Jesús, quédate conmigo
│   │   ├── Closing/            sección 6 · Cierre
│   │   ├── Navigation/         botones e indicadores de sección
│   │   └── AnimatedElements/   Reveal, FloatingImage, SideEntryImage, AnimatedCross,
│   │                           GoldParticles (reutilizables)
│   ├── animations/             (reservada para variantes de animación compartidas)
│   ├── data/
│   │   └── invitationData.js   TODOS los textos y datos del evento
│   ├── styles/
│   │   ├── global.css          variables, fondo, navegación, accesibilidad
│   │   └── sections.css        sobre y secciones
│   ├── App.jsx                 control de pantallas, navegación y transiciones
│   └── main.jsx                punto de entrada
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## 6. Añadir o reemplazar imágenes

Coloca el archivo en la carpeta de `public/images/` correspondiente y apunta a su ruta en
`invitationData.js` (las rutas empiezan con `/images/...`).

| Recurso | Carpeta | Dónde se usa |
|---|---|---|
| Fondo horizontal (computador) | `public/images/background/` | `.fondo` en `global.css` |
| Fondo vertical (celular) | `public/images/background/` | Regla `max-aspect-ratio: 1/1` en `global.css` |
| Fotografía de Dylan | `public/images/photos/` | Sección 1 (`hero.foto.src`) |
| Niño y ángel | `public/images/characters/` | Sección 2 (`invitacion.ilustracion.src`), entra desde la izquierda |
| Composición religiosa | `public/images/religious/` | Sección 5 (`espiritual.imagen.src`), con rayos de luz y destellos |

Para cambiar el fondo, reemplaza el archivo manteniendo el nombre. Si el fondo cambia de proporción,
revisa el `background-position` de `.fondo` en `global.css`.

**Cruces animadas:** son un SVG (componente `AnimatedCross`), no una imagen. Se pueden cambiar el tamaño,
la cantidad y el recorrido en `CrossTransition.jsx`.

Las imágenes se muestran sin deformarse (`object-fit`). Los dos personajes y la composición usan
`mix-blend-mode: multiply`, así que su fondo blanco se funde con la tarjeta sin verse como recuadro.
Si se usa un PNG con transparencia, este ajuste no hace falta y puede quitarse.

**Limitación:** la ilustración del niño y el ángel es una sola imagen. El ángel no puede moverse por separado
sin tener sus capas en archivos distintos. Si se envían, cada personaje puede ir en su propio PNG.

## 7. Subir a GitHub

```bash
git init
git add .
git commit -m "Invitación Primera Comunión"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/invitacion-primera-comunion.git
git push -u origin main
```

Crea antes el repositorio vacío en GitHub con ese nombre.

## 8. Publicar en Vercel

1. En [vercel.com](https://vercel.com), elige **Add New → Project** e importa el repositorio de GitHub.
2. Configuración recomendada (Vercel suele detectarla sola como Vite):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Pulsa **Deploy**. Cada `git push` a `main` publicará una nueva versión.

## 9. Notas técnicas

- Las fuentes **Great Vibes** y **Cormorant Garamond** se cargan desde Google Fonts; sin internet se usan fuentes de respaldo (Georgia / cursiva).
- Se respeta la preferencia del sistema **"reducir animaciones"**: las transiciones se acortan y las partículas se ocultan.
- El diseño funciona desde unos 320 px de ancho hasta escritorio, sin desplazamiento horizontal.
- No hay música de fondo ni reproductor. Si se pide más adelante, se puede añadir en `public/music/`.
