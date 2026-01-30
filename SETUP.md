# 🚀 Setup du Projet - Maison Luxe E-commerce

## ✅ Installation complète terminée

Toutes les dépendances sont installées et le projet a été compilé avec succès !

### 📦 Versions instalées

```
✓ Next.js 14.0.0
✓ React 18.2.0
✓ Prisma 5.9.1
✓ Stripe 14.21.0
✓ Tailwind CSS 3.4.1
✓ TypeScript 5.3.3
```

### 🔧 Configuration requise avant de tester

#### 1. **Démarrer PostgreSQL**

```bash
docker compose up -d
```

#### 2. **Créer le fichier `.env.local`** (variables de développement)

```bash
cp .env.example .env.local
```

Puis modifier avec vos vraies clés :

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/lux_ecommerce
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
ADMIN_PASSWORD=your-admin-password
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### 3. **Initialiser la base de données**

```bash
pnpm prisma migrate dev --name init
```

#### 4. **Charger les données d'exemple (optionnel)**

```bash
pnpm prisma:seed
```

### 🏃 Lancer le serveur de développement

```bash
pnpm dev
```

Le projet sera accessible à : **http://localhost:3000**

### 📊 Routes principales

| URL | Description |
|-----|-------------|
| `/` | Page d'accueil |
| `/products` | Catalogue des produits |
| `/products/[slug]` | Détail d'un produit |
| `/admin` | 🔐 Dashboard admin (mot de passe requis) |
| `/admin/produits` | Gestion des produits |
| `/admin/commandes` | Gestion des commandes |

### 🔐 Accès Admin

- **URL** : http://localhost:3000/admin
- **Mot de passe par défaut** : `admin123` (à changer dans `.env.local`)

### 🔗 API Routes

```
POST   /api/admin/produits           Créer un produit
PUT    /api/admin/produits           Modifier un produit
DELETE /api/admin/produits?id=...    Supprimer un produit

GET    /api/admin/commandes          Récupérer les commandes
PUT    /api/admin/commandes          Mettre à jour le statut

POST   /api/stripe/checkout          Créer une session Stripe
POST   /api/stripe/webhook           Recevoir les événements Stripe
```

### 📝 Scripts utiles

```bash
pnpm dev              # Mode développement
pnpm build            # Compiler pour production
pnpm start            # Lancer le build production
pnpm lint             # Vérifier les erreurs

pnpm prisma:migrate  # Créer une nouvelle migration
pnpm prisma:seed     # Remplir la DB avec des données d'exemple
```

### 🚨 Troubleshooting

**Erreur : "Can't reach database server"**
```bash
# Vérifier que Docker est lancé
docker compose up -d
docker compose ps
```

**Erreur : "Module not found"**
```bash
# Réinstaller les dépendances
rm -rf node_modules .next
pnpm install
```

**Erreur Prisma**
```bash
# Réinitialiser Prisma
pnpm prisma generate
pnpm prisma migrate reset
```

### 📚 Documentation

- [Next.js](https://nextjs.org/docs)
- [Prisma](https://www.prisma.io/docs/)
- [Stripe API](https://stripe.com/docs/api)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Prêt à tester !** 🎉
