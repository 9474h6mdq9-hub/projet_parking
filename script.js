// Attend que la page HTML soit complètement chargée
document.addEventListener('DOMContentLoaded', () => {

    // --- Références aux éléments HTML ---
    const form = document.getElementById('form-ajout-voiture');
    const inputPlaque = document.getElementById('input-plaque');
    const inputModele = document.getElementById('input-modele');
    const inputPlace = document.getElementById('input-place');
    const listeVoituresDiv = document.getElementById('liste-voitures');

    // --- Notre "base de données" ---
    // C'est un simple tableau. On utilisera le LocalStorage pour sauvegarder.
    let voituresGarees = JSON.parse(localStorage.getItem('parkingDB')) || [];

    // --- FONCTION D'AFFICHAGE ---
    // (Lit les données du tableau et les affiche en HTML)
    function afficherVoitures() {
        // 1. Vider la liste actuelle
        listeVoituresDiv.innerHTML = '';

        // 2. Si le parking est vide, afficher un message
        if (voituresGarees.length === 0) {
            listeVoituresDiv.innerHTML = '<p>Le parking est vide.</p>';
            return;
        }

        // 3. Créer une carte HTML pour chaque voiture
        voituresGarees.forEach(voiture => {
            const voitureElement = document.createElement('div');
            voitureElement.classList.add('voiture-item');
            
            // Contenu de la carte
            voitureElement.innerHTML = `
                <div class="voiture-info">
                    <strong>Place: ${voiture.place}</strong><br>
                    Voiture: ${voiture.modele} <br>
                    Plaque: ${voiture.plaque}
                </div>
                <button class="btn-supprimer" data-id="${voiture.id}">
                    Libérer (X)
                </button>
            `;
            
            // Ajouter la carte à la liste
            listeVoituresDiv.appendChild(voitureElement);
        });
    }

    // --- FONCTION D'AJOUT ---
    function ajouterVoiture(event) {
        // Empêche la page de se recharger
        event.preventDefault(); 

        // 1. Récupérer les valeurs du formulaire
        const plaque = inputPlaque.value;
        const modele = inputModele.value;
        const place = inputPlace.value;
        
        // 2. Créer un objet "voiture"
        const nouvelleVoiture = {
            // On utilise l'heure en millisecondes comme ID unique
            id: Date.now(), 
            plaque: plaque,
            modele: modele,
            place: place
        };

        // 3. Ajouter la voiture à notre "base de données"
        voituresGarees.push(nouvelleVoiture);

        // 4. Mettre à jour la sauvegarde et l'affichage
        sauvegarderEtAfficher();

        // 5. Vider les champs du formulaire
        form.reset();
    }

    // --- FONCTION DE SUPPRESSION ---
    function supprimerVoiture(event) {
        // On vérifie si l'utilisateur a cliqué sur un bouton "supprimer"
        if (event.target.classList.contains('btn-supprimer')) {
            // Récupérer l'ID de la voiture à supprimer
            // (dataset.id correspond à 'data-id' dans le HTML)
            const idASupprimer = Number(event.target.dataset.id);

            // Confirmer la suppression
            if (confirm('Voulez-vous vraiment libérer cette place ?')) {
                // 1. Recréer le tableau SANS la voiture supprimée
                voituresGarees = voituresGarees.filter(voiture => voiture.id !== idASupprimer);
                
                // 2. Mettre à jour la sauvegarde et l'affichage
                sauvegarderEtAfficher();
            }
        }
    }
    
    // --- Fonction utilitaire ---
    function sauvegarderEtAfficher() {
        // 1. Sauvegarder dans le LocalStorage du navigateur
        localStorage.setItem('parkingDB', JSON.stringify(voituresGarees));
        // 2. Rafraîchir l'affichage
        afficherVoitures();
    }


    // --- Écouteurs d'événements ---

    // 1. Écouter le formulaire pour AJOUTER
    form.addEventListener('submit', ajouterVoiture);

    // 2. Écouter les clics sur la liste pour SUPPRIMER
    // (Technique de "délégation d'événement")
    listeVoituresDiv.addEventListener('click', supprimerVoiture);

    // --- Démarrage initial ---
    // Afficher les voitures dès le chargement de la page
    afficherVoitures();
});