// Module de gestion du stockage de données
class FuturisStorage {
    constructor() {
        this.storageKey = 'futuris_data';
        this.version = '1.0';
        this.encryptionKey = this.generateEncryptionKey();
    }

    // Générer une clé de chiffrement basique (dans une vraie app : clé serveur)
    generateEncryptionKey() {
        // Pour démonstration - dans la vraie vie : clé serveur
        return 'futuris_secret_key_2024';
    }

    // Chiffrement basique (dans une vraie app : AES-256)
    encryptData(data) {
        try {
            const jsonData = JSON.stringify(data);
            // Chiffrement XOR basique pour démonstration
            let encrypted = '';
            for (let i = 0; i < jsonData.length; i++) {
                encrypted += String.fromCharCode(
                    jsonData.charCodeAt(i) ^ this.encryptionKey.charCodeAt(i % this.encryptionKey.length)
                );
            }
            return btoa(encrypted); // Base64 pour stockage
        } catch (error) {
            console.error('Erreur de chiffrement:', error);
            return null;
        }
    }

    // Déchiffrement basique
    decryptData(encryptedData) {
        try {
            const decoded = atob(encryptedData);
            let decrypted = '';
            for (let i = 0; i < decoded.length; i++) {
                decrypted += String.fromCharCode(
                    decoded.charCodeAt(i) ^ this.encryptionKey.charCodeAt(i % this.encryptionKey.length)
                );
            }
            return JSON.parse(decrypted);
        } catch (error) {
            console.error('Erreur de déchiffrement:', error);
            return null;
        }
    }

    // Sauvegarder toutes les données
    saveAllData(data) {
        try {
            const packagedData = {
                version: this.version,
                timestamp: new Date().toISOString(),
                data: this.encryptData(data)
            };
            
            localStorage.setItem(this.storageKey, JSON.stringify(packagedData));
            return true;
        } catch (error) {
            console.error('Erreur de sauvegarde:', error);
            return false;
        }
    }

    // Charger toutes les données
    loadAllData() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (!stored) return null;
            
            const packagedData = JSON.parse(stored);
            
            // Vérifier la version
            if (packagedData.version !== this.version) {
                console.warn('Version de données différente, migration nécessaire');
            }
            
            // Déchiffrer les données
            const decryptedData = this.decryptData(packagedData.data);
            return decryptedData;
        } catch (error) {
            console.error('Erreur de chargement:', error);
            return null;
        }
    }

    // Sauvegarder des données spécifiques
    saveData(key, data) {
        const allData = this.loadAllData() || {};
        allData[key] = data;
        return this.saveAllData(allData);
    }

    // Charger des données spécifiques
    loadData(key) {
        const allData = this.loadAllData();
        return allData ? allData[key] : null;
    }

    // Supprimer toutes les données
    clearAllData() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Erreur de suppression:', error);
            return false;
        }
    }

    // Obtenir les statistiques de stockage
    getStorageStats() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (!stored) return { size: 0, entries: 0 };
            
            const size = new Blob([stored]).size;
            const data = JSON.parse(stored);
            const entries = data.data ? Object.keys(this.decryptData(data.data) || {}).length : 0;
            
            return {
                size: size,
                sizeFormatted: this.formatBytes(size),
                entries: entries,
                timestamp: data.timestamp
            };
        } catch (error) {
            console.error('Erreur de statistiques:', error);
            return { size: 0, entries: 0 };
        }
    }

    // Formater la taille en octets
    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Sauvegarde automatique avec timestamp
    autoSave(data) {
        const autoSaveKey = `${this.storageKey}_autosave`;
        const autoSaveData = {
            timestamp: new Date().toISOString(),
            data: this.encryptData(data)
        };
        localStorage.setItem(autoSaveKey, JSON.stringify(autoSaveData));
    }

    // Charger la sauvegarde automatique
    loadAutoSave() {
        try {
            const autoSaveKey = `${this.storageKey}_autosave`;
            const stored = localStorage.getItem(autoSaveKey);
            if (!stored) return null;
            
            const autoSaveData = JSON.parse(stored);
            return this.decryptData(autoSaveData.data);
        } catch (error) {
            console.error('Erreur de chargement autosave:', error);
            return null;
        }
    }

    // Nettoyer les sauvegardes automatiques anciennes
    cleanupAutoSave() {
        const autoSaveKey = `${this.storageKey}_autosave`;
        localStorage.removeItem(autoSaveKey);
    }
}

// Instance globale
const futurisStorage = new FuturisStorage();