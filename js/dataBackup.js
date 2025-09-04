// Module de sauvegarde et récupération des données
class DataBackup {
    constructor() {
        this.backupPrefix = 'futuris_backup_';
    }

    // Créer une sauvegarde manuelle
    createManualBackup(backupName = null) {
        try {
            const backupData = dataManager.exportData();
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const name = backupName || `backup_${timestamp}`;
            const backupKey = `${this.backupPrefix}${name}`;
            
            localStorage.setItem(backupKey, backupData);
            
            dataManager.logActivity('Sauvegarde créée', `Sauvegarde manuelle: ${name}`);
            return {
                success: true,
                name: name,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('Erreur de sauvegarde:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Lister les sauvegardes disponibles
    listBackups() {
        const backups = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.backupPrefix)) {
                const backupName = key.replace(this.backupPrefix, '');
                const backupData = localStorage.getItem(key);
                
                try {
                    const parsed = JSON.parse(backupData);
                    backups.push({
                        name: backupName,
                        date: parsed.exportDate || 'Inconnue',
                        size: new Blob([backupData]).size
                    });
                } catch (e) {
                    // Sauvegarde corrompue
                    backups.push({
                        name: backupName,
                        date: 'Corrompue',
                        size: 0,
                        corrupted: true
                    });
                }
            }
        }
        
        return backups.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Restaurer depuis une sauvegarde
    restoreFromBackup(backupName) {
        try {
            const backupKey = `${this.backupPrefix}${backupName}`;
            const backupData = localStorage.getItem(backupKey);
            
            if (!backupData) {
                throw new Error('Sauvegarde non trouvée');
            }
            
            const success = dataManager.importData(backupData);
            
            if (success) {
                dataManager.logActivity('Restauration', `Restauration depuis: ${backupName}`);
                return {
                    success: true,
                    message: 'Données restaurées avec succès'
                };
            } else {
                throw new Error('Échec de la restauration');
            }
        } catch (error) {
            console.error('Erreur de restauration:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Supprimer une sauvegarde
    deleteBackup(backupName) {
        try {
            const backupKey = `${this.backupPrefix}${backupName}`;
            localStorage.removeItem(backupKey);
            
            dataManager.logActivity('Sauvegarde supprimée', `Suppression de: ${backupName}`);
            return {
                success: true,
                message: 'Sauvegarde supprimée'
            };
        } catch (error) {
            console.error('Erreur de suppression:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Exporter une sauvegarde vers un fichier
    exportBackupToFile(backupName) {
        try {
            const backupKey = `${this.backupPrefix}${backupName}`;
            const backupData = localStorage.getItem(backupKey);
            
            if (!backupData) {
                throw new Error('Sauvegarde non trouvée');
            }
            
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(backupData);
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `futuris_${backupName}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
            
            return {
                success: true,
                message: 'Sauvegarde exportée'
            };
        } catch (error) {
            console.error('Erreur d\'export:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Importer une sauvegarde depuis un fichier
    importBackupFromFile(file) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const backupData = e.target.result;
                    const parsed = JSON.parse(backupData);
                    const backupName = parsed.exportDate ? 
                        `import_${new Date(parsed.exportDate).toISOString().split('T')[0]}` : 
                        `import_${Date.now()}`;
                    
                    const backupKey = `${this.backupPrefix}${backupName}`;
                    localStorage.setItem(backupKey, backupData);
                    
                    resolve({
                        success: true,
                        name: backupName,
                        message: 'Sauvegarde importée avec succès'
                    });
                } catch (error) {
                    resolve({
                        success: false,
                        error: 'Fichier de sauvegarde invalide'
                    });
                }
            }.bind(this);
            
            reader.readAsText(file);
        });
    }
}

// Instance globale
const dataBackup = new DataBackup();