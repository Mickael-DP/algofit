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
   git clone https://github.com/votre-compte/workout-generator.git
   cd workout-generator
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   ```bash
   npx expo start
   ```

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
├── app/              # Navigation et écrans (Expo Router)
├── assets/           # Images, polices et logos
├── components/       # Composants UI atomiques et complexes
├── constants/        # Thèmes, couleurs et dimensions
├── hooks/            # Logique réutilisable (Thème, Auth, etc.)
├── utils/            # Algorithmes de génération et services (PDF)
└── tsconfig.json     # Configuration TypeScript
```

## 🔮 Évolutions Futures

- [ ] Ajout d'un historique des entraînements.
- [ ] Chronomètre intégré pour les temps de repos.
- [ ] Personnalisation avancée du matériel disponible (Poids de corps, Altères uniquement, Salle complète).
- [ ] IA plus poussée pour ajuster le programme en fonction du feedback utilisateur après chaque séance.

---
Développé par [Mickael DP](https://github.com/Mickael-DP)
