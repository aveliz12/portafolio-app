# Portafolio de Alexander Véliz

Mi portafolio personal: apps para clientes, experiencia y proyectos de código abierto. La portada es una consulta GraphQL interactiva sobre mi perfil.

Hecho con **Next.js**, **React** y **TypeScript**, con CSS Modules y sin librerías de UI.

## Correr en local

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Editar el contenido

Todos los textos, proyectos y la experiencia están en [`app/data.ts`](app/data.ts). Las imágenes van en `public/img/`.

## Publicar

El sitio se publica en [Vercel](https://vercel.com): importa este repo y cada push a `main` se publica solo.
