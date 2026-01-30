#!/bin/bash

# Script de démarrage rapide du projet

echo "🚀 Démarrage du projet Maison Luxe E-commerce..."
echo ""

# Vérifier pnpm
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm n'est pas installé"
    exit 1
fi

# Vérifier que les dépendances sont installées
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    pnpm install
fi

# Vérifier le fichier .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  Créez un fichier .env.local:"
    echo "   cp .env.example .env.local"
    echo "   Puis editez .env.local avec vos clés"
    exit 1
fi

# Démarrer Docker si nécessaire
if ! docker compose ps | grep -q "postgres.*Up"; then
    echo "🐳 Démarrage de PostgreSQL..."
    docker compose up -d
    sleep 3
fi

# Lancer le serveur de développement
echo "✨ Lancement du serveur de développement..."
echo "📱 L'application sera accessible à: http://localhost:3000"
echo "🔐 Admin panel: http://localhost:3000/admin"
echo ""
pnpm dev
