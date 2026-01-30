import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import type { Programme } from "../types";

const getNiveauLabel = (niveau: string) => {
  const labels: Record<string, string> = {
    debutant: "Débutant",
    intermediaire: "Intermédiaire",
    avance: "Avancé",
  };
  return labels[niveau] || niveau;
};

const getObjectifLabel = (objectif: string) => {
  const labels: Record<string, string> = {
    muscle: "Prise de muscle",
    force: "Gain de force",
    perte: "Perte de poids",
  };
  return labels[objectif] || objectif;
};

export async function generatePDF(programme: Programme) {
  const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Helvetica', 'Arial', sans-serif;
      background: #0D0D0D;
      color: #FFFFFF;
      padding: 40px 30px;
    }
    
    .header {
      text-align: center;
      margin-bottom: 40px;
      border-bottom: 4px solid #D4FF00;
      padding-bottom: 20px;
    }
    
    .logo {
      font-size: 36px;
      font-weight: bold;
      letter-spacing: 2px;
      color: #D4FF00;
      margin-bottom: 10px;
    }
    
    .subtitle {
      font-size: 14px;
      color: #B0B0B0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .info-section {
      background: #1A1A1A;
      border: 2px solid #2A2A2A;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 30px;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
    }
    
    .info-item {
      text-align: center;
    }
    
    .info-label {
      font-size: 11px;
      color: #707070;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 5px;
    }
    
    .info-value {
      font-size: 16px;
      font-weight: bold;
      color: #D4FF00;
    }
    
    .seance {
      background: #1A1A1A;
      border: 2px solid #2A2A2A;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      page-break-inside: avoid;
    }
    
    .seance-title {
      font-size: 20px;
      font-weight: bold;
      color: #D4FF00;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 15px;
      border-bottom: 2px solid #2A2A2A;
      padding-bottom: 10px;
    }
    
    .exercice {
      padding: 12px 0;
      border-bottom: 1px solid #252525;
    }
    
    .exercice:last-child {
      border-bottom: none;
    }
    
    .exercice-nom {
      font-size: 15px;
      font-weight: 600;
      color: #FFFFFF;
      margin-bottom: 4px;
    }
    
    .exercice-details {
      font-size: 13px;
      color: #B0B0B0;
      margin-bottom: 2px;
    }
    
    .exercice-repos {
      font-size: 12px;
      color: #707070;
    }
    
    .footer {
      margin-top: 40px;
      text-align: center;
      padding-top: 20px;
      border-top: 2px solid #2A2A2A;
    }
    
    .footer-text {
      font-size: 11px;
      color: #707070;
    }
    
    .powered-by {
      font-size: 12px;
      color: #D4FF00;
      font-weight: bold;
      margin-top: 5px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">💪 ALGOFIT</div>
    <div class="subtitle">Programme d'entraînement personnalisé</div>
  </div>
  
  <div class="info-section">
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Niveau</div>
        <div class="info-value">${getNiveauLabel(programme.niveau)}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Fréquence</div>
        <div class="info-value">${programme.jours} jours/semaine</div>
      </div>
      <div class="info-item">
        <div class="info-label">Objectif</div>
        <div class="info-value">${getObjectifLabel(programme.objectif)}</div>
      </div>
    </div>
  </div>
  
  ${programme.programme
      .map(
        (seance) => `
    <div class="seance">
      <div class="seance-title">${seance.jour}</div>
      ${seance.exercices
            .map(
              (exercice) => `
        <div class="exercice">
          <div class="exercice-nom">${exercice.nom}</div>
          <div class="exercice-details">${exercice.series} séries × ${exercice.reps} reps</div>
          <div class="exercice-repos">Repos : ${exercice.repos}</div>
        </div>
      `,
            )
            .join("")}
    </div>
  `,
      )
      .join("")}
  
  <div class="footer">
    <div class="footer-text">Généré le ${new Date().toLocaleDateString("fr-FR")}</div>
    <div class="powered-by">ALGOFIT - Workout Generator</div>
  </div>
</body>
</html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({ html });
    return uri;
  } catch (error) {
    console.error("Erreur génération PDF:", error);
    throw error;
  }
}

export async function exportPDF(programme: Programme) {
  try {
    const pdfUri = await generatePDF(programme);

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(pdfUri, {
        mimeType: "application/pdf",
        dialogTitle: "Partager mon programme",
        UTI: "com.adobe.pdf",
      });
    } else {
      alert("Le partage n'est pas disponible sur cet appareil");
    }
  } catch (error) {
    console.error("Erreur export PDF:", error);
    alert("Erreur lors de l'export du PDF");
  }
}
