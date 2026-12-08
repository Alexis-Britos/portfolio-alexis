# Portfolio de Alexis Britos Franco

React + TypeScript + Vite + Tailwind CSS. No requiere backend ni base de datos.

## Ejecutar en Windows
1. Instalá Node.js 22 LTS (o una versión LTS compatible con Vite 6).
2. Abrí la carpeta del proyecto en VS Code y su terminal.
3. Ejecutá `npm install` y luego `npm run dev`.
4. Abrí la dirección que indique Vite (normalmente http://localhost:5173).

## Personalizar
Todo el contenido editable está en `src/data.ts`.
- Foto: guardá `perfil.jpg` en `public/` y cambiá `photo: ''` a `photo: 'perfil.jpg'`.
- CV: guardá `cv.pdf` en `public/` y cambiá `cv: ''` a `cv: 'cv.pdf'`. El botón aparecerá automáticamente. Revisá los datos personales antes de publicarlo.
- Proyectos: agregá objetos dentro del array `projects`. Ejemplo ilustrativo (no representa un proyecto real):

```ts
{
  id: 'mi-proyecto',
  name: 'Nombre del proyecto',
  description: 'Descripción breve.',
  details: 'Funcionalidades, arquitectura y mi contribución.',
  technologies: ['React', 'Express'],
  image: 'mi-proyecto.png',
  demo: 'https://URL-DE-TU-DEMO',
  repository: 'https://URL-DE-TU-REPOSITORIO'
}
```
Guardá la imagen en `public/`. Los campos image, demo y repository son opcionales: omitilos hasta tener enlaces reales. Cada ID debe ser único. Los proyectos privados de empresas solo deben mostrarse con autorización; no publiques credenciales ni datos de clientes.

## Publicar
Ejecutá `npm run build` para generar `dist/` y `npm run preview` para probar la compilación. Subí el código a GitHub (sin node_modules ni archivos .env). En Vercel, importá el repositorio, elegí Vite, comando `npm run build` y salida `dist`. El portfolio es estático; las demos de tus proyectos deben alojarse por separado. Los planes gratuitos tienen condiciones y límites; verificá que correspondan al uso previsto.

## Archivos
- `src/data.ts`: datos, tecnologías y proyectos.
- `src/main.tsx`: componentes y navegación.
- `src/styles.css`: estilos y adaptación móvil.
- `public/`: imágenes y CV.

Estado inicial: proyectos vacíos, foto reemplazada por iniciales y botón CV oculto hasta incorporar el archivo. No se incluyen enlaces ficticios.
