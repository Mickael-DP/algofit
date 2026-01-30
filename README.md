# AlgoFit ⚡️ Ton Coach IA Personnel

AlgoFit est une application mobile développée avec **Expo** et **React Native** qui génère des programmes d'entraînement personnalisés en quelques secondes. Finies les recherches interminables pour savoir quoi faire à la salle : AlgoFit s'occupe de tout en fonction de ton niveau, de tes objectifs et de tes disponibilités.

![Design Preview](assets/images/logo-algoFit.png)

## ✨ Fonctionnalités

- **Génération Intelligente** : Algorithme sur-mesure basé sur le volume de travail optimal pour chaque petit ou grand groupe musculaire.
- **Expérience Premium** : Interface fluide avec des animations complexes (`react-native-reanimated`) et des retours haptiques pour une sensation "native".
- **Multi-Objectifs** : Que tu cherches la prise de masse, le gain de force ou la perte de poids, AlgoFit adapte le nombre de séries, les répétitions et les temps de repos.
- **Base de données d'exercices** : Accès instantané aux détails et instructions pour chaque exercice.
- **Export PDF** : Partage ou imprime ton programme directement depuis l'application.
- **Dark Mode Natif** : Un design agressif et moderne (Jaune Volt & Anthracite) parfaitement optimisé pour l'entraînement.

## 🚀 Installation & Lancement

### Prérequis
- Node.js (Version LTS recommandée)
- npm ou yarn
- Expo Go sur ton smartphone (optionnel mais recommandé pour les tests physiques)

### Étapes
1. **Cloner le projet**
   ```bash
   git clone https://github.com/Mickael-DP/algofit.git
   cd workout-generator
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   
   **Option 1 : Mode développement avec tunnel (Recommandé)**
   ```bash
   npm run dev
   ```
   > Utilise le tunnel Expo pour se connecter depuis n'importe quel réseau. Idéal si ton téléphone et ton ordinateur ne sont pas sur le même WiFi.

   **Option 2 : Mode local**
   ```bash
   npm start
   ```
   > Plus rapide, mais nécessite que ton téléphone et ton ordinateur soient sur le même réseau WiFi.

4. **Scanner le QR Code**
   - Ouvre **Expo Go** sur ton téléphone
   - Scanne le QR code affiché dans le terminal
   - L'application se chargera automatiquement

## 🛠 Stack Technique

- **Framework** : [Expo](https://expo.dev) / [React Native](https://reactnative.dev)
- **Langage** : [TypeScript](https://www.typescriptlang.org)
- **Animations** : [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Navigation** : [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Feedback** : [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/)
- **Icônes** : [SF Symbols](https://developer.apple.com/sf-symbols/) via Expo Symbols
- **PDF** : [Expo Print](https://docs.expo.dev/versions/latest/sdk/print/)

## 🏗 Structure du Projet

```text
├── app/                    # Navigation et écrans (Expo Router)
│   └── (tabs)/            # Écrans avec navigation par onglets
├── assets/                # Images, polices et logos
├── components/            # Composants UI organisés par fonction
│   ├── generator/         # Composants du wizard de génération
│   ├── programme/         # Affichage et export du programme
│   ├── layout/            # Composants de mise en page (Theme, etc.)
│   └── ui/                # Composants UI atomiques
├── constants/             # Thèmes, couleurs et dimensions
├── data/                  # Données statiques (exercices, configs)
├── hooks/                 # Hooks personnalisés (useWorkoutGenerator, etc.)
├── types/                 # Types TypeScript centralisés
├── utils/                 # Algorithmes de génération et services (PDF)
└── tsconfig.json          # Configuration TypeScript
```

## 📜 Scripts Disponibles

```bash
npm run dev        # Lance avec tunnel (recommandé pour mobile)
npm start          # Lance en mode local
npm run android    # Lance sur émulateur Android
npm run ios        # Lance sur simulateur iOS
npm run web        # Lance dans le navigateur
npm run lint       # Vérifie le code avec ESLint
```

## 🎨 Architecture

Le projet suit une architecture modulaire avec :
- **Barrel Exports** : Imports simplifiés via des fichiers `index.ts`
- **Types Centralisés** : Tous les types dans le dossier `types/`
- **Séparation des Responsabilités** : Logique métier dans `hooks/`, données dans `data/`, UI dans `components/`

## 🔮 Évolutions Futures

- [ ] Ajout d'un historique des entraînements
- [ ] Personnalisation avancée du matériel disponible (Poids de corps, Haltères uniquement, Salle complète)
- [ ] IA plus poussée pour ajuster le programme en fonction du feedback utilisateur après chaque séance
- [ ] Variété dans la sélection des exercices (randomisation intelligente)

---
Développé par [Mickael DP](https://github.com/Mickael-DP)
