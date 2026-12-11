This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Levantar con Docker

### Requisitos

- Docker instalado y corriendo (Docker Desktop o Docker Engine).
- `next.config.ts` debe tener `output: "standalone"`: el `dockerfile` copia `.next/standalone` en la última etapa.

### 1. Construir la imagen

Desde la carpeta del proyecto (donde está el `dockerfile`):

```bash
docker build -t nextjs-first-steps .
```

El `dockerfile` tiene tres etapas sobre `node:22-alpine`:

| Etapa | Qué hace |
|---|---|
| `deps` | Copia `package.json` y `package-lock.json` y corre `npm ci` (instala las versiones exactas del lockfile). |
| `builder` | Copia `node_modules` y el código a `/app` y corre `npm run build`. |
| `runner` | Imagen final: solo `public`, `.next/static` y `.next/standalone`; corre `node server.js` con el usuario `nextjs` (sin root). |

### 2. Correr el contenedor

```bash
docker container run -p 3000:3000 nextjs-first-steps
```

Abre [http://localhost:3000](http://localhost:3000).

Para correrlo en segundo plano y con nombre:

```bash
docker container run -d -p 3000:3000 --name first-steps nextjs-first-steps
docker container logs -f first-steps   # ver logs
docker container stop first-steps      # detener
docker container rm first-steps        # borrar el contenedor
```

### Notas

- El proyecto debe copiarse a `/app` (`WORKDIR /app` + `COPY . .`). Si se copia a `/` (`COPY . /`), Tailwind v4 escanea todo el sistema de archivos del contenedor y el build se queda sin memoria.
- `ENV HOSTNAME="0.0.0.0"` hace que `server.js` escuche en todas las interfaces; sin eso puede no responder en `localhost:3000` desde fuera del contenedor.
- Next 16 requiere Node 20.9 o superior; no uses `node:18-alpine`.
- `.dockerignore` excluye `node_modules`, `.next` y `.git` para que no se copien al contexto de build.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
