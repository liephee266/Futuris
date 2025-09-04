let chatState = {
    currentStep: 0,
    userType: null, // 'bepc' ou 'bac'
    userNotes: {},
    userInterests: [],
    isPremium: false
};

// Messages du chatbot
const botMessages = {
    welcome: "Bonjour ! Je suis Futuris, votre assistant d'orientation. Sur quel niveau d'étude souhaitez-vous être orienté ?\n\n1. BEPC (Orientation vers les lycées)\n2. BAC (Orientation vers les universités)",
    bepcQuestion: "Quel est votre niveau moyen en général ?\n\n1. Très bon (16-20)\n2. Bon (12-15)\n3. Moyen (8-11)\n4. Difficile (0-7)",
    bacQuestion: "Quel est votre niveau moyen en général ?\n\n1. Très bon (16-20)\n2. Bon (12-15)\n3. Moyen (8-11)\n4. Difficile (0-7)",
    subjectQuestion: "Quelles sont vos matières préférées ? (Séparez par des virgules)\nExemple: Mathématiques, Physique, Français",
    interestQuestion: "Quels sont vos centres d'intérêt professionnels ? (Séparez par des virgules)\nExemple: Technologie, Santé, Éducation, Commerce",
    finalRecommendation: "Voici mes recommandations personnalisées pour vous :"
};

// Démarrer le chat standard
function startStandardChat() {
    document.querySelector('.chatbot-options').style.display = 'none';
    document.getElementById('chatContainer').style.display = 'block';
    chatState.isPremium = false;
}

// Démarrer le chat premium
function startPremiumChat() {
    document.querySelector('.chatbot-options').style.display = 'none';
    document.getElementById('chatContainer').style.display = 'block';
    chatState.isPremium = true;
    addBotMessage("✨ Version Premium activée ! Je vais vous fournir une analyse plus approfondie avec des recommandations personnalisées.");
}

// Ajouter un message du bot
function addBotMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.innerHTML = message.replace(/\n/g, '<br>');
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Ajouter un message de l'utilisateur
function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.textContent = message;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Envoyer un message
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (message) {
        addUserMessage(message);
        userInput.value = '';
        processUserMessage(message);
    }
}

// Gérer la touche Entrée
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Traiter le message de l'utilisateur
function processUserMessage(message) {
    switch (chatState.currentStep) {
        case 0:
            if (message === '1') {
                chatState.userType = 'bepc';
                chatState.currentStep = 1;
                addBotMessage(botMessages.bepcQuestion);
            } else if (message === '2') {
                chatState.userType = 'bac';
                chatState.currentStep = 1;
                addBotMessage(botMessages.bacQuestion);
            } else {
                addBotMessage("Veuillez choisir 1 pour BEPC ou 2 pour BAC.");
            }
            break;
        case 1:
            // Traitement du niveau
            chatState.currentStep = 2;
            addBotMessage(botMessages.subjectQuestion);
            break;
        case 2:
            // Traitement des matières
            chatState.userInterests = message.split(',').map(item => item.trim());
            chatState.currentStep = 3;
            addBotMessage(botMessages.interestQuestion);
            break;
        case 3:
            // Traitement des intérêts
            chatState.userInterests = message.split(',').map(item => item.trim());
            chatState.currentStep = 4;
            provideRecommendations();
            break;
    }
}

// Fournir les recommandations
function provideRecommendations() {
    const data = getEtablissementsData();
    let recommendations = '';
    
    if (chatState.userType === 'bepc') {
        recommendations = "🎓 <strong>Recommandations pour le BEPC :</strong><br><br>";
        
        // Recommander des lycées basés sur les intérêts
        const recommendedLycees = data.lycees.slice(0, 3);
        recommendedLycees.forEach(lycee => {
            recommendations += `
                <div class="etablissement-card">
                    <h4>${lycee.nom}</h4>
                    <p><strong>Ville :</strong> ${lycee.ville}</p>
                    <p><strong>Type :</strong> ${lycee.type}</p>
                    <p><strong>Séries recommandées :</strong> ${lycee.series.slice(0, 3).join(', ')}</p>
                </div>
            `;
        });
    } else {
        recommendations = "🏛️ <strong>Recommandations pour le BAC :</strong><br><br>";
        
        // Recommander des universités basés sur les intérêts
        const recommendedUniversites = data.universites.slice(0, 2);
        recommendedUniversites.forEach(universite => {
            recommendations += `
                <div class="etablissement-card">
                    <h4>${universite.nom}</h4>
                    <p><strong>Ville :</strong> ${universite.ville}</p>
                    <p><strong>Type :</strong> ${universite.type}</p>
                    <p><strong>Domaines recommandés :</strong> ${universite.domaines.slice(0, 2).map(d => d.nom).join(', ')}</p>
                </div>
            `;
        });
    }
    
    // Ajouter les débouchés professionnels
    recommendations += "<br>💼 <strong>Débouchés professionnels potentiels :</strong><br>";
    const sampleCareers = ["Ingénieur", "Médecin", "Enseignant", "Entrepreneur", "Technicien"];
    recommendations += sampleCareers.map(career => `• ${career}`).join('<br>');
    
    if (chatState.isPremium) {
        recommendations += "<br><br>✨ <strong>Analyse Premium :</strong> Basé sur votre profil, vous avez un fort potentiel dans les domaines scientifiques. Nous recommandons particulièrement de considérer les filières d'ingénierie et de recherche.";
    }
    
    addBotMessage(recommendations);
    addBotMessage("Souhaitez-vous des informations supplémentaires ? Vous pouvez me poser des questions spécifiques sur les établissements ou les filières.");
}

// Initialiser le chat
document.addEventListener('DOMContentLoaded', function() {
    // Le chat est initialisé quand l'utilisateur clique sur une version
});