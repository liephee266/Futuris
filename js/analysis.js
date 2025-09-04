// Données pour l'analyse
const subjectCategories = {
    'sciences': ['Mathématiques', 'Physique', 'Chimie', 'SVT', 'Biologie', 'Informatique'],
    'lettres': ['Français', 'Anglais', 'Histoire', 'Géographie', 'Philosophie', 'Latin'],
    'techniques': ['Technique', 'Électricité', 'Mécanique', 'Électronique'],
    'economie': ['Économie', 'Gestion', 'Commerce', 'Comptabilité']
};

const careerPaths = {
    'ingénierie': {
        name: 'Ingénierie & Technologie',
        description: 'Développement, systèmes, recherche et innovation',
        subjects: ['Mathématiques', 'Physique', 'Informatique', 'Chimie'],
        debouches: ['Ingénieur', 'Développeur', 'Architecte', 'Technicien supérieur']
    },
    'sante': {
        name: 'Santé & Médecine',
        description: 'Soins, recherche médicale, pharmacie',
        subjects: ['SVT', 'Biologie', 'Chimie', 'Physique'],
        debouches: ['Médecin', 'Pharmacien', 'Infirmier', 'Kinésithérapeute']
    },
    'education': {
        name: 'Éducation & Enseignement',
        description: 'Pédagogie, recherche, formation',
        subjects: ['Français', 'Histoire', 'Philosophie', 'Mathématiques'],
        debouches: ['Professeur', 'Formateur', 'Chercheur', 'Documentaliste']
    },
    'business': {
        name: 'Affaires & Commerce',
        description: 'Gestion, entrepreneuriat, marketing',
        subjects: ['Économie', 'Gestion', 'Mathématiques', 'Anglais'],
        debouches: ['Directeur', 'Entrepreneur', 'Commercial', 'Consultant']
    },
    'arts': {
        name: 'Arts & Communication',
        description: 'Création, médias, communication',
        subjects: ['Français', 'Histoire', 'Anglais', 'Philosophie'],
        debouches: ['Journaliste', 'Designer', 'Artiste', 'Communicant']
    }
};

// État de l'analyse
let analysisState = {
    step: 1,
    userLevel: null,
    userName: '',
    subjects: [],
    averageGrade: 0,
    interests: [],
    careerGoals: '',
    preferredLocation: ''
};

// Navigation entre les étapes
function nextStep(step) {
    document.getElementById(`step${analysisState.step}`).classList.remove('active');
    analysisState.step = step;
    document.getElementById(`step${step}`).classList.add('active');
    
    // Si on passe à l'étape 2, charger les matières
    if (step === 2) {
        loadSubjectFields();
    }
}

function prevStep(step) {
    document.getElementById(`step${analysisState.step}`).classList.remove('active');
    analysisState.step = step;
    document.getElementById(`step${step}`).classList.add('active');
}

// Mettre à jour le formulaire selon le niveau
function updateFormByLevel() {
    const levelSelect = document.getElementById('userLevel');
    analysisState.userLevel = levelSelect.value;
}

// Charger les champs de matières
function loadSubjectFields() {
    const container = document.getElementById('subjectsContainer');
    container.innerHTML = '';
    
    // Matières par défaut selon le niveau
    let defaultSubjects = [];
    if (analysisState.userLevel === 'bepc') {
        defaultSubjects = ['Français', 'Mathématiques', 'Histoire-Géo', 'SVT', 'Physique-Chimie'];
    } else if (analysisState.userLevel === 'bac') {
        defaultSubjects = ['Français', 'Mathématiques', 'Histoire-Géo', 'Spécialité 1', 'Spécialité 2'];
    }
    
    defaultSubjects.forEach(subject => {
        addSubjectField(subject);
    });
    
    // Bouton pour ajouter des matières
    const addButton = document.createElement('button');
    addButton.className = 'add-subject-btn';
    addButton.textContent = '+ Ajouter une matière';
    addButton.onclick = function() { addSubjectField(); };
    container.appendChild(addButton);
}

// Ajouter un champ de matière
function addSubjectField(subjectName = '') {
    const container = document.getElementById('subjectsContainer');
    
    // Retirer le bouton d'ajout temporairement
    const addButton = container.querySelector('.add-subject-btn');
    if (addButton) container.removeChild(addButton);
    
    // Créer la ligne de matière
    const subjectRow = document.createElement('div');
    subjectRow.className = 'subject-row';
    subjectRow.innerHTML = `
        <input type="text" placeholder="Nom de la matière" value="${subjectName}">
        <input type="number" min="0" max="20" step="0.1" placeholder="Note /20">
        <button class="btn-small" onclick="removeSubjectField(this)">✕</button>
    `;
    
    container.appendChild(subjectRow);
    
    // Remettre le bouton d'ajout
    if (addButton) container.appendChild(addButton);
}

