// utils/exercices.ts

import { ExercicesParGroupe, Niveau } from "./types";

export const exercicesParNiveau: Record<Niveau, ExercicesParGroupe> = {
  debutant: {
    pectoraux: [
      "Développé couché machine",
      "Développé incliné haltères",
      "Écartés machine",
      "Pompes",
    ],
    dos: [
      "Tirage vertical prise large",
      "Rowing machine",
      "Tirage horizontal",
      "Pull-over poulie",
    ],
    jambes: [
      "Presse à cuisses",
      "Leg extension",
      "Leg curl",
      "Fentes guidées",
      "Mollets machine",
    ],
    epaules: [
      "Développé machine",
      "Élévations latérales haltères",
      "Élévations frontales",
      "Oiseau machine",
    ],
    biceps: ["Curl machine", "Curl haltères", "Curl poulie"],
    triceps: [
      "Extension poulie corde",
      "Extension poulie barre",
      "Dips assistés",
    ],
  },
  intermediaire: {
    pectoraux: [
      "Développé couché barre",
      "Développé incliné haltères",
      "Écartés haltères",
      "Pompes lestées",
    ],
    dos: [
      "Tractions assistées",
      "Rowing barre",
      "Tirage vertical",
      "Rowing haltère",
    ],
    jambes: [
      "Squat barre guidée",
      "Presse à cuisses",
      "Fentes haltères",
      "Leg curl",
      "Mollets debout",
    ],
    epaules: [
      "Développé militaire haltères",
      "Élévations latérales",
      "Oiseau haltères",
      "Développé nuque",
    ],
    biceps: ["Curl barre EZ", "Curl haltères", "Curl marteau"],
    triceps: ["Dips", "Extension poulie", "Barre au front haltères"],
  },
  avance: {
    pectoraux: [
      "Développé couché barre",
      "Développé incliné barre",
      "Écartés inclinés",
      "Dips lestés",
    ],
    dos: [
      "Tractions lestées",
      "Rowing barre",
      "Deadlift roumain",
      "Rowing T-bar",
    ],
    jambes: [
      "Squat libre",
      "Front squat",
      "Fentes marchées",
      "Soulevé de terre",
      "Mollets debout lourd",
    ],
    epaules: [
      "Développé militaire barre",
      "Élévations latérales",
      "Oiseau",
      "Rowing menton",
    ],
    biceps: ["Curl barre", "Curl incliné", "Curl concentration"],
    triceps: ["Dips lestés", "Développé serré", "Extension barre au front"],
  },
};
