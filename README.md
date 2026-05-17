# 🔮 BAZI ORACLE

Application de divination énergétique basée sur l'astrologie chinoise (BaZi).

---

## 📁 Structure du projet

```
bazi-oracle/
├── api/
│   └── oracle.js        ← Fonction serveur (clé API sécurisée)
├── src/
│   ├── main.jsx         ← Point d'entrée React
│   └── BaziOracle.jsx   ← Application complète
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── .gitignore
```

---

## 🚀 ÉTAPES POUR METTRE EN LIGNE (guide novice)

### ÉTAPE 1 — Télécharger et installer Node.js
👉 Va sur https://nodejs.org et télécharge la version **LTS**
Installe-le normalement (suivre l'assistant)

### ÉTAPE 2 — Ouvrir le dossier du projet
- Décompresse le fichier ZIP
- Ouvre un terminal (invite de commandes) dans ce dossier
- Sur Windows : clic droit dans le dossier → "Ouvrir dans le terminal"
- Sur Mac : clic droit → "Nouveau terminal au dossier"

### ÉTAPE 3 — Installer les dépendances
Tape cette commande dans le terminal :
```
npm install
```

### ÉTAPE 4 — Créer un compte GitHub
👉 Va sur https://github.com/signup et crée ton compte gratuit

### ÉTAPE 5 — Créer un nouveau repository sur GitHub
1. Clique sur le bouton vert **"New"**
2. Nomme-le : `bazi-oracle`
3. Laisse tout par défaut → clique **"Create repository"**

### ÉTAPE 6 — Envoyer les fichiers sur GitHub
Dans ton terminal, tape ces commandes une par une :
```
git init
git add .
git commit -m "BAZI ORACLE - premier envoi"
git branch -M main
git remote add origin https://github.com/TON-USERNAME/bazi-oracle.git
git push -u origin main
```
⚠️ Remplace `TON-USERNAME` par ton vrai nom d'utilisateur GitHub

### ÉTAPE 7 — Déployer sur Vercel (mise en ligne)
1. Va sur https://vercel.com et crée un compte (gratuit) avec ton compte GitHub
2. Clique **"New Project"**
3. Clique **"Import"** à côté de `bazi-oracle`
4. Clique **"Deploy"** — Vercel détecte tout automatiquement ✅

### ÉTAPE 8 — Ajouter ta clé API Anthropic
1. Dans Vercel, va dans ton projet → **Settings** → **Environment Variables**
2. Ajoute :
   - **Name** : `ANTHROPIC_API_KEY`
   - **Value** : ta clé API (commence par `sk-ant-...`)
3. Clique **Save**
4. Va dans **Deployments** → clique les 3 points → **Redeploy**

✅ Ton application est en ligne sur une URL du type :
`https://bazi-oracle.vercel.app`

---

## 🔑 Obtenir une clé API Anthropic
1. Va sur https://console.anthropic.com
2. Crée un compte
3. Va dans **API Keys** → **Create Key**
4. Copie la clé (elle commence par `sk-ant-`)

---

## 💻 Tester en local (sur ton ordinateur)
```
npm run dev
```
Ouvre ton navigateur sur http://localhost:5173