// Retirer un champ de matière
function removeSubjectField(button) {
    const row = button.parentElement;
    row.remove();
}

// Analyser le profil de l'utilisateur
function analyzeProfile() {
    // Collecter les données
    collectFormData();
    
    // Effectuer l'analyse
    const analysis = performAnalysis();
    
    // Afficher les résultats
    displayResults(analysis);
    
    // Passer à l'étape 4
    nextStep(4);
}

// Collecter les données du formulaire
function collectFormData() {
    analysisState.userName = document.getElementById('userName').value;
    
    // Collecter les matières et notes
    analysisState.subjects = [];
    const subjectRows = document.querySelectorAll('.subject-row');
    subjectRows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const subjectName = inputs[0].value;
        const grade = parseFloat(inputs[1].value);
        if (subjectName && !isNaN(grade)) {
            analysisState.subjects.push({ name: subjectName, grade: grade });
        }
    });
    
    // Moyenne générale
    const avgInput = document.getElementById('averageGrade');
    analysisState.averageGrade = parseFloat(avgInput.value) || 0;
    
    // Intérêts
    const interestsInput = document.getElementById('interests');
    analysisState.interests = interestsInput.value.split(',').map(i => i.trim()).filter(i => i);
    
    // Objectifs de carrière
    const careerInput = document.getElementById('careerGoals');
    analysisState.careerGoals = careerInput.value;
    
    // Lieu préféré
    const locationSelect = document.getElementById('preferredLocation');
    analysisState.preferredLocation = locationSelect.value;
}

// Effectuer l'analyse
function performAnalysis() {
    const subjects = analysisState.subjects;
    const interests = analysisState.interests;
    const averageGrade = analysisState.averageGrade;
    
    // Calculer les forces et faiblesses
    const strengths = [];
    const weaknesses = [];
    
    // Analyse des notes
    subjects.forEach(subject => {
        if (subject.grade >= 16) {
            strengths.push({
                type: 'excellence',
                subject: subject.name,
                grade: subject.grade,
                message: `Excellente performance en ${subject.name} (${subject.grade}/20)`
            });
        } else if (subject.grade >= 12) {
            strengths.push({
                type: 'bon',
                subject: subject.name,
                grade: subject.grade,
                message: `Bonne performance en ${subject.name} (${subject.grade}/20)`
            });
        } else if (subject.grade < 8) {
            weaknesses.push({
                type: 'difficulte',
                subject: subject.name,
                grade: subject.grade,
                message: `Difficulté en ${subject.name} (${subject.grade}/20) - Besoin de soutien`
            });
        }
    });
    
    // Identifier les catégories de matières
    const subjectCategoriesMap = {};
    subjects.forEach(subject => {
        for (const [category, subjectList] of Object.entries(subjectCategories)) {
            if (subjectList.some(s => subject.name.toLowerCase().includes(s.toLowerCase()))) {
                if (!subjectCategoriesMap[category]) subjectCategoriesMap[category] = [];
                subjectCategoriesMap[category].push(subject);
            }
        }
    });
    
    // Calculer les scores par catégorie
    const categoryScores = {};
    for (const [category, subjectList] of Object.entries(subjectCategoriesMap)) {
        const total = subjectList.reduce((sum, s) => sum + s.grade, 0);
        categoryScores[category] = total / subjectList.length;
    }
    
    // Identifier les orientations potentielles
    const recommendations = [];
    
    // Recommandations basées sur les forces
    for (const [category, score] of Object.entries(categoryScores)) {
        if (score >= 12) {
            const orientation = getOrientationByCategory(category, analysisState.userLevel);
            if (orientation) {
                recommendations.push({
                    category: category,
                    score: score,
                    orientation: orientation,
                    match: calculateMatchScore(category, interests)
                });
            }
        }
    }
    
    // Recommandations basées sur les intérêts
    const interestBasedRecommendations = getInterestBasedRecommendations(interests);
    interestBasedRecommendations.forEach(rec => {
        if (!recommendations.some(r => r.orientation.id === rec.orientation.id)) {
            recommendations.push(rec);
        }
    });
    
    // Trier par score de correspondance
    recommendations.sort((a, b) => b.match - a.match);
    
    // Chemins de carrière
    const careerPathsMatch = calculateCareerPathsMatch(interests, categoryScores);
    
    return {
        strengths: strengths,
        weaknesses: weaknesses,
        categoryScores: categoryScores,
        recommendations: recommendations,
        careerPaths: careerPathsMatch,
        overallPerformance: getPerformanceLevel(averageGrade)
    };
}

// Obtenir l'orientation par catégorie
function getOrientationByCategory(category, level) {
    const data = getEtablissementsData();
    
    if (level === 'bepc') {
        // Pour BEPC, recommander des séries
        const seriesMap = {
            'sciences': 'Série C ou D',
            'lettres': 'Série A1 ou A2',
            'techniques': 'Série E ou F',
            'economie': 'Série G'
        };
        
        return {
            id: category,
            name: seriesMap[category] || 'Série générale',
            type: 'serie',
            description: `Orientation vers la ${seriesMap[category]} basée sur vos compétences en ${category}`
        };
    } else {
        // Pour BAC, recommander des filières
        const filiereMap = {
            'sciences': 'Filières scientifiques',
            'lettres': 'Filières littéraires',
            'techniques': 'Filières techniques',
            'economie': 'Filières économiques'
        };
        
        return {
            id: category,
            name: filiereMap[category] || 'Filières générales',
            type: 'filiere',
            description: `Orientation vers les ${filiereMap[category]} basée sur vos compétences en ${category}`
        };
    }
}

// Calculer le score de correspondance
function calculateMatchScore(category, interests) {
    let score = 50; // Score de base
    
    // Score basé sur les intérêts
    const categoryInterests = {
        'sciences': ['technologie', 'science', 'recherche', 'informatique', 'ingénierie'],
        'lettres': ['littérature', 'écriture', 'histoire', 'philosophie', 'langues'],
        'techniques': ['technique', 'mécanique', 'électricité', 'pratique'],
        'economie': ['affaires', 'commerce', 'gestion', 'entrepreneuriat']
    };
    
    const relevantInterests = categoryInterests[category] || [];
    const matchedInterests = interests.filter(interest => 
        relevantInterests.some(ri => interest.toLowerCase().includes(ri))
    );
    
    score += matchedInterests.length * 15;
    
    return Math.min(score, 100);
}

// Recommandations basées sur les intérêts
function getInterestBasedRecommendations(interests) {
    const recommendations = [];
    
    for (const [pathId, path] of Object.entries(careerPaths)) {
        const matchedInterests = interests.filter(interest => 
            path.name.toLowerCase().includes(interest.toLowerCase()) ||
            path.description.toLowerCase().includes(interest.toLowerCase())
        );
        
        if (matchedInterests.length > 0) {
            recommendations.push({
                category: pathId,
                score: 0,
                orientation: {
                    id: pathId,
                    name: path.name,
                    type: 'carriere',
                    description: path.description
                },
                match: Math.min(matchedInterests.length * 20, 100)
            });
        }
    }
    
    return recommendations;
}

// Calculer les correspondances des chemins de carrière
function calculateCareerPathsMatch(interests, categoryScores) {
    const paths = [];
    
    for (const [pathId, path] of Object.entries(careerPaths)) {
        let score = 0;
        
        // Score basé sur les intérêts
        const matchedInterests = interests.filter(interest => 
            path.name.toLowerCase().includes(interest.toLowerCase()) ||
            path.description.toLowerCase().includes(interest.toLowerCase())
        );
        score += matchedInterests.length * 25;
        
        // Score basé sur les catégories de matières
        path.subjects.forEach(subject => {
            for (const [category, subjectList] of Object.entries(subjectCategories)) {
                if (subjectList.includes(subject) && categoryScores[category]) {
                    score += categoryScores[category] * 2;
                }
            }
        });
        
        paths.push({
            id: pathId,
            name: path.name,
            description: path.description,
            debouches: path.debouches,
            score: Math.min(score, 100)
        });
    }
    
    return paths.sort((a, b) => b.score - a.score);
}

// Obtenir le niveau de performance
function getPerformanceLevel(average) {
    if (average >= 16) return { level: 'excellent', label: 'Excellent', color: '#27ae60' };
    if (average >= 12) return { level: 'bon', label: 'Bon', color: '#3498db' };
    if (average >= 8) return { level: 'moyen', label: 'Moyen', color: '#f39c12' };
    return { level: 'difficile', label: 'Difficile', color: '#e74c3c' };
}

// Afficher les résultats
function displayResults(analysis) {
    const resultsContainer = document.getElementById('analysisResults');
    
    let html = `
        <div class="profile-summary">
            <h3>Résumé de votre profil</h3>
            <p><strong>Nom :</strong> ${analysisState.userName || 'Anonyme'}</p>
            <p><strong>Niveau :</strong> ${analysisState.userLevel === 'bepc' ? 'Après BEPC' : 'Après BAC'}</p>
            <p><strong>Moyenne générale :</strong> ${analysisState.averageGrade}/20 
                <span class="match-score" style="color: ${analysis.overallPerformance.color}">
                    (${analysis.overallPerformance.label})
                </span>
            </p>
        </div>
    `;
    
    // Forces
    if (analysis.strengths.length > 0) {
        html += `
            <div class="strengths-section">
                <h3>💪 Vos Points Forts</h3>
        `;
        analysis.strengths.forEach(strength => {
            html += `
                <div class="strength-item">
                    <p>${strength.message}</p>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    // Faiblesses
    if (analysis.weaknesses.length > 0) {
        html += `
            <div class="weaknesses-section">
                <h3>⚠️ Points à Améliorer</h3>
        `;
        analysis.weaknesses.forEach(weakness => {
            html += `
                <div class="weakness-item">
                    <p>${weakness.message}</p>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    // Recommandations
    if (analysis.recommendations.length > 0) {
        html += `
            <div class="recommendations-section">
                <h3>🎯 Nos Recommandations d'Orientation</h3>
        `;
        analysis.recommendations.forEach((rec, index) => {
            html += `
                <div class="recommendation-card">
                    <h4>${index + 1}. ${rec.orientation.name}</h4>
                    <p>${rec.orientation.description}</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${rec.match}%"></div>
                    </div>
                    <p>Correspondance: <span class="match-score">${Math.round(rec.match)}%</span></p>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    // Chemins de carrière
    if (analysis.careerPaths.length > 0) {
        html += `
            <div class="careers-section">
                <h3>💼 Chemins de Carrière Potentiels</h3>
                <div class="career-paths">
        `;
        analysis.careerPaths.slice(0, 4).forEach(path => {
            html += `
                <div class="career-path">
                    <h4>${path.name}</h4>
                    <p>${path.description}</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${path.score}%"></div>
                    </div>
                    <p>Adéquation: <span class="match-score">${Math.round(path.score)}%</span></p>
                    <small>${path.debouches.slice(0, 2).join(', ')}</small>
                </div>
            `;
        });
        html += `
                </div>
            </div>
        `;
    }
    
    // Recommandations finales
    html += `
        <div class="final-recommendations">
            <h3>📋 Recommandations Finales</h3>
            <div class="recommendation-card">
                <h4>Conseils pour votre orientation</h4>
                <ul>
                    <li>Continuez à développer vos compétences en ${analysis.strengths[0]?.subject || 'vos matières fortes'}</li>
                    <li>Travaillez sur ${analysis.weaknesses[0]?.subject || 'les matières qui vous posent difficulté'} avec un soutien personnalisé</li>
                    <li>Explorez les opportunités dans ${analysis.careerPaths[0]?.name || 'les domaines qui vous passionnent'}</li>
                    <li>Visitez les établissements recommandés pour une meilleure compréhension</li>
                </ul>
            </div>
        </div>
    `;
    
    resultsContainer.innerHTML = html;
}

// Recommencer l'analyse
function restartAnalysis() {
    analysisState = {
        step: 1,
        userLevel: null,
        userName: '',
        subjects: [],
        averageGrade: 0,
        interests: [],
        careerGoals: '',
        preferredLocation: ''
    };
    
    // Réinitialiser le formulaire
    document.getElementById('userLevel').value = '';
    document.getElementById('userName').value = '';
    document.getElementById('averageGrade').value = '';
    document.getElementById('interests').value = '';
    document.getElementById('careerGoals').value = '';
    document.getElementById('preferredLocation').value = '';
    
    // Retour à l'étape 1
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.getElementById('step1').classList.add('active');
}

// Enregistrer l'analyse
function saveAnalysis() {
    // Dans une vraie application, on enverrait les données à un serveur
    // Ici, on les stocke dans le localStorage pour démonstration
    const analysisData = {
        ...analysisState,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('futuris_analysis', JSON.stringify(analysisData));
    alert('Vos résultats ont été enregistrés ! Vous pouvez les retrouver plus tard.');
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log('Module d\'analyse chargé');
});