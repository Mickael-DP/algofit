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
};
