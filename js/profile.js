// Structure de données pour le profil utilisateur
let userProfile = {
    personal: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        birthDate: '',
        city: '',
        bio: ''
    },
    preferences: {
        preferredLevel: '',
        preferredDomains: [],
        preferredLocation: '',
        careerGoals: '',
        notifications: false
    },
    security: {
        password: '', // Dans une vraie app, ce serait hashé
        lastPasswordChange: null
    },
    activity: [],
    createdAt: null,
    lastLogin: null
};

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    updateProfileHeader();
    loadActivityHistory();
});

// Charger le profil utilisateur
function loadUserProfile() {
    try {
        const savedProfile = localStorage.getItem('futuris_profile');
        if (savedProfile) {
            userProfile = JSON.parse(savedProfile);
        } else {
            // Initialiser avec la date de création
            userProfile.createdAt = new Date().toISOString();
            userProfile.lastLogin = new Date().toISOString();
            saveUserProfile();
        }
        
        // Mettre à jour la date de dernière connexion
        userProfile.lastLogin = new Date().toISOString();
        saveUserProfile();
        
        // Remplir les formulaires avec les données existantes
        fillPersonalForm();
        fillPreferencesForm();
        
    } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
        showMessage('Erreur lors du chargement du profil', 'error');
    }
}

// Sauvegarder le profil utilisateur
function saveUserProfile() {
    try {
        localStorage.setItem('futuris_profile', JSON.stringify(userProfile));
        updateProfileHeader();
        loadActivityHistory();
    } catch (error) {
        console.error('Erreur lors de la sauvegarde du profil:', error);
        showMessage('Erreur lors de la sauvegarde du profil', 'error');
    }
}

// Remplir le formulaire personnel
function fillPersonalForm() {
    document.getElementById('firstName').value = userProfile.personal.firstName || '';
    document.getElementById('lastName').value = userProfile.personal.lastName || '';
    document.getElementById('email').value = userProfile.personal.email || '';
    document.getElementById('phone').value = userProfile.personal.phone || '';
    document.getElementById('birthDate').value = userProfile.personal.birthDate || '';
    document.getElementById('city').value = userProfile.personal.city || '';
    document.getElementById('bio').value = userProfile.personal.bio || '';
    
    // Mettre à jour le nom dans l'en-tête
    const fullName = `${userProfile.personal.firstName || ''} ${userProfile.personal.lastName || ''}`.trim();
    document.getElementById('profileName').textContent = fullName || 'Profil Utilisateur';
}

// Remplir le formulaire des préférences
function fillPreferencesForm() {
    document.getElementById('preferredLevel').value = userProfile.preferences.preferredLevel || '';
    document.getElementById('preferredDomains').value = userProfile.preferences.preferredDomains.join(', ') || '';
    document.getElementById('preferredLocation').value = userProfile.preferences.preferredLocation || '';
    document.getElementById('careerGoals').value = userProfile.preferences.careerGoals || '';
    document.getElementById('notifications').checked = userProfile.preferences.notifications || false;
}

// Sauvegarder les informations personnelles
function savePersonalInfo() {
    try {
        userProfile.personal.firstName = document.getElementById('firstName').value;
        userProfile.personal.lastName = document.getElementById('lastName').value;
        userProfile.personal.email = document.getElementById('email').value;
        userProfile.personal.phone = document.getElementById('phone').value;
        userProfile.personal.birthDate = document.getElementById('birthDate').value;
        userProfile.personal.city = document.getElementById('city').value;
        userProfile.personal.bio = document.getElementById('bio').value;
        
        // Ajouter à l'historique
        addToActivity('Mise à jour des informations personnelles', 'Modification de vos données personnelles');
        
        saveUserProfile();
        showMessage('Informations enregistrées avec succès!', 'success');
        
        // Mettre à jour le nom dans l'en-tête
        const fullName = `${userProfile.personal.firstName || ''} ${userProfile.personal.lastName || ''}`.trim();
        document.getElementById('profileName').textContent = fullName || 'Profil Utilisateur';
        
    } catch (error) {
        console.error('Erreur lors de la sauvegarde des informations:', error);
        showMessage('Erreur lors de la sauvegarde', 'error');
    }
}

// Sauvegarder les préférences
function savePreferences() {
    try {
        userProfile.preferences.preferredLevel = document.getElementById('preferredLevel').value;
        userProfile.preferences.preferredDomains = document.getElementById('preferredDomains').value
            .split(',').map(d => d.trim()).filter(d => d);
        userProfile.preferences.preferredLocation = document.getElementById('preferredLocation').value;
        userProfile.preferences.careerGoals = document.getElementById('careerGoals').value;
        userProfile.preferences.notifications = document.getElementById('notifications').checked;
        
        // Ajouter à l'historique
        addToActivity('Mise à jour des préférences', 'Modification de vos préférences d\'orientation');
        
        saveUserProfile();
        showMessage('Préférences enregistrées avec succès!', 'success');
        
    } catch (error) {
        console.error('Erreur lors de la sauvegarde des préférences:', error);
        showMessage('Erreur lors de la sauvegarde', 'error');
    }
}

// Changer le mot de passe
function changePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation basique
    if (!currentPassword || !newPassword || !confirmPassword) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage('Les nouveaux mots de passe ne correspondent pas', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return;
    }
    
    // Dans une vraie application, on vérifierait le mot de passe actuel
    // Ici, on le simule
    userProfile.security.password = newPassword; // Dans la vraie vie, ce serait hashé
    userProfile.security.lastPasswordChange = new Date().toISOString();
    
    // Ajouter à l'historique
    addToActivity('Changement de mot de passe', 'Modification de votre mot de passe');
    
    saveUserProfile();
    
    // Réinitialiser les champs
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    
    showMessage('Mot de passe changé avec succès!', 'success');
}

// Ajouter une activité à l'historique
function addToActivity(title, description) {
    const activity = {
        id: Date.now(),
        title: title,
        description: description,
        timestamp: new Date().toISOString()
    };
    
    userProfile.activity.unshift(activity); // Ajouter au début
    
    // Limiter à 20 activités
    if (userProfile.activity.length > 20) {
        userProfile.activity = userProfile.activity.slice(0, 20);
    }
    
    saveUserProfile();
}

// Charger l'historique des activités
function loadActivityHistory() {
    const historyContainer = document.getElementById('activityHistory');
    
    if (!userProfile.activity || userProfile.activity.length === 0) {
        historyContainer.innerHTML = '<div class="no-activity">Aucune activité enregistrée</div>';
        return;
    }
    
    let html = '';
    userProfile.activity.forEach(activity => {
        const date = new Date(activity.timestamp);
        const formattedDate = date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        html += `
            <div class="activity-item">
                <div class="activity-date">${formattedDate}</div>
                <div class="activity-title">${activity.title}</div>
                <div class="activity-desc">${activity.description}</div>
            </div>
        `;
    });
    
    historyContainer.innerHTML = html;
}

// Mettre à jour l'en-tête du profil
function updateProfileHeader() {
    // Mettre à jour le nom
    const fullName = `${userProfile.personal.firstName || ''} ${userProfile.personal.lastName || ''}`.trim();
    document.getElementById('profileName').textContent = fullName || 'Profil Utilisateur';
    
    // Compter les analyses
    const analysisData = localStorage.getItem('futuris_analysis');
    document.getElementById('analysisCount').textContent = analysisData ? '1' : '0';
    
    // Compter les résultats sauvegardés (même logique)
    document.getElementById('savedResults').textContent = analysisData ? '1' : '0';
    
    // Dernière connexion
    if (userProfile.lastLogin) {
        const date = new Date(userProfile.lastLogin);
        const formattedDate = date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        document.getElementById('lastLogin').textContent = formattedDate;
    }
}

// Exporter les données
function exportData() {
    try {
        const dataStr = JSON.stringify(userProfile, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `futuris_profil_${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        addToActivity('Export des données', 'Export de vos données personnelles');
        showMessage('Données exportées avec succès!', 'success');
        
    } catch (error) {
        console.error('Erreur lors de l\'export:', error);
        showMessage('Erreur lors de l\'export des données', 'error');
    }
}

// Supprimer le compte
function deleteAccount() {
    if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
        try {
            localStorage.removeItem('futuris_profile');
            localStorage.removeItem('futuris_analysis');
            
            // Réinitialiser le profil
            userProfile = {
                personal: {
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    birthDate: '',
                    city: '',
                    bio: ''
                },
                preferences: {
                    preferredLevel: '',
                    preferredDomains: [],
                    preferredLocation: '',
                    careerGoals: '',
                    notifications: false
                },
                security: {
                    password: '',
                    lastPasswordChange: null
                },
                activity: [],
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            };
            
            // Réinitialiser les formulaires
            fillPersonalForm();
            fillPreferencesForm();
            
            showMessage('Compte supprimé avec succès', 'success');
            
        } catch (error) {
            console.error('Erreur lors de la suppression du compte:', error);
            showMessage('Erreur lors de la suppression du compte', 'error');
        }
    }
}

// Navigation entre les onglets
function switchTab(tabName) {
    // Masquer tous les onglets
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Désactiver tous les boutons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Activer l'onglet sélectionné
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

// Afficher un message
function showMessage(message, type) {
    // Créer un élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style de la notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Couleur selon le type
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    } else {
        notification.style.backgroundColor = '#3498db';
    }
    
    // Ajouter à la page
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Styles pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);