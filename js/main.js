// Fonctions principales pour le chargement des données

// Charger les lycées
function loadLycees() {
    const lyceesList = document.getElementById('lyceesList');
    const data = getEtablissementsData();
    
    if (!lyceesList) return;
    
    let html = '';
    data.lycees.forEach(lycee => {
        html += `
            <div class="etablissement-card">
                <h3>${lycee.nom}</h3>
                <div class="ville">${lycee.ville}</div>
                <span class="type ${lycee.type.toLowerCase()}">${lycee.type}</span>
                <div class="series-list">
                    <h4>Séries disponibles :</h4>
                    <ul>
                        ${lycee.series.map(serie => `<li>${getSerieName(serie)}</li>`).join('')}
                    </ul>
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${lycee.contacts.telephone}<br>
                    <strong>Email :</strong> ${lycee.contacts.email}
                </div>
            </div>
        `;
    });
    
    lyceesList.innerHTML = html;
}

// Charger les universités
function loadUniversites() {
    const universitesList = document.getElementById('universitesList');
    const data = getEtablissementsData();
    
    if (!universitesList) return;
    
    let html = '';
    data.universites.forEach(universite => {
        let filieresHtml = '';
        universite.domaines.forEach(domaine => {
            filieresHtml += `
                <div class="domaine">
                    <h4>${domaine.nom}</h4>
                    <ul>
                        ${domaine.filieres.map(filiere => `
                            <li>
                                <strong>${filiere.nom}</strong>
                                <div class="debouches">
                                    <strong>Débouchés :</strong> ${filiere.debouches.join(', ')}
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += `
            <div class="etablissement-card">
                <h3>${universite.nom}</h3>
                <div class="ville">${universite.ville}</div>
                <span class="type ${universite.type.toLowerCase()}">${universite.type}</span>
                <div class="filieres-list">
                    ${filieresHtml}
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${universite.contacts.telephone}<br>
                    <strong>Email :</strong> ${universite.contacts.email}<br>
                    <strong>Site :</strong> ${universite.contacts.site}
                </div>
            </div>
        `;
    });
    
    universitesList.innerHTML = html;
}

// Obtenir le nom complet d'une série
function getSerieName(code) {
    const data = getEtablissementsData();
    const serie = data.series.find(s => s.code === code);
    return serie ? serie.nom : code;
}

// Recherche des lycées
function searchLycees() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const data = getEtablissementsData();
    const lyceesList = document.getElementById('lyceesList');
    
    if (!lyceesList) return;
    
    const filteredLycees = data.lycees.filter(lycee => 
        lycee.nom.toLowerCase().includes(searchTerm) || 
        lycee.ville.toLowerCase().includes(searchTerm)
    );
    
    let html = '';
    filteredLycees.forEach(lycee => {
        html += `
            <div class="etablissement-card">
                <h3>${lycee.nom}</h3>
                <div class="ville">${lycee.ville}</div>
                <span class="type ${lycee.type.toLowerCase()}">${lycee.type}</span>
                <div class="series-list">
                    <h4>Séries disponibles :</h4>
                    <ul>
                        ${lycee.series.map(serie => `<li>${getSerieName(serie)}</li>`).join('')}
                    </ul>
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${lycee.contacts.telephone}<br>
                    <strong>Email :</strong> ${lycee.contacts.email}
                </div>
            </div>
        `;
    });
    
    lyceesList.innerHTML = html;
}

// Recherche des universités
function searchUniversites() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const data = getEtablissementsData();
    const universitesList = document.getElementById('universitesList');
    
    if (!universitesList) return;
    
    const filteredUniversites = data.universites.filter(universite => 
        universite.nom.toLowerCase().includes(searchTerm) || 
        universite.ville.toLowerCase().includes(searchTerm)
    );
    
    let html = '';
    filteredUniversites.forEach(universite => {
        let filieresHtml = '';
        universite.domaines.forEach(domaine => {
            filieresHtml += `
                <div class="domaine">
                    <h4>${domaine.nom}</h4>
                    <ul>
                        ${domaine.filieres.map(filiere => `
                            <li>
                                <strong>${filiere.nom}</strong>
                                <div class="debouches">
                                    <strong>Débouchés :</strong> ${filiere.debouches.join(', ')}
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += `
            <div class="etablissement-card">
                <h3>${universite.nom}</h3>
                <div class="ville">${universite.ville}</div>
                <span class="type ${universite.type.toLowerCase()}">${universite.type}</span>
                <div class="filieres-list">
                    ${filieresHtml}
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${universite.contacts.telephone}<br>
                    <strong>Email :</strong> ${universite.contacts.email}<br>
                    <strong>Site :</strong> ${universite.contacts.site}
                </div>
            </div>
        `;
    });
    
    universitesList.innerHTML = html;
}

// Filtres pour les lycées
function filterLycees() {
    const villeFilter = document.getElementById('villeFilter');
    const typeFilter = document.getElementById('typeFilter');
    const data = getEtablissementsData();
    const lyceesList = document.getElementById('lyceesList');
    
    if (!villeFilter || !typeFilter || !lyceesList) return;
    
    const villeValue = villeFilter.value;
    const typeValue = typeFilter.value;
    
    const filteredLycees = data.lycees.filter(lycee => {
        const villeMatch = !villeValue || lycee.ville === villeValue;
        const typeMatch = !typeValue || lycee.type === typeValue;
        return villeMatch && typeMatch;
    });
    
    let html = '';
    filteredLycees.forEach(lycee => {
        html += `
            <div class="etablissement-card">
                <h3>${lycee.nom}</h3>
                <div class="ville">${lycee.ville}</div>
                <span class="type ${lycee.type.toLowerCase()}">${lycee.type}</span>
                <div class="series-list">
                    <h4>Séries disponibles :</h4>
                    <ul>
                        ${lycee.series.map(serie => `<li>${getSerieName(serie)}</li>`).join('')}
                    </ul>
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${lycee.contacts.telephone}<br>
                    <strong>Email :</strong> ${lycee.contacts.email}
                </div>
            </div>
        `;
    });
    
    lyceesList.innerHTML = html;
}

// Filtres pour les universités
function filterUniversites() {
    const villeFilter = document.getElementById('villeFilter');
    const typeFilter = document.getElementById('typeFilter');
    const data = getEtablissementsData();
    const universitesList = document.getElementById('universitesList');
    
    if (!villeFilter || !typeFilter || !universitesList) return;
    
    const villeValue = villeFilter.value;
    const typeValue = typeFilter.value;
    
    const filteredUniversites = data.universites.filter(universite => {
        const villeMatch = !villeValue || universite.ville === villeValue;
        const typeMatch = !typeValue || universite.type === typeValue;
        return villeMatch && typeMatch;
    });
    
    let html = '';
    filteredUniversites.forEach(universite => {
        let filieresHtml = '';
        universite.domaines.forEach(domaine => {
            filieresHtml += `
                <div class="domaine">
                    <h4>${domaine.nom}</h4>
                    <ul>
                        ${domaine.filieres.map(filiere => `
                            <li>
                                <strong>${filiere.nom}</strong>
                                <div class="debouches">
                                    <strong>Débouchés :</strong> ${filiere.debouches.join(', ')}
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        });
        
        html += `
            <div class="etablissement-card">
                <h3>${universite.nom}</h3>
                <div class="ville">${universite.ville}</div>
                <span class="type ${universite.type.toLowerCase()}">${universite.type}</span>
                <div class="filieres-list">
                    ${filieresHtml}
                </div>
                <div class="contacts">
                    <strong>Tél :</strong> ${universite.contacts.telephone}<br>
                    <strong>Email :</strong> ${universite.contacts.email}<br>
                    <strong>Site :</strong> ${universite.contacts.site}
                </div>
            </div>
        `;
    });
    
    universitesList.innerHTML = html;
}