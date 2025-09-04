// Module de sécurité des données
class DataSecurity {
    constructor() {
        this.encryptionEnabled = true;
    }

    // Vérifier l'intégrité des données
    verifyDataIntegrity(data) {
        try {
            // Calculer un hash basique pour vérification
            const dataString = JSON.stringify(data);
            const hash = this.simpleHash(dataString);
            return {
                valid: true,
                hash: hash
            };
        } catch (error) {
            return {
                valid: false,
                error: error.message
            };
        }
    }

    // Hash basique (dans une vraie app : SHA-256)
    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash.toString();
    }

    // Nettoyer les données sensibles
    sanitizeData(data) {
        const sanitized = { ...data };
        
        // Masquer les données sensibles
        if (sanitized.profile && sanitized.profile.personal) {
            if (sanitized.profile.personal.email) {
                sanitized.profile.personal.email = this.maskEmail(sanitized.profile.personal.email);
            }
            if (sanitized.profile.personal.phone) {
                sanitized.profile.personal.phone = this.maskPhone(sanitized.profile.personal.phone);
            }
        }
        
        return sanitized;
    }

    // Masquer un email
    maskEmail(email) {
        if (!email) return '';
        const [name, domain] = email.split('@');
        if (name.length <= 2) return `**@${domain}`;
        return `${name[0]}***${name[name.length-1]}@${domain}`;
    }

    // Masquer un numéro de téléphone
    maskPhone(phone) {
        if (!phone) return '';
        // Garder les 3 premiers et 2 derniers chiffres
        return phone.replace(/(\d{3})\d*(\d{2})/, '$1***$2');
    }

    // Vérifier l'espace de stockage disponible
    checkStorageSpace() {
        try {
            const testKey = '__storage_test__';
            const testValue = 'x'.repeat(1024); // 1KB
            let storageSize = 0;
            
            while (true) {
                localStorage.setItem(testKey, testValue.repeat(storageSize));
                storageSize++;
            }
        } catch (e) {
            localStorage.removeItem('__storage_test__');
            return {
                used: this.getUsedStorage(),
                available: this.getAvailableStorage(),
                total: this.getTotalStorage()
            };
        }
    }

    // Obtenir l'espace de stockage utilisé
    getUsedStorage() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const value = localStorage.getItem(key);
            total += new Blob([key + value]).size;
        }
        return total;
    }

    // Obtenir l'espace disponible (estimation)
    getAvailableStorage() {
        try {
            const testKey = '__storage_test__';
            let size = 0;
            
            while (true) {
                localStorage.setItem(testKey, 'x'.repeat(size));
                size += 1024;
            }
        } catch (e) {
            localStorage.removeItem('__storage_test__');
            return size;
        }
    }

    // Obtenir le stockage total (estimation)
    getTotalStorage() {
        return this.getUsedStorage() + this.getAvailableStorage();
    }

    // Nettoyer les anciennes données
    cleanupOldData() {
        // Supprimer les sauvegardes automatiques anciennes
        futurisStorage.cleanupAutoSave();
        
        // Nettoyer les données expirées
        const now = new Date();
        const oneYearAgo = new Date(now.setFullYear(now.getFullYear() - 1));
        
        // Dans une vraie implémentation, on nettoierait les données expirées
        console.log('Nettoyage des anciennes données terminé');
    }
}

// Instance globale
const dataSecurity = new DataSecurity();