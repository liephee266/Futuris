// Données chargées depuis le fichier JSON
let etablissementsData = {
  "lycees": [
    {
      "id": 1,
      "nom": "Lycée Marien Ngouabi",
      "ville": "Brazzaville",
      "type": "Public",
      "series": ["A1", "A2", "C", "D", "E", "F1", "F2", "G1", "G2"],
      "contacts": {
        "telephone": "+242 23 456 789",
        "email": "lyceemarien@edu.cg"
      }
    },
    {
      "id": 2,
      "nom": "Lycée Jean Moulin",
      "ville": "Brazzaville",
      "type": "Public",
      "series": ["A1", "A2", "C", "D", "E", "F1", "F2", "G1", "G2"],
      "contacts": {
        "telephone": "+242 23 456 790",
        "email": "jeanmoulin@edu.cg"
      }
    },
    {
      "id": 3,
      "nom": "Lycée Saint-Exupéry",
      "ville": "Brazzaville",
      "type": "Privé",
      "series": ["A1", "A2", "C", "D"],
      "contacts": {
        "telephone": "+242 23 456 791",
        "email": "stexupery@lycee.cg"
      }
    },
    {
      "id": 4,
      "nom": "Lycée Technique de Pointe-Noire",
      "ville": "Pointe-Noire",
      "type": "Public",
      "series": ["C", "D", "F1", "F2", "G1", "G2"],
      "contacts": {
        "telephone": "+242 31 456 789",
        "email": "lt-pointenoire@edu.cg"
      }
    },
    {
      "id": 5,
      "nom": "Lycée de Dolisie",
      "ville": "Dolisie",
      "type": "Public",
      "series": ["A1", "A2", "C", "D"],
      "contacts": {
        "telephone": "+242 45 456 789",
        "email": "lyceedolisie@edu.cg"
      }
    },
    {
      "id": 6,
      "nom": "Lycée d'Owando",
      "ville": "Owando",
      "type": "Public",
      "series": ["A1", "A2", "C", "D"],
      "contacts": {
        "telephone": "+242 56 456 789",
        "email": "lyceeoando@edu.cg"
      }
    }
  ],
  "universites": [
    {
      "id": 1,
      "nom": "Université Marien Ngouabi",
      "ville": "Brazzaville",
      "type": "Public",
      "domaines": [
        {
          "nom": "Sciences et Techniques",
          "filieres": [
            {
              "nom": "Informatique",
              "debouches": ["Développeur informatique", "Administrateur système", "Chef de projet IT", "Analyste informatique"]
            },
            {
              "nom": "Mathématiques",
              "debouches": ["Enseignant", "Actuaire", "Analyste financier", "Ingénieur"]
            },
            {
              "nom": "Physique-Chimie",
              "debouches": ["Ingénieur", "Chercheur", "Technicien", "Professeur"]
            }
          ]
        },
        {
          "nom": "Médecine",
          "filieres": [
            {
              "nom": "Médecine Générale",
              "debouches": ["Médecin généraliste", "Médecin hospitalier", "Médecin libéral"]
            },
            {
              "nom": "Pharmacie",
              "debouches": ["Pharmacien", "Chimiste", "Responsable qualité"]
            }
          ]
        },
        {
          "nom": "Droit et Sciences Politiques",
          "filieres": [
            {
              "nom": "Droit",
              "debouches": ["Avocat", "Juge", "Notaire", "Conseiller juridique"]
            },
            {
              "nom": "Sciences Politiques",
              "debouches": ["Diplomate", "Administrateur", "Journaliste", "Chargé de mission"]
            }
          ]
        }
      ],
      "contacts": {
        "telephone": "+242 23 456 789",
        "email": "umngouabi@edu.cg",
        "site": "www.univ-marien-ngouabi.cg"
      }
    },
    {
      "id": 2,
      "nom": "Université de Pointe-Noire",
      "ville": "Pointe-Noire",
      "type": "Public",
      "domaines": [
        {
          "nom": "Économie et Gestion",
          "filieres": [
            {
              "nom": "Économie",
              "debouches": ["Économiste", "Analyste économique", "Chargé d'études", "Consultant"]
            },
            {
              "nom": "Gestion",
              "debouches": ["Gestionnaire", "Chef de projet", "Directeur", "Consultant"]
            }
          ]
        },
        {
          "nom": "Sciences Humaines et Sociales",
          "filieres": [
            {
              "nom": "Psychologie",
              "debouches": ["Psychologue", "Conseiller", "Psychothérapeute", "Chercheur"]
            },
            {
              "nom": "Sociologie",
              "debouches": ["Sociologue", "Chargé de mission", "Chercheur", "Journaliste"]
            }
          ]
        }
      ],
      "contacts": {
        "telephone": "+242 31 456 789",
        "email": "univ-pn@edu.cg",
        "site": "www.univ-pointenoire.cg"
      }
    },
    {
      "id": 3,
      "nom": "Institut Supérieur de Management",
      "ville": "Brazzaville",
      "type": "Privé",
      "domaines": [
        {
          "nom": "Management et Commerce",
          "filieres": [
            {
              "nom": "Management des Entreprises",
              "debouches": ["Directeur", "Chef de projet", "Consultant", "Entrepreneur"]
            },
            {
              "nom": "Commerce International",
              "debouches": ["Commercial", "Import-export", "Négociateur", "Responsable logistique"]
            }
          ]
        }
      ],
      "contacts": {
        "telephone": "+242 23 456 790",
        "email": "ism@institut.cg",
        "site": "www.ism.cg"
      }
    }
  ],
  "series": [
    {
      "code": "A1",
      "nom": "Série A1 - Lettres modernes",
      "matieres": ["Français", "Anglais", "Histoire-Géographie", "Philosophie"],
      "debouches": ["Journaliste", "Traducteur", "Écrivain", "Professeur", "Documentaliste"]
    },
    {
      "code": "A2",
      "nom": "Série A2 - Lettres classiques",
      "matieres": ["Français", "Latin", "Grec", "Histoire-Géographie"],
      "debouches": ["Professeur", "Traducteur", "Archéologue", "Historien"]
    },
    {
      "code": "C",
      "nom": "Série C - Mathématiques et Physique",
      "matieres": ["Mathématiques", "Physique-Chimie", "Français", "Anglais"],
      "debouches": ["Ingénieur", "Scientifique", "Professeur", "Technicien"]
    },
    {
      "code": "D",
      "nom": "Série D - Mathématiques et Sciences naturelles",
      "matieres": ["Mathématiques", "SVT", "Physique-Chimie", "Français"],
      "debouches": ["Médecin", "Pharmacien", "Biologiste", "Agronome"]
    },
    {
      "code": "E",
      "nom": "Série E - Mathématiques et Techniques",
      "matieres": ["Mathématiques", "Technique", "Français", "Physique"],
      "debouches": ["Technicien", "Ingénieur", "Mécanicien", "Électricien"]
    }
  ]
};

// Fonction pour obtenir les données
function getEtablissementsData() {
    return etablissementsData;
}