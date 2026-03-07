export interface ExerciceDetail {
  nom: string;
  description: string;
  musclesPrincipaux: string[];
  musclesSecondaires: string[];
  conseils: string[];
  image?: string; // URL ou chemin vers une image illustrant l'exercice
}

export const exerciceDetailsDB: Record<string, ExerciceDetail> = {
  // PECTORAUX
  "Développé couché barre": {
    nom: "Développé couché barre",
    description:
      "Exercice de base pour les pectoraux. Allongé sur un banc plat, descendez la barre jusqu'à la poitrine puis remontez en contractant les pecs.",
    musclesPrincipaux: ["Pectoraux", "Triceps"],
    musclesSecondaires: ["Deltoïdes antérieurs"],
    conseils: [
      "Gardez les omoplates serrées",
      "Descendez la barre au niveau des tétons",
      "Gardez les pieds au sol pour la stabilité",
    ],
  },
  "Développé couché machine": {
    nom: "Développé couché machine",
    description:
      "Version guidée du développé couché, idéale pour les débutants. La machine guide le mouvement pour une meilleure sécurité.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: ["Triceps", "Deltoïdes antérieurs"],
    conseils: [
      "Ajustez la hauteur du siège",
      "Contrôlez la descente",
      "Expirez en poussant",
    ],
  },
  "Développé incliné haltères": {
    nom: "Développé incliné haltères",
    description:
      "Cible le haut des pectoraux. Banc incliné à 30-45°, développez les haltères au-dessus de la poitrine.",
    musclesPrincipaux: ["Pectoraux supérieurs"],
    musclesSecondaires: ["Deltoïdes antérieurs", "Triceps"],
    conseils: [
      "Banc à 30-45 degrés maximum",
      "Descendez les coudes à 90°",
      "Rapprochez les haltères en haut",
    ],
  },
  "Développé incliné barre": {
    nom: "Développé incliné barre",
    description:
      "Version barre du développé incliné, permet des charges plus lourdes pour cibler le haut des pecs.",
    musclesPrincipaux: ["Pectoraux supérieurs"],
    musclesSecondaires: ["Deltoïdes antérieurs", "Triceps"],
    conseils: [
      "Inclinaison du banc à 30-45°",
      "Barre au niveau des clavicules",
      "Gardez le dos plaqué",
    ],
  },
  "Écartés haltères": {
    nom: "Écartés haltères",
    description:
      "Exercice d'isolation pour étirer et contracter les pectoraux. Bras semi-tendus, écartez les haltères sur les côtés.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: [],
    conseils: [
      "Gardez une légère flexion des coudes",
      "Contrôlez la descente",
      "Contractez en haut du mouvement",
    ],
  },
  "Écartés machine": {
    nom: "Écartés machine (Pec deck)",
    description:
      "Machine d'isolation pour les pectoraux. Rapprochez les poignées devant vous en contractant les pecs.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: [],
    conseils: [
      "Ajustez la hauteur du siège",
      "Ne verrouillez pas les coudes",
      "Contractez 1 seconde en position fermée",
    ],
  },
  Pompes: {
    nom: "Pompes",
    description:
      "Exercice au poids du corps pour les pectoraux. Mains largeur d'épaules, descendez la poitrine au sol puis remontez.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: ["Triceps", "Core", "Deltoïdes"],
    conseils: [
      "Corps aligné tête-pieds",
      "Coudes à 45° du corps",
      "Descendez jusqu'à toucher le sol",
    ],
  },
  "Pompes lestées": {
    nom: "Pompes lestées",
    description:
      "Pompes avec un poids sur le dos pour augmenter la difficulté et stimuler davantage les pectoraux.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: ["Triceps", "Core"],
    conseils: [
      "Ajoutez progressivement le poids",
      "Gardez le gainage",
      "Utilisez un gilet ou des disques",
    ],
  },
  "Dips lestés": {
    nom: "Dips lestés",
    description:
      "Dips avec charge additionnelle pour augmenter l'intensité sur les pectoraux et triceps.",
    musclesPrincipaux: ["Pectoraux inférieurs", "Triceps"],
    musclesSecondaires: ["Deltoïdes antérieurs"],
    conseils: [
      "Penchez le buste en avant pour cibler les pecs",
      "Descendez jusqu'à 90° aux coudes",
      "Utilisez une ceinture à lester",
    ],
  },
  "Écartés inclinés": {
    nom: "Écartés inclinés",
    description:
      "Écartés sur banc incliné pour cibler le haut des pectoraux avec un étirement maximal.",
    musclesPrincipaux: ["Pectoraux supérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Banc incliné à 30-45°",
      "Amplitude complète",
      "Charges modérées",
    ],
  },

  // DOS
  "Tractions assistées": {
    nom: "Tractions assistées",
    description:
      "Tractions avec assistance machine. Excellent pour développer la largeur du dos en apprenant le mouvement.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Biceps", "Trapèzes"],
    conseils: [
      "Prise largeur d'épaules ou plus",
      "Tirez avec le dos, pas les bras",
      "Descendez complètement entre chaque rep",
    ],
  },
  "Tractions lestées": {
    nom: "Tractions lestées",
    description:
      "Tractions avec poids additionnel pour augmenter la force et l'hypertrophie du dos.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Biceps", "Trapèzes"],
    conseils: [
      "Ceinture de lest ou gilet lesté",
      "Amplitude complète",
      "Contrôlez la descente",
    ],
  },
  "Tirage vertical prise large": {
    nom: "Tirage vertical prise large",
    description:
      "Alternative aux tractions à la poulie. Développe la largeur du dos avec une prise large.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Biceps", "Trapèzes"],
    conseils: [
      "Prise plus large que les épaules",
      "Tirez jusqu'au sternum",
      "Gardez le buste droit",
    ],
  },
  "Tirage vertical": {
    nom: "Tirage vertical",
    description:
      "Exercice fondamental pour le dos à la poulie haute. Cible la largeur du grand dorsal.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Biceps", "Trapèzes", "Rhomboïdes"],
    conseils: [
      "Gardez le dos droit",
      "Tirez vers la poitrine",
      "Contractez les omoplates en bas",
    ],
  },
  "Tirage horizontal": {
    nom: "Tirage horizontal",
    description:
      "Tirage à la poulie basse pour l'épaisseur du dos. Excellent pour les rhomboïdes et trapèzes moyens.",
    musclesPrincipaux: ["Rhomboïdes", "Trapèzes moyens"],
    musclesSecondaires: ["Grand dorsal", "Biceps"],
    conseils: [
      "Gardez le dos droit",
      "Tirez jusqu'au bas du sternum",
      "Serrez les omoplates",
    ],
  },
  "Rowing barre": {
    nom: "Rowing barre",
    description:
      "Exercice de base pour l'épaisseur du dos. Penché à 45°, tirez la barre vers le bas du ventre.",
    musclesPrincipaux: ["Grand dorsal", "Trapèzes"],
    musclesSecondaires: ["Rhomboïdes", "Biceps"],
    conseils: [
      "Dos plat, jambes fléchies",
      "Tirez vers le nombril",
      "Ne tordez pas le dos",
    ],
  },
  "Rowing machine": {
    nom: "Rowing machine",
    description:
      "Version guidée du rowing pour travailler le dos en toute sécurité. Idéal pour débutants.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Trapèzes", "Biceps"],
    conseils: [
      "Ajustez la hauteur",
      "Tirez les coudes en arrière",
      "Contractez le dos",
    ],
  },
  "Rowing haltère": {
    nom: "Rowing haltère",
    description:
      "Rowing unilatéral avec haltère. Permet de corriger les déséquilibres et de bien cibler chaque côté.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Trapèzes", "Rhomboïdes", "Biceps"],
    conseils: [
      "Genou et main en appui sur banc",
      "Tirez le coude haut",
      "Gardez le dos plat",
    ],
  },
  "Rowing T-bar": {
    nom: "Rowing T-bar",
    description:
      "Rowing avec barre calée au sol. Excellent pour l'épaisseur du dos avec charges lourdes.",
    musclesPrincipaux: ["Grand dorsal", "Trapèzes"],
    musclesSecondaires: ["Rhomboïdes"],
    conseils: ["Dos à 45°", "Tirez vers le sternum", "Explosif en montée"],
  },
  "Pull-over poulie": {
    nom: "Pull-over à la poulie",
    description:
      "Exercice d'isolation pour le grand dorsal. Bras tendus, tirez la poulie vers le bas.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Pectoraux", "Triceps"],
    conseils: [
      "Bras légèrement fléchis",
      "Tirez jusqu'aux cuisses",
      "Contractez le dos en bas",
    ],
  },
  "Deadlift roumain": {
    nom: "Soulevé de terre roumain",
    description:
      "Variante du deadlift ciblant les ischios et le bas du dos. Jambes semi-tendues.",
    musclesPrincipaux: ["Ischios-jambiers", "Lombaires"],
    musclesSecondaires: ["Fessiers", "Trapèzes"],
    conseils: [
      "Gardez le dos droit",
      "Descendez jusqu'à mi-tibias",
      "Poussez les hanches en avant",
    ],
  },
  "Soulevé de terre": {
    nom: "Soulevé de terre (Deadlift)",
    description:
      "Roi des exercices pour le dos et la chaîne postérieure. Soulevez la barre du sol jusqu'à debout.",
    musclesPrincipaux: ["Lombaires", "Fessiers", "Trapèzes"],
    musclesSecondaires: ["Ischios", "Quadriceps", "Avant-bras"],
    conseils: [
      "Dos plat impératif",
      "Barre près des tibias",
      "Verrouillez en haut",
    ],
  },

  // JAMBES
  "Presse à cuisses": {
    nom: "Presse à cuisses",
    description:
      "Machine pour les quadriceps et fessiers. Poussez la plateforme avec les pieds sans décoller le bas du dos.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios-jambiers"],
    conseils: [
      "Pieds largeur d'épaules",
      "Descendez jusqu'à 90°",
      "Ne verrouillez pas les genoux",
    ],
  },
  "Squat libre": {
    nom: "Squat libre (Back Squat)",
    description:
      "Exercice roi pour les jambes. Barre sur les trapèzes, descendez en squat puis remontez explosif.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios", "Core"],
    conseils: [
      "Genoux alignés avec les pieds",
      "Descendez parallèle ou en-dessous",
      "Gardez la poitrine haute",
    ],
  },
  "Squat barre guidée": {
    nom: "Squat à la Smith Machine",
    description:
      "Squat sur machine guidée. Plus sûr pour les débutants, permet de cibler les quadriceps.",
    musclesPrincipaux: ["Quadriceps"],
    musclesSecondaires: ["Fessiers"],
    conseils: [
      "Pieds légèrement en avant",
      "Descendez contrôlé",
      "Poussez par les talons",
    ],
  },
  "Front squat": {
    nom: "Front Squat",
    description:
      "Squat avec barre devant sur les deltoïdes. Cible davantage les quadriceps et demande plus de mobilité.",
    musclesPrincipaux: ["Quadriceps"],
    musclesSecondaires: ["Fessiers", "Core"],
    conseils: [
      "Coudes hauts",
      "Buste très droit",
      "Mobilité de chevilles importante",
    ],
  },
  "Leg extension": {
    nom: "Leg Extension",
    description:
      "Isolation des quadriceps à la machine. Tendez les jambes en contractant les quadriceps.",
    musclesPrincipaux: ["Quadriceps"],
    musclesSecondaires: [],
    conseils: [
      "Ajustez le dossier",
      "Montée explosive, descente contrôlée",
      "Contractez 1 sec en haut",
    ],
  },
  "Leg curl": {
    nom: "Leg Curl",
    description:
      "Isolation des ischios-jambiers. Allongé ou assis, ramenez les talons vers les fesses.",
    musclesPrincipaux: ["Ischios-jambiers"],
    musclesSecondaires: [],
    conseils: [
      "Ne soulevez pas les hanches",
      "Amplitude complète",
      "Contractez en position haute",
    ],
  },
  "Fentes guidées": {
    nom: "Fentes à la Smith Machine",
    description:
      "Fentes sur machine guidée pour plus de stabilité. Un pied en avant, descendez le genou arrière.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: [],
    conseils: [
      "Gardez le buste droit",
      "Genou arrière frôle le sol",
      "Poussez avec la jambe avant",
    ],
  },
  "Fentes haltères": {
    nom: "Fentes avec haltères",
    description:
      "Fentes avec un haltère dans chaque main. Excellent pour l'équilibre et les fessiers.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios"],
    conseils: [
      "Pas large",
      "Genou ne dépasse pas les orteils",
      "Alternez les jambes",
    ],
  },
  "Fentes marchées": {
    nom: "Fentes marchées",
    description:
      "Fentes en marchant avec haltères ou barre. Excellent pour les fessiers et l'équilibre dynamique.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios", "Mollets"],
    conseils: [
      "Grands pas",
      "Gardez le buste vertical",
      "Contrôlez chaque pas",
    ],
  },
  "Mollets machine": {
    nom: "Mollets à la machine",
    description:
      "Extension de chevilles à la machine debout ou assis pour cibler les mollets.",
    musclesPrincipaux: ["Mollets (gastrocnémiens/soléaires)"],
    musclesSecondaires: [],
    conseils: [
      "Amplitude maximale",
      "Montée sur la pointe des pieds",
      "Pause 1 sec en haut",
    ],
  },
  "Mollets debout": {
    nom: "Mollets debout",
    description:
      "Mollets debout à la machine ou Smith Machine. Cible principalement les gastrocnémiens.",
    musclesPrincipaux: ["Mollets (gastrocnémiens)"],
    musclesSecondaires: [],
    conseils: ["Jambes tendues", "Amplitude complète", "Tempo lent"],
  },
  "Mollets debout lourd": {
    nom: "Mollets debout charges lourdes",
    description:
      "Mollets debout avec charges très lourdes pour la force et l'hypertrophie maximale.",
    musclesPrincipaux: ["Mollets"],
    musclesSecondaires: [],
    conseils: [
      "Échauffement impératif",
      "Progression graduelle",
      "Contrôle strict",
    ],
  },

  // ÉPAULES
  "Développé machine": {
    nom: "Développé épaules machine",
    description:
      "Développé pour les deltoïdes à la machine. Mouvement guidé pour plus de sécurité.",
    musclesPrincipaux: ["Deltoïdes"],
    musclesSecondaires: ["Triceps"],
    conseils: [
      "Ajustez la hauteur du siège",
      "Poussez sans verrouiller",
      "Contrôlez la descente",
    ],
  },
  "Développé militaire haltères": {
    nom: "Développé militaire haltères",
    description:
      "Développé debout ou assis avec haltères pour les épaules. Excellent pour la stabilisation.",
    musclesPrincipaux: ["Deltoïdes"],
    musclesSecondaires: ["Triceps", "Core"],
    conseils: [
      "Poussez les haltères verticalement",
      "Ne cambrez pas le dos",
      "Descendez aux épaules",
    ],
  },
  "Développé militaire barre": {
    nom: "Développé militaire barre",
    description:
      "Développé debout avec barre pour les épaules. Exercice de base pour la force des deltoïdes.",
    musclesPrincipaux: ["Deltoïdes"],
    musclesSecondaires: ["Triceps", "Trapèzes", "Core"],
    conseils: [
      "Barre part du haut de poitrine",
      "Poussez au-dessus de la tête",
      "Gainage strict",
    ],
  },
  "Développé nuque": {
    nom: "Développé nuque",
    description:
      "Développé avec barre derrière la nuque. Cible davantage les deltoïdes moyens.",
    musclesPrincipaux: ["Deltoïdes moyens"],
    musclesSecondaires: ["Triceps"],
    conseils: [
      "Nécessite bonne mobilité d'épaules",
      "Amplitude contrôlée",
      "Ne descendez pas trop bas",
    ],
  },
  "Élévations latérales haltères": {
    nom: "Élévations latérales haltères",
    description:
      "Isolation des deltoïdes moyens. Levez les haltères sur les côtés jusqu'à hauteur d'épaules.",
    musclesPrincipaux: ["Deltoïdes moyens"],
    musclesSecondaires: [],
    conseils: [
      "Légère flexion des coudes",
      "Montez jusqu'aux épaules",
      "Contrôlez la descente",
    ],
  },
  "Élévations latérales": {
    nom: "Élévations latérales",
    description:
      "Exercice d'isolation pour les deltoïdes moyens, créant la largeur d'épaules.",
    musclesPrincipaux: ["Deltoïdes moyens"],
    musclesSecondaires: [],
    conseils: [
      "Coudes légèrement fléchis",
      "Ne montez pas au-dessus des épaules",
      "Tempo contrôlé",
    ],
  },
  "Élévations frontales": {
    nom: "Élévations frontales",
    description:
      "Isolation des deltoïdes antérieurs. Levez l'haltère ou la barre devant vous.",
    musclesPrincipaux: ["Deltoïdes antérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Montez jusqu'à hauteur d'yeux",
      "Gardez les bras tendus",
      "Pas de balancement",
    ],
  },
  "Oiseau machine": {
    nom: "Oiseau à la machine (Pec deck inversé)",
    description:
      "Isolation des deltoïdes postérieurs à la machine. Écartez les poignées en arrière.",
    musclesPrincipaux: ["Deltoïdes postérieurs"],
    musclesSecondaires: ["Trapèzes"],
    conseils: [
      "Poitrine contre le coussin",
      "Coudes alignés avec les épaules",
      "Contractez 1 sec en arrière",
    ],
  },
  "Oiseau haltères": {
    nom: "Oiseau haltères",
    description:
      "Oiseau penché avec haltères pour les deltoïdes postérieurs. Crucial pour l'équilibre des épaules.",
    musclesPrincipaux: ["Deltoïdes postérieurs"],
    musclesSecondaires: ["Trapèzes", "Rhomboïdes"],
    conseils: [
      "Buste penché à 45°",
      "Coudes légèrement fléchis",
      "Ne balancez pas",
    ],
  },
  Oiseau: {
    nom: "Oiseau (Rear delt fly)",
    description:
      "Exercice pour les deltoïdes postérieurs, souvent négligés. Essentiel pour des épaules équilibrées.",
    musclesPrincipaux: ["Deltoïdes postérieurs"],
    musclesSecondaires: ["Trapèzes moyens"],
    conseils: ["Gardez le dos plat", "Montez les coudes", "Charges modérées"],
  },
  "Rowing menton": {
    nom: "Rowing menton (Upright row)",
    description:
      "Tirage vertical de la barre le long du corps. Cible les deltoïdes et trapèzes.",
    musclesPrincipaux: ["Deltoïdes", "Trapèzes"],
    musclesSecondaires: [],
    conseils: [
      "Prise largeur d'épaules",
      "Tirez les coudes hauts",
      "Attention aux épaules sensibles",
    ],
  },

  // BICEPS
  "Curl machine": {
    nom: "Curl biceps machine",
    description:
      "Curl guidé à la machine pour isolation des biceps. Parfait pour les débutants.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: ["Ajustez la hauteur", "Coudes fixes", "Amplitude complète"],
  },
  "Curl haltères": {
    nom: "Curl haltères",
    description:
      "Curl biceps classique avec haltères. Permet une amplitude naturelle et travail unilatéral.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: ["Avant-bras"],
    conseils: [
      "Coudes collés au corps",
      "Supination en montant",
      "Pas de balancement",
    ],
  },
  "Curl poulie": {
    nom: "Curl à la poulie",
    description:
      "Curl biceps à la poulie basse. Tension constante sur le muscle.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: ["Coudes fixes", "Tension continue", "Contractez en haut"],
  },
  "Curl barre EZ": {
    nom: "Curl barre EZ",
    description:
      "Curl avec barre coudée pour réduire le stress sur les poignets. Exercice de base pour les biceps.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: ["Avant-bras"],
    conseils: [
      "Coudes serrés",
      "Montée explosive",
      "Descente contrôlée 2-3 sec",
    ],
  },
  "Curl marteau": {
    nom: "Curl marteau",
    description:
      "Curl avec prise neutre (paumes face à face). Cible le brachial et le brachio-radial.",
    musclesPrincipaux: ["Biceps", "Brachial", "Avant-bras"],
    musclesSecondaires: [],
    conseils: [
      "Prise neutre (marteau)",
      "Coudes fixes",
      "Bon pour l'épaisseur du bras",
    ],
  },
  "Curl barre": {
    nom: "Curl barre droite",
    description:
      "Curl classique à la barre droite. Exercice de base pour la masse des biceps.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: ["Avant-bras"],
    conseils: [
      "Prise largeur d'épaules",
      "Pas de balancement",
      "Contraction maximale en haut",
    ],
  },
  "Curl incliné": {
    nom: "Curl incliné haltères",
    description:
      "Curl sur banc incliné pour étirer au maximum les biceps. Excellent pour le pic du biceps.",
    musclesPrincipaux: ["Biceps (longue portion)"],
    musclesSecondaires: [],
    conseils: ["Banc à 45°", "Bras bien tendus en bas", "Montée supination"],
  },
  "Curl concentration": {
    nom: "Curl concentration",
    description:
      "Curl unilatéral assis, coude en appui sur la cuisse. Isolation maximale du biceps.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: [
      "Coude stable sur la cuisse",
      "Supination maximale",
      "Contraction pic",
    ],
  },

  // TRICEPS
  "Extension poulie corde": {
    nom: "Extension triceps poulie corde",
    description:
      "Extension des triceps à la poulie haute avec corde. Excellent pour la définition.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: [
      "Coudes fixes près du corps",
      "Écartez la corde en bas",
      "Contractez 1 sec",
    ],
  },
  "Extension poulie barre": {
    nom: "Extension triceps poulie barre",
    description:
      "Extension triceps à la poulie avec barre droite ou EZ. Charge lourde possible.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: ["Coudes serrés", "Tendez complètement", "Contrôlez la remontée"],
  },
  "Extension poulie": {
    nom: "Extension triceps à la poulie",
    description:
      "Extension des triceps à la poulie haute. Exercice d'isolation efficace.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: [
      "Gardez les coudes fixes",
      "Extension complète",
      "Tension constante",
    ],
  },
  "Dips assistés": {
    nom: "Dips assistés",
    description:
      "Dips avec assistance machine pour apprendre le mouvement. Excellent pour triceps et pectoraux.",
    musclesPrincipaux: ["Triceps", "Pectoraux"],
    musclesSecondaires: ["Deltoïdes"],
    conseils: [
      "Buste droit pour cibler triceps",
      "Descendez jusqu'à 90°",
      "Réduisez l'assistance progressivement",
    ],
  },
  Dips: {
    nom: "Dips",
    description:
      "Dips au poids du corps. Exercice roi pour les triceps et pectoraux inférieurs.",
    musclesPrincipaux: ["Triceps", "Pectoraux inférieurs"],
    musclesSecondaires: ["Deltoïdes antérieurs"],
    conseils: [
      "Buste droit = triceps, penché = pecs",
      "Coudes près du corps",
      "Descendez contrôlé",
    ],
  },
  "Barre au front haltères": {
    nom: "Barre au front haltères",
    description:
      "Extension triceps allongé avec haltères. Cible la longue portion du triceps.",
    musclesPrincipaux: ["Triceps (longue portion)"],
    musclesSecondaires: [],
    conseils: [
      "Coudes fixes pointés vers le plafond",
      "Descendez vers le front/tempes",
      "Charges modérées",
    ],
  },
  "Développé serré": {
    nom: "Développé couché prise serrée",
    description:
      "Développé couché avec prise rapprochée pour cibler les triceps. Bon exercice de force.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: ["Pectoraux", "Deltoïdes"],
    conseils: [
      "Mains largeur d'épaules",
      "Coudes près du corps",
      "Descendez jusqu'à la poitrine",
    ],
  },
  "Extension barre au front": {
    nom: "Extension barre au front (Skullcrusher)",
    description:
      "Extension triceps allongé avec barre. Un des meilleurs exercices pour la masse des triceps.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: [
      "Coudes fixes",
      "Descendez vers le front",
      "Barre EZ recommandée",
    ],
  },

  // ─── PECTORAUX (nouveaux) ───────────────────────────────────────────────────
  "Développé décliné machine": {
    nom: "Développé décliné machine",
    description:
      "Développé couché sur banc décliné à la machine. Cible les pectoraux inférieurs avec un mouvement guidé et sécurisé.",
    musclesPrincipaux: ["Pectoraux inférieurs"],
    musclesSecondaires: ["Triceps", "Deltoïdes antérieurs"],
    conseils: [
      "Ajustez la hauteur du siège",
      "Gardez les coudes à 75° du corps",
      "Contrôlez la descente",
    ],
  },
  "Pompes inclinées": {
    nom: "Pompes inclinées",
    description:
      "Pompes mains surélevées sur un banc. Cible les pectoraux inférieurs et est plus accessible que les pompes classiques.",
    musclesPrincipaux: ["Pectoraux inférieurs"],
    musclesSecondaires: ["Triceps", "Core"],
    conseils: [
      "Corps aligné tête-talons",
      "Descendez jusqu'au banc",
      "Coudes à 45° du corps",
    ],
  },
  "Écartés poulie basse": {
    nom: "Écartés poulie basse (Cable fly)",
    description:
      "Écartés à la poulie basse pour cibler le haut des pectoraux avec une tension constante du bas vers le haut.",
    musclesPrincipaux: ["Pectoraux supérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Légère flexion des coudes",
      "Rejoignez les mains devant vous",
      "Contrôlez la descente",
    ],
  },
  "Développé décliné haltères": {
    nom: "Développé décliné haltères",
    description:
      "Développé sur banc décliné avec haltères, ciblant les pectoraux inférieurs avec une amplitude naturelle.",
    musclesPrincipaux: ["Pectoraux inférieurs"],
    musclesSecondaires: ["Triceps"],
    conseils: [
      "Sanglezles pieds au banc",
      "Descendez les haltères en contrôle",
      "Rapprochez en haut du mouvement",
    ],
  },
  "Écartés poulie": {
    nom: "Écartés à la poulie (Cable crossover)",
    description:
      "Écartés avec câbles pour une tension constante sur les pectoraux tout au long du mouvement.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: [],
    conseils: [
      "Légère flexion des coudes",
      "Croisez les mains devant vous",
      "Visualisez le contraction du sternum",
    ],
  },
  "Dips buste penché": {
    nom: "Dips buste penché (pectoraux)",
    description:
      "Dips avec le buste incliné en avant pour cibler prioritairement les pectoraux plutôt que les triceps.",
    musclesPrincipaux: ["Pectoraux inférieurs"],
    musclesSecondaires: ["Triceps", "Deltoïdes"],
    conseils: [
      "Penchez le buste à 30-45°",
      "Descendez jusqu'à 90° aux coudes",
      "Coudes légèrement écartés",
    ],
  },
  "Développé haltères": {
    nom: "Développé couché haltères",
    description:
      "Développé couché classique avec haltères permettant une amplitude plus grande et une meilleure individualisation des bras.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: ["Triceps", "Deltoïdes antérieurs"],
    conseils: [
      "Descendez les coudes sous le banc",
      "Rejoignez les haltères en haut",
      "Amplitude complète",
    ],
  },
  "Écartés inclinés haltères": {
    nom: "Écartés inclinés haltères",
    description:
      "Écartés sur banc incliné avec haltères pour cibler le haut des pectoraux avec un étirement maximal.",
    musclesPrincipaux: ["Pectoraux supérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Banc incliné à 30-45°",
      "Amplitude complète",
      "Charges modérées pour protéger les épaules",
    ],
  },
  "Écartés poulie croisée": {
    nom: "Écartés poulie croisée (Cable crossover)",
    description:
      "Exercice d'isolation des pectoraux avec câbles croisés. Excellent pour la définition et la contraction maximale.",
    musclesPrincipaux: ["Pectoraux"],
    musclesSecondaires: [],
    conseils: [
      "Croisez légèrement les mains",
      "Prise légèrement neutre",
      "Contraction maximale à la fermeture",
    ],
  },
  "Développé décliné barre": {
    nom: "Développé décliné barre",
    description:
      "Développé couché avec barre sur banc décliné. Exercice de force pour les pectoraux inférieurs.",
    musclesPrincipaux: ["Pectoraux inférieurs"],
    musclesSecondaires: ["Triceps"],
    conseils: [
      "Pieds bien ancrés",
      "Barre descend vers le bas du sternum",
      "Spotter recommandé",
    ],
  },

  // ─── DOS (nouveaux) ────────────────────────────────────────────────────────
  "Tirage vertical prise serrée": {
    nom: "Tirage vertical prise serrée",
    description:
      "Tirage à la poulie haute avec prise serrée et neutre. Cible davantage la partie basse du grand dorsal.",
    musclesPrincipaux: ["Grand dorsal (bas)"],
    musclesSecondaires: ["Biceps", "Rhomboïdes"],
    conseils: [
      "Tirez jusqu'au sternum",
      "Gardez le buste droit ou légèrement incliné",
      "Contractez le dos en bas",
    ],
  },
  "Tirage nuque machine": {
    nom: "Tirage nuque à la machine",
    description:
      "Variante du tirage vertical où la barre passe derrière la nuque. Nécessite une bonne mobilité.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Trapèzes", "Biceps"],
    conseils: [
      "Nécessite une bonne mobilité d'épaules",
      "Réservé aux pratiquants expérimentés",
      "Amplitude controlée",
    ],
  },
  "Rowing poulie basse": {
    nom: "Rowing à la poulie basse",
    description:
      "Rowing assis à la poulie avec poignée neutre ou large. Travaille l'épaisseur du dos.",
    musclesPrincipaux: ["Rhomboïdes", "Grande dorsal"],
    musclesSecondaires: ["Biceps", "Trapèzes"],
    conseils: [
      "Dos droit tout au long du mouvement",
      "Tirez les coudes en arrière",
      "Serrez les omoplates à la fin",
    ],
  },
  "Face pull": {
    nom: "Face pull",
    description:
      "Tirage poulie haute vers le visage avec corde. Exercise clé pour la santé des épaules et les deltoïdes postérieurs.",
    musclesPrincipaux: ["Deltoïdes postérieurs", "Trapèzes"],
    musclesSecondaires: ["Rhomboïdes", "Rotateurs externes"],
    conseils: [
      "Tirez vers le nez ou le front",
      "Coudes hauts et écartés",
      "Contraction forte en fin de mouvement",
    ],
  },
  "Tirage vertical prise neutre": {
    nom: "Tirage vertical prise neutre",
    description:
      "Tirage à la poulie haute avec prise neutre (paumes face à face). Confortable pour les articulaires.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Biceps"],
    conseils: [
      "Tirez jusqu'au sternum",
      "Coudes descendent le long du corps",
      "Meilleure option si douleur aux épaules",
    ],
  },
  "Pull-over haltère": {
    nom: "Pull-over haltère",
    description:
      "Exercice sur banc avec un haltère tenu à deux mains. Étire et contracte le grand dorsal.",
    musclesPrincipaux: ["Grand dorsal"],
    musclesSecondaires: ["Pectoraux", "Triceps (longue portion)"],
    conseils: [
      "Gardez une légère flexion des coudes",
      "Amplitude maximale dans l'étirement",
      "Inspirez en descendant",
    ],
  },
  "Face pull lest": {
    nom: "Face pull lesté",
    description:
      "Version avancée du face pull avec charge plus importante pour renforcer les épaules postérieures.",
    musclesPrincipaux: ["Deltoïdes postérieurs", "Trapèzes"],
    musclesSecondaires: ["Rotateurs externes"],
    conseils: [
      "Coudes plus hauts que les épaules",
      "Rotation externe maximale",
      "Contrôle strict de la charge",
    ],
  },
  "Tractions prise serrée lestées": {
    nom: "Tractions prise serrée lestées",
    description:
      "Tractions avec prise rappochée et charge additionnelle. Cible le bas du grand dorsal.",
    musclesPrincipaux: ["Grand dorsal (bas)", "Biceps"],
    musclesSecondaires: ["Rhomboïdes"],
    conseils: [
      "Prise neutre ou supination",
      "Amplitude complète",
      "Utilisez une ceinture de lest",
    ],
  },
  "Rowing haltère lourd": {
    nom: "Rowing haltère lourd",
    description:
      "Rowing unilatéral avec haltère lourd pour l'épaisseur maximale du dos. Exercice de force.",
    musclesPrincipaux: ["Grand dorsal", "Trapèzes"],
    musclesSecondaires: ["Rhomboïdes", "Biceps"],
    conseils: [
      "Support solide (genou + main sur banc)",
      "Tirez le coude vers le plafond",
      "Ne tordez pas le buste",
    ],
  },

  // ─── JAMBES (nouveaux) ─────────────────────────────────────────────────────
  "Leg curl couché": {
    nom: "Leg curl couché",
    description:
      "Isolation des ischios-jambiers allongé sur le ventre à la machine. Version classique du leg curl.",
    musclesPrincipaux: ["Ischios-jambiers"],
    musclesSecondaires: [],
    conseils: [
      "Hanches bien plaquées",
      "Amplitude maximale",
      "Contractez en position haute",
    ],
  },
  "Leg curl assis": {
    nom: "Leg curl assis",
    description:
      "Isolation des ischios-jambiers en position assise. Offre une tension différente du leg curl couché.",
    musclesPrincipaux: ["Ischios-jambiers"],
    musclesSecondaires: [],
    conseils: [
      "Ajustez le coussin sur les chevilles",
      "Descendez complètement",
      "Pas de rebond",
    ],
  },
  "Fentes statiques": {
    nom: "Fentes statiques",
    description:
      "Fentes fixes (pas de marche). Un pied en avant, montées et descentes sur place. Excellent pour maîtriser le mouvement.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios"],
    conseils: [
      "Pied avant bien à plat",
      "Genou arrière frôle le sol",
      "Buste droit",
    ],
  },
  "Mollets assis machine": {
    nom: "Mollets assis machine",
    description:
      "Extension de chevilles en position assise. Cible particulièrement le soléaire, muscle profond du mollet.",
    musclesPrincipaux: ["Soléaire"],
    musclesSecondaires: ["Gastrocnémiens"],
    conseils: [
      "Paddings sur les genoux",
      "Amplitude maximale",
      "Tempo lent et contrôlé",
    ],
  },
  "Abducteurs machine": {
    nom: "Abducteurs machine",
    description:
      "Machine d'isolation pour les abducteurs (face externe des cuisses) et les fessiers moyens.",
    musclesPrincipaux: ["Abducteurs", "Fessiers moyens"],
    musclesSecondaires: [],
    conseils: [
      "Ajustez les coussins",
      "Ouvrez lentement",
      "Contractez en position ouverte",
    ],
  },
  "Deadlift roumain haltères": {
    nom: "Deadlift roumain haltères",
    description:
      "Variante du soulevé de terre roumain avec haltères. Plus accessible, permet une amplitude naturelle.",
    musclesPrincipaux: ["Ischios-jambiers", "Fessiers", "Lombaires"],
    musclesSecondaires: ["Trapèzes"],
    conseils: [
      "Dos plat impératif",
      "Haltères proches des jambes",
      "Poussez les hanches en arrière",
    ],
  },
  "Mollets presse": {
    nom: "Mollets à la presse",
    description:
      "Extension de chevilles en position couchée sur la presse à cuisses. Permet de charger lourd.",
    musclesPrincipaux: ["Gastrocnémiens"],
    musclesSecondaires: ["Soléaire"],
    conseils: [
      "Pieds en bord de plateau",
      "Amplitude maximale",
      "Ne verrouillez pas les genoux",
    ],
  },
  "Goblet squat": {
    nom: "Goblet Squat",
    description:
      "Squat avec un haltère tenu à deux mains contre la poitrine. Excellent pour la technique et la mobilité.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Core"],
    conseils: [
      "Haltère contre le sternum",
      "Coudes entre les genoux en bas",
      "Descendez profond",
    ],
  },
  "Squat bulgare": {
    nom: "Squat bulgare (Split squat)",
    description:
      "Squat unilatéral avec pied arrière surélevé sur un banc. Excellent pour les fessiers et l'équilibre.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios", "Core"],
    conseils: [
      "Pied arrière sur banc ou boite",
      "Genou avant ne dépasse pas les orteils",
      "Descente verticale",
    ],
  },
  "Fentes marchées lestées": {
    nom: "Fentes marchées lestées",
    description:
      "Fentes en marchant avec barre ou haltères lourds. Exercice de force et d'hypertrophie pour jambes et fessiers.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios", "Core"],
    conseils: [
      "Grands pas réguliers",
      "Buste droit",
      "Poussez par le talon de la jambe avant",
    ],
  },
  "Hip thrust barre": {
    nom: "Hip Thrust barre",
    description:
      "Poussée des hanches avec barre, dos sur banc. Exercice roi pour l'activation maximale des fessiers.",
    musclesPrincipaux: ["Fessiers"],
    musclesSecondaires: ["Ischios", "Quadriceps"],
    conseils: [
      "Omoplates sur le banc",
      "Protège-barre sur les hanches",
      "Contractez les fessiers en haut",
    ],
  },
  "Presse à cuisses inclinée": {
    nom: "Presse à cuisses inclinée",
    description:
      "Presse à 45° pour les quadriceps et fessiers. Placement des pieds variable pour cibler différents muscles.",
    musclesPrincipaux: ["Quadriceps", "Fessiers"],
    musclesSecondaires: ["Ischios"],
    conseils: [
      "Pieds hauts = fessiers, bas = quadriceps",
      "Descendez jusqu'à 90°",
      "Ne verrouillez pas les genoux",
    ],
  },

  // ─── ÉPAULES (nouveaux) ────────────────────────────────────────────────────
  "Élévations latérales poulie": {
    nom: "Élévations latérales à la poulie",
    description:
      "Élévations latérales avec câble. Offre une tension constante tout au long du mouvement, contrairement aux haltères.",
    musclesPrincipaux: ["Deltoïdes moyens"],
    musclesSecondaires: [],
    conseils: [
      "Câble passé devant ou derrière le corps",
      "Coude légèrement fléchi",
      "Montez jusqu'à hauteur d'épaule",
    ],
  },
  "Tirage menton poulie": {
    nom: "Tirage menton à la poulie",
    description:
      "Rowing vertical avec câble vers le visage. Cible les deltoïdes et trapèzes supérieurs.",
    musclesPrincipaux: ["Deltoïdes", "Trapèzes"],
    musclesSecondaires: [],
    conseils: [
      "Prise pas trop serrée",
      "Coudes hauts",
      "Attention si sensibilité aux épaules",
    ],
  },
  "Élévations frontales haltères": {
    nom: "Élévations frontales haltères",
    description:
      "Élévations frontales avec haltères pour cibler les deltoïdes antérieurs.",
    musclesPrincipaux: ["Deltoïdes antérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Montez jusqu'à hauteur des yeux",
      "Pas de balancement du buste",
      "Alterner ou simultané",
    ],
  },
  "Élévations frontales poulie": {
    nom: "Élévations frontales à la poulie",
    description:
      "Élévations frontales avec câble bas. Tension constante sur les deltoïdes antérieurs.",
    musclesPrincipaux: ["Deltoïdes antérieurs"],
    musclesSecondaires: [],
    conseils: [
      "Câble entre les jambes ou sur le côté",
      "Bras tendus",
      "Contrôlez la descente",
    ],
  },
  "Oiseau poulie": {
    nom: "Oiseau à la poulie (Rear delt cable fly)",
    description:
      "Oiseau réalisé avec les câbles croisés pour une tension constante sur les deltoïdes postérieurs.",
    musclesPrincipaux: ["Deltoïdes postérieurs"],
    musclesSecondaires: ["Trapèzes", "Rhomboïdes"],
    conseils: [
      "Câbles croisés à hauteur des yeux",
      "Légère flexion des coudes",
      "Tirez en arrière et en haut",
    ],
  },
  "Développé Arnold": {
    nom: "Développé Arnold",
    description:
      "Variante du développé épaules avec rotation des paumes. Cible les 3 faisceaux des deltoïdes.",
    musclesPrincipaux: ["Deltoïdes (tous faisceaux)"],
    musclesSecondaires: ["Triceps"],
    conseils: [
      "Rotation des paumes vers l'extérieur en montant",
      "Amplitude complète",
      "Contrôle du mouvement de rotation",
    ],
  },
  "Rowing menton haltères": {
    nom: "Rowing menton haltères",
    description:
      "Rowing vertical avec haltères. Cible les deltoïdes et trapèzes supérieurs.",
    musclesPrincipaux: ["Deltoïdes", "Trapèzes"],
    musclesSecondaires: [],
    conseils: [
      "Haltères proches du corps",
      "Coudes hauts et écartés",
      "Pas d'excès de charge",
    ],
  },
  "Développé Arnold lourd": {
    nom: "Développé Arnold lourd",
    description:
      "Version avancée du développé Arnold avec charges plus importantes pour une stimulation maximale.",
    musclesPrincipaux: ["Deltoïdes (tous faisceaux)"],
    musclesSecondaires: ["Triceps", "Core"],
    conseils: [
      "Bonne maîtrise du mouvement avant de charger",
      "Gainage strict",
      "Ne pas compromettre la rotation",
    ],
  },
  "Face pull câble": {
    nom: "Face pull câble",
    description:
      "Face pull réalisé avec câble et corde. Exercice incontournable pour la santé des épaules.",
    musclesPrincipaux: ["Deltoïdes postérieurs", "Rotateurs externes"],
    musclesSecondaires: ["Trapèzes", "Rhomboïdes"],
    conseils: [
      "Poulie à hauteur du visage",
      "Tirez vers le nez, coudes hauts",
      "Rotation externe en fin de mouvement",
    ],
  },
  "Élévations latérales lourdes": {
    nom: "Élévations latérales charges lourdes",
    description:
      "Élévations latérales avec charges importantes pour l'hypertrophie maximale des deltoïdes moyens.",
    musclesPrincipaux: ["Deltoïdes moyens"],
    musclesSecondaires: [],
    conseils: [
      "Légère triche acceptée sur les dernières reps",
      "Coudes légèrement fléchis",
      "Contrôle strict en descente",
    ],
  },
  "Rowing menton barre": {
    nom: "Rowing menton barre",
    description:
      "Rowing vertical avec barre. Version plus lourde du rowing menton, ciblant deltoïdes et trapèzes.",
    musclesPrincipaux: ["Deltoïdes", "Trapèzes supérieurs"],
    musclesSecondaires: ["Biceps"],
    conseils: [
      "Prise légèrement plus large que les épaules",
      "Coudes au-dessus des poignets",
      "Attention aux épaules sensibles",
    ],
  },

  // ─── BICEPS (nouveaux) ─────────────────────────────────────────────────────
  "Curl poulie basse": {
    nom: "Curl à la poulie basse",
    description:
      "Curl biceps avec câble bas. La tension constante toute au long du mouvement stimule différemment des haltères.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: [
      "Coudes fixes près du corps",
      "Supination en montant",
      "Contraction maximale en haut",
    ],
  },
  "Curl pupitre machine": {
    nom: "Curl pupitre machine",
    description:
      "Curl biceps sur pupitre à la machine. Isole parfaitement le biceps en évitant tout balancement.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: [
      "Coudes bien positionnés sur le coussin",
      "Amplitude complète",
      "Descente très contrôlée",
    ],
  },
  "Curl pupitre barre EZ": {
    nom: "Curl pupitre barre EZ",
    description:
      "Curl sur pupitre avec barre EZ. Isolation totale du biceps avec charges confortables.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: [
      "Prise en supination",
      "Ne décollez pas les coudes",
      "Descente lente et contrôlée",
    ],
  },
  "Curl incliné haltères": {
    nom: "Curl incliné haltères",
    description:
      "Curl sur banc incliné à 45°. L'étirement initial maximal cible la longue portion du biceps.",
    musclesPrincipaux: ["Biceps (longue portion)"],
    musclesSecondaires: [],
    conseils: [
      "Bras complètement étendus en bas",
      "Supination en montant",
      "Charges modérées",
    ],
  },
  "Curl marteau barre EZ": {
    nom: "Curl marteau barre EZ",
    description:
      "Curl marteau avec barre EZ en prise neutre. Cible le brachial et l'avant-bras.",
    musclesPrincipaux: ["Brachial", "Avant-bras"],
    musclesSecondaires: ["Biceps"],
    conseils: [
      "Prise neutre sur la barre EZ",
      "Coudes fixes",
      "Bon pour l'épaisseur du bras",
    ],
  },
  "Curl pupitre barre": {
    nom: "Curl pupitre barre",
    description:
      "Curl sur pupitre avec barre droite. Isolation maximale du biceps avec charges importantes.",
    musclesPrincipaux: ["Biceps"],
    musclesSecondaires: [],
    conseils: [
      "Supination max en haut",
      "Descente 3-4 secondes",
      "Coudes plaqués sur le coussin",
    ],
  },
  "Curl poulie haute": {
    nom: "Curl poulie haute",
    description:
      "Curl avec câble haut des deux bras simultanément. Cible le pic du biceps avec un étirement en position haute.",
    musclesPrincipaux: ["Biceps (courte portion)"],
    musclesSecondaires: [],
    conseils: [
      "Câbles à hauteur des oreilles",
      "Coudes fixes",
      "Contractez fort en fin de mouvement",
    ],
  },

  // ─── TRICEPS (nouveaux) ────────────────────────────────────────────────────
  "Kickback haltère": {
    nom: "Kickback haltère",
    description:
      "Extension triceps unilatérale penchée avec haltère. Cible la longue portion du triceps.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: [
      "Buste parallèle au sol",
      "Coude fixe et en extension complète",
      "Charges légères à modérées",
    ],
  },
  "Extension haltère au-dessus tête": {
    nom: "Extension haltère au-dessus de la tête",
    description:
      "Extension triceps avec un haltère tenu à deux mains, bras tendus au-dessus de la tête.",
    musclesPrincipaux: ["Triceps (longue portion)"],
    musclesSecondaires: [],
    conseils: [
      "Coudes pointés vers le plafond",
      "Amplitude maximale vers le bas",
      "Gainage du corps",
    ],
  },
  "Extension haltère derrière la tête": {
    nom: "Extension haltère derrière la tête",
    description:
      "Extension triceps avec un ou deux haltères derrière la nuque. Excellent pour la longue portion.",
    musclesPrincipaux: ["Triceps (longue portion)"],
    musclesSecondaires: [],
    conseils: [
      "Coudes près des oreilles",
      "Descendez pour un étirement maximal",
      "Contrôlez la remontée",
    ],
  },
  "Pushdown corde": {
    nom: "Pushdown corde",
    description:
      "Extension triceps à la poulie haute avec corde. La corde permet un écartement en fin de mouvement.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: [
      "Écartez la corde en bas",
      "Coudes fixes",
      "Tension maximale sous charge",
    ],
  },
  "Extension poulie haute barre": {
    nom: "Extension poulie haute barre",
    description:
      "Extension triceps face à la poulie haute avec barre EZ ou droite. Permet des charges lourdes.",
    musclesPrincipaux: ["Triceps"],
    musclesSecondaires: [],
    conseils: ["Coudes fixes", "Extension complète", "Pas de balancement"],
  },

  // ─── ABDOS (nouveaux) ──────────────────────────────────────────────────────
  "Crunch machine": {
    nom: "Crunch machine",
    description:
      "Crunch guidé à la machine. Permet d'ajouter de la résistance aux abdominaux de manière sécurisée.",
    musclesPrincipaux: ["Abdominaux"],
    musclesSecondaires: [],
    conseils: [
      "Ajustez la hauteur du siège",
      "Contractez fort en bas du mouvement",
      "Contrôlez la remontée",
    ],
  },
  "Crunch guidé": {
    nom: "Crunch guidé",
    description:
      "Crunch sur machine guidée pour débutants. Ensures un bon alignement et une isolation abdominale.",
    musclesPrincipaux: ["Abdominaux"],
    musclesSecondaires: [],
    conseils: [
      "Mains derrière la tête sans tirer",
      "Montez le buste, pas la tête",
      "Expirez en contractant",
    ],
  },
  "Relevé de jambes machine": {
    nom: "Relevé de jambes machine",
    description:
      "Relevé de jambes sur machine ou en suspension. Cible le bas des abdominaux et le psoas.",
    musclesPrincipaux: ["Abdominaux bas", "Psoas"],
    musclesSecondaires: [],
    conseils: [
      "Dos bien appuyé",
      "Remontez les genoux vers la poitrine",
      "Contrôlez la descente",
    ],
  },
  "Crunch poulie haute": {
    nom: "Crunch poulie haute",
    description:
      "Crunch à genoux avec câble haut. Permet une grande résistance sur les abdominaux.",
    musclesPrincipaux: ["Abdominaux"],
    musclesSecondaires: [],
    conseils: [
      "Tirez avec les abdos, pas les bras",
      "Descendez le buste vers les genoux",
      "Contraction maximale en bas",
    ],
  },
  "Gainage latéral": {
    nom: "Gainage latéral",
    description:
      "Planche latérale sur le côté. Renforce les obliques et stabilisateurs du tronc.",
    musclesPrincipaux: ["Obliques", "Core"],
    musclesSecondaires: ["Fessiers"],
    conseils: [
      "Corps aligné de la tête aux pieds",
      "Hanche ne descend pas",
      "Respiration régulière",
    ],
  },
  Crunch: {
    nom: "Crunch",
    description:
      "Exercice abdominal de base. Allongé, remontez les épaules du sol en contractant les abdos.",
    musclesPrincipaux: ["Abdominaux"],
    musclesSecondaires: [],
    conseils: [
      "Mains derrière la nuque sans tirer",
      "Regard vers le plafond",
      "Expirez en montant",
    ],
  },
  "Crunch inversé": {
    nom: "Crunch inversé",
    description:
      "Crunch avec les jambes qui montent plutôt que le buste. Cible le bas des abdominaux.",
    musclesPrincipaux: ["Abdominaux bas"],
    musclesSecondaires: [],
    conseils: [
      "Mains sous les fesses pour soutien",
      "Remontez le bassin vers le plafond",
      "Pas d'élan",
    ],
  },
  "Wheel rollout": {
    nom: "Wheel rollout (Roue abdos)",
    description:
      "Extension avec roue abdominale. Un des exercices les plus exigeants pour le core.",
    musclesPrincipaux: ["Abdominaux", "Core"],
    musclesSecondaires: ["Lombaires", "Deltoïdes"],
    conseils: [
      "Commencez en position courte",
      "Gardez le dos plat",
      "Progressez lentement",
    ],
  },
  "Mountain climbers": {
    nom: "Mountain climbers",
    description:
      "Exercice dynamique en position de planche : alternez les genoux vers la poitrine. Cardio et abdos.",
    musclesPrincipaux: ["Abdominaux", "Core"],
    musclesSecondaires: ["Fléchisseurs de hanche", "Épaules"],
    conseils: [
      "Hanches stables — ne pas les lever",
      "Rythme élevé pour la cardio",
      "Corps gainé",
    ],
  },
  "Toes to bar": {
    nom: "Toes to bar",
    description:
      "Exercice en suspension à la barre : remontez les pieds jusqu'à toucher la barre. Très exigeant.",
    musclesPrincipaux: ["Abdominaux", "Psoas"],
    musclesSecondaires: ["Avant-bras", "Grand dorsal"],
    conseils: [
      "Prise ferme à la barre",
      "Utilisez le momentum des hanches",
      "Contrôlez la descente",
    ],
  },
  "Crunch décliné lesté": {
    nom: "Crunch décliné lesté",
    description:
      "Crunch sur banc décliné avec disque de poids pour résistance maximale sur les abdos.",
    musclesPrincipaux: ["Abdominaux"],
    musclesSecondaires: [],
    conseils: [
      "Tenez le disque contre la poitrine ou derrière la tête",
      "Montée explosive",
      "Descente contrôlée",
    ],
  },
  "Russian twist lesté": {
    nom: "Russian twist lesté",
    description:
      "Russian twist avec disque ou médecine-ball. Travaille les obliques avec résistance.",
    musclesPrincipaux: ["Obliques"],
    musclesSecondaires: ["Abdominaux"],
    conseils: [
      "Talons légèrement soulevés",
      "Amplitude maximale de rotation",
      "Contrôle du mouvement",
    ],
  },
  "L-sit": {
    nom: "L-sit",
    description:
      "Maintien en suspension avec les jambes tendues horizontalement. Exercice de force extrême pour le core.",
    musclesPrincipaux: ["Abdominaux", "Fléchisseurs de hanche"],
    musclesSecondaires: ["Triceps", "Grand dorsal"],
    conseils: [
      "Bras tendus, épaules basses",
      "Jambes parallèles au sol",
      "Progressez d'abord avec genoux fléchis",
    ],
  },
};
