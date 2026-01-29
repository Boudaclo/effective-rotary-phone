# Luxe E‑commerce (Next.js 14 scaffold)

Scaffold minimal pour une boutique d'articles de luxe (mono‑vendeur). Stack :
- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Prisma (Postgres)
- Stripe (Checkout + Webhooks)
- Cloudinary pour images

Prerequis:
- pnpm
- Docker (optionnel pour Postgres)
- Node 18+

Setup local rapide:
1. Copier les fichiers fournis dans le dépôt.
2. Remplir `.env` à partir de `.env.example`.
3. Lancer Postgres (option Docker) : `docker compose up -d`
4. Installer : `pnpm install`
5. Migrer DB : `npx prisma migrate dev --name init`
6. Seed d'exemple (optionnel) : `pnpm prisma:seed`
7. Lancer dev : `pnpm dev`

Stripe local:
- Installe `stripe` CLI et exécute `stripe listen --forward-to localhost:3000/api/stripe/webhook`
- Mets `STRIPE_WEBHOOK_SECRET` dans `.env` à partir du webhook local.

Push vers GitHub:
- git init
- git add .
- git commit -m "chore: initial scaffold"
- git remote add origin git@github.com:Boudaclo/e-commerce.git
- git push -u origin main

Variables d'environnement: voir `.env.example`

---