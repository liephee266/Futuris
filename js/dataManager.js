// Gestionnaire de données centralisé
class DataManager {
    constructor() {
        this.storage = futurisStorage;
        this.data = {
            profile: null,
            analysis: null,
            savedResults: [],
            preferences: null,
            activityLog: []
        };
        this.init();
    }

    // Initialisation
    init() {
        this.loadData();
        this.setupAutoSave();
    }

    // Charger toutes les données
    loadData() {
        try {
            const loadedData = this.storage.loadAllData();
            if (loadedData) {
                this.data = { ...this.data, ...loadedData };
                console.log('Données chargées avec succès');
            } else {
                // Initialiser avec des données par défaut
                this.initializeDefaultData();
            }
        } catch (error) {
            console.error('Erreur de chargement des données:', error);
            this.initializeDefaultData();
        }
    }

    // Initialiser avec des données par défaut
    initializeDefaultData() {
        this.data = {
            profile: {
                personal: {
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    birthDate: '',
                    city: '',
                    bio: '',
                    createdAt: new Date().toISOString()
                },
                preferences: {
                    preferredLevel: '',
                    preferredDomains: [],
                    preferredLocation: '',
                    careerGoals: '',
                    notifications: false
                },
                security: {
                    lastPasswordChange: null
                }
            },
            analysis: null,
            savedResults: [],
            activityLog: [],
            lastLogin: new Date().toISOString()
        };
        
        this.saveData();
    }

    // Sauvegarder toutes les données
    saveData() {
        try {
            // Mettre à jour la date de dernière modification
            this.data.lastModified = new Date().toISOString();
            
            // Sauvegarder via le module de stockage
            const success = this.storage.saveAllData(this.data);
            
            if (success) {
                console.log('Données sauvegardées avec succès');
                return true;
            } else {
                throw new Error('Échec de la sauvegarde');
            }
        } catch (error) {
            console.error('Erreur de sauvegarde:', error);
            return false;
        }
    }

    // Sauvegarde automatique
    setupAutoSave() {
        // Sauvegarde automatique toutes les 30 secondes si des modifications ont eu lieu
        setInterval(() => {
            if (this.hasUnsavedChanges()) {
                this.storage.autoSave(this.data);
            }
        }, 30000);
    }

    // Vérifier s'il y a des modifications non sauvegardées
    hasUnsavedChanges() {
        // Dans une vraie implémentation, on comparerait avec la dernière version sauvegardée
        return true; // Pour démonstration
    }

    // Mettre à jour le profil
    updateProfile(profileData) {
        this.data.profile = { ...this.data.profile, ...profileData };
        this.logActivity('Mise à jour du profil', 'Modification des informations personnelles');
        return this.saveData();
    }

    // Mettre à jour les préférences
    updatePreferences(preferences) {
        this.data.profile.preferences = { ...this.data.profile.preferences, ...preferences };
        this.logActivity('Mise à jour des préférences', 'Modification des préférences d\'orientation');
        return this.saveData();
    }

    // Sauvegarder une analyse
    saveAnalysis(analysisData) {
        this.data.analysis = analysisData;
        this.data.savedResults.push({
            id: Date.now(),
            timestamp: new Date().toISOString(),
            data: analysisData
        });
        this.logActivity('Analyse sauvegardée', 'Nouvelle analyse d\'orientation');
        return this.saveData();
    }

    // Charger la dernière analyse
    loadLastAnalysis() {
        return this.data.analysis;
    }

    // Charger toutes les analyses sauvegardées
    loadAllSavedResults() {
        return this.data.savedResults;
    }

    // Ajouter une activité au journal
    logActivity(title, description) {
        const activity = {
            id: Date.now(),
            title: title,
            description: description,
            timestamp: new Date().toISOString()
        };
        
        this.data.activityLog.unshift(activity);
        
        // Limiter à 50 entrées
        if (this.data.activityLog.length > 50) {
            this.data.activityLog = this.data.activityLog.slice(0, 50);
        }
    }

    // Obtenir le journal d'activités
    getActivityLog() {
        return this.data.activityLog;
    }

    // Exporter les données
    exportData() {
        const exportData = {
            ...this.data,
            exportDate: new Date().toISOString(),
            exportVersion: '1.0'
        };
        
        return JSON.stringify(exportData, null, 2);
    }

    // Importer des données
    importData(importedData) {
        try {
            const parsedData = JSON.parse(importedData);
            
            // Validation basique
            if (!parsedData.profile || !parsedData.exportDate) {
                throw new Error('Format de données invalide');
            }
            
            this.data = parsedData;
            this.saveData();
            
            this.logActivity('Import de données', 'Importation de données utilisateur');
            return true;
        } catch (error) {
            console.error('Erreur d\'import:', error);
            return false;
        }
    }

    // Supprimer toutes les données
    clearAllData() {
        if (confirm('Êtes-vous sûr de vouloir supprimer toutes vos données ? Cette action est irréversible.')) {
            this.storage.clearAllData();
            this.initializeDefaultData();
            this.logActivity('Suppression des données', 'Effacement complet des données utilisateur');
            return true;
        }
        return false;
    }

    // Obtenir les statistiques
    getStats() {
        return {
            storage: this.storage.getStorageStats(),
            profile: this.data.profile ? 'Complet' : 'Incomplet',
            hasAnalysis: !!this.data.analysis,
            savedResultsCount: this.data.savedResults.length,
            activityCount: this.data.activityLog.length,
            lastLogin: this.data.lastLogin,
            lastModified: this.data.lastModified
        };
    }
}

// Instance globale
const dataManager = new DataManager();