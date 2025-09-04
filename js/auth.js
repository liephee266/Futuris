// Gestion de l'authentification utilisateur
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    // Initialisation
    init() {
        this.checkAuthStatus();
        this.setupEventListeners();
    }

    // Vérifier l'état d'authentification
    checkAuthStatus() {
        try {
            // Vérifier si l'utilisateur est déjà connecté
            const token = localStorage.getItem('futuris_token');
            const userData = localStorage.getItem('futuris_user');
            
            if (token && userData) {
                const user = JSON.parse(userData);
                this.currentUser = user;
                this.updateUIForLoggedInUser(user);
                return true;
            } else {
                this.updateUIForGuestUser();
                return false;
            }
        } catch (error) {
            console.error('Erreur de vérification d\'authentification:', error);
            this.updateUIForGuestUser();
            return false;
        }
    }

    // Connexion de l'utilisateur
    login(email, password, rememberMe = false) {
        try {
            // Récupérer les utilisateurs enregistrés
            const users = JSON.parse(localStorage.getItem('futuris_users') || '[]');
            const user = users.find(u => u.email === email);
            
            if (!user) {
                throw new Error('Utilisateur non trouvé');
            }
            
            // Vérifier le mot de passe
            if (user.password !== password) {
                throw new Error('Mot de passe incorrect');
            }
            
            // Créer un token d'authentification
            const token = this.generateToken();
            
            // Sauvegarder l'utilisateur connecté
            this.currentUser = user;
            localStorage.setItem('futuris_token', token);
            localStorage.setItem('futuris_user', JSON.stringify(user));
            
            // Sauvegarder "Se souvenir de moi"
            if (rememberMe) {
                localStorage.setItem('futuris_remember', 'true');
            }
            
            // Mettre à jour l'interface
            this.updateUIForLoggedInUser(user);
            
            // Enregistrer l'activité (si dataManager est disponible)
            if (typeof dataManager !== 'undefined' && dataManager) {
                dataManager.logActivity('Connexion', 'Connexion à votre compte');
            }
            
            // Rediriger vers l'accueil
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            
            return {
                success: true,
                user: user,
                token: token
            };
            
        } catch (error) {
            console.error('Erreur de connexion:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Création de compte
    register(firstName, lastName, email, password, confirmPassword) {
        try {
            // Validation
            if (password !== confirmPassword) {
                throw new Error('Les mots de passe ne correspondent pas');
            }
            
            if (password.length < 6) {
                throw new Error('Le mot de passe doit contenir au moins 6 caractères');
            }
            
            // Vérifier si l'email existe déjà
            const users = JSON.parse(localStorage.getItem('futuris_users') || '[]');
            if (users.some(u => u.email === email)) {
                throw new Error('Cet email est déjà utilisé');
            }
            
            // Créer le nouvel utilisateur
            const newUser = {
                id: Date.now(),
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password, // Dans la vraie vie : hashé
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            };
            
            // Ajouter à la liste des utilisateurs
            users.push(newUser);
            localStorage.setItem('futuris_users', JSON.stringify(users));
            
            // Enregistrer l'activité (si dataManager est disponible)
            if (typeof dataManager !== 'undefined' && dataManager) {
                dataManager.logActivity('Création de compte', 'Nouveau compte utilisateur créé');
            }
            
            return {
                success: true,
                user: newUser
            };
            
        } catch (error) {
            console.error('Erreur d\'inscription:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Déconnexion
    logout() {
        try {
            // Supprimer les données d'authentification
            localStorage.removeItem('futuris_token');
            localStorage.removeItem('futuris_user');
            
            this.currentUser = null;
            
            // Mettre à jour l'interface
            this.updateUIForGuestUser();
            
            // Enregistrer l'activité (si dataManager est disponible)
            if (typeof dataManager !== 'undefined' && dataManager) {
                dataManager.logActivity('Déconnexion', 'Déconnexion du compte utilisateur');
            }
            
            return {
                success: true
            };
            
        } catch (error) {
            console.error('Erreur de déconnexion:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Générer un token d'authentification
    generateToken() {
        return btoa(Math.random().toString(36).substring(2) + 
                   new Date().getTime().toString(36));
    }

    // Mettre à jour l'interface pour un utilisateur connecté
    updateUIForLoggedInUser(user) {
        // Mettre à jour le menu utilisateur dans la navigation
        const nav = document.querySelector('nav');
        if (nav) {
            const authLinks = nav.querySelector('.auth-links');
            if (authLinks) {
                authLinks.innerHTML = `
                    <div class="user-menu">
                        <div class="user-info" onclick="toggleUserMenu()">
                            👤 ${user.firstName}
                        </div>
                        <div class="user-dropdown" id="userDropdown">
                            <a href="profile.html">Mon Profil</a>
                            <a href="mes-resultats.html">Mes Résultats</a>
                            <a href="analysis.html">Nouvelle Analyse</a>
                            <hr>
                            <a href="logout.html">Déconnexion</a>
                        </div>
                    </div>
                `;
            }
        }
        
        // Afficher un message de bienvenue
        if (window.location.pathname.includes('index.html')) {
            showMessage('Bienvenue, ' + (user.firstName || 'Utilisateur') + ' !', 'success');
        }
    }

    // Mettre à jour l'interface pour un utilisateur invité
    updateUIForGuestUser() {
        // Mettre à jour le menu utilisateur dans la navigation
        const nav = document.querySelector('nav');
        if (nav) {
            const authLinks = nav.querySelector('.auth-links');
            if (authLinks) {
                authLinks.innerHTML = `
                    <a href="login.html">Connexion</a>
                    <a href="login.html#register">S'inscrire</a>
                `;
            }
        }
    }

    // Vérifier si l'utilisateur est connecté
    isAuthenticated() {
        return !!this.currentUser;
    }

    // Obtenir l'utilisateur courant
    getCurrentUser() {
        return this.currentUser;
    }

    // Configuration des écouteurs d'événements
    setupEventListeners() {
        // Fermer le menu utilisateur quand on clique ailleurs
        document.addEventListener('click', function(event) {
            const userMenu = document.querySelector('.user-menu');
            const userDropdown = document.getElementById('userDropdown');
            
            if (userMenu && !userMenu.contains(event.target)) {
                if (userDropdown) {
                    userDropdown.classList.remove('show');
                }
            }
        });
    }
}

// Instance globale
const authManager = new AuthManager();

// Fonctions globales pour l'interface utilisateur

// Navigation entre les tabs d'authentification
function switchAuthTab(tabName) {
    // Masquer tous les tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Désactiver tous les boutons
    document.querySelectorAll('.auth-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Activer le tab sélectionné
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Trouver le bouton cliqué et l'activer
    const buttons = document.querySelectorAll('.auth-tabs .tab-btn');
    for (let button of buttons) {
        if (button.textContent.toLowerCase().includes(tabName)) {
            button.classList.add('active');
            break;
        }
    }
}

// Connexion de l'utilisateur
function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    if (!email || !password) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    const result = authManager.login(email, password, rememberMe);
    
    if (result.success) {
        showMessage('Connexion réussie ! Redirection...', 'success');
    } else {
        showMessage(`Erreur: ${result.error}`, 'error');
    }
}

// Création de compte
function registerUser() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    if (!acceptTerms) {
        showMessage('Veuillez accepter les conditions d\'utilisation', 'error');
        return;
    }
    
    const result = authManager.register(firstName, lastName, email, password, confirmPassword);
    
    if (result.success) {
        showMessage('Compte créé avec succès ! Vous pouvez maintenant vous connecter.', 'success');
        // Basculer vers l'onglet de connexion
        setTimeout(() => {
            switchAuthTab('login');
        }, 2000);
    } else {
        showMessage(`Erreur: ${result.error}`, 'error');
    }
}

// Réinitialisation du mot de passe
function resetPassword() {
    const email = document.getElementById('forgotEmail').value;
    
    if (!email) {
        showMessage('Veuillez entrer votre email', 'error');
        return;
    }
    
    // Dans une vraie application, on enverrait un email
    showMessage('Un lien de réinitialisation a été envoyé à votre email', 'success');
    
    // Basculer vers l'onglet de connexion
    setTimeout(() => {
        switchAuthTab('login');
    }, 3000);
}

// Déconnexion de l'utilisateur
function logoutUser() {
    const result = authManager.logout();
    
    if (result.success) {
        showMessage('Déconnexion réussie. À bientôt !', 'success');
        // Rediriger vers la page de connexion
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    } else {
        showMessage(`Erreur: ${result.error}`, 'error');
    }
}

// Afficher les conditions d'utilisation
function showTerms() {
    alert('Conditions d\'utilisation de Futuris:\n\n' +
          '1. Respect de la vie privée\n' +
          '2. Utilisation personnelle uniquement\n' +
          '3. Conservation sécurisée des données\n' +
          '4. Respect des lois en vigueur\n\n' +
          'Pour plus d\'informations, contactez-nous.');
}

// Basculer le menu utilisateur
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Afficher un message
function showMessage(message, type) {
    // Vérifier si un message existe déjà et le supprimer
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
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
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Styles pour les notifications
function addNotificationStyles() {
    // Vérifier si les styles existent déjà
    if (document.getElementById('notification-styles')) {
        return;
    }
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .notification {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
    `;
    document.head.appendChild(style);
}

// Ajouter les styles au chargement
document.addEventListener('DOMContentLoaded', function() {
    addNotificationStyles();
    console.log('Module d\'authentification chargé');
});