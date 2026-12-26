const formTache = document.getElementById('form-tache');
const inputTache = document.getElementById('input-tache');
const listeTaches = document.getElementById('liste-taches');
const compteur = document.getElementById('compteur');
const btnEffacerFaites = document.getElementById('btn-effacer-faites');


let taches = JSON.parse(localStorage.getItem('taches')) || [];

function sauvegarder() {
    localStorage.setItem('taches', JSON.stringify(taches));
}

function mettreAJourCompteur() {
    const restantes = taches.filter((t) => !t.faite).length;
    compteur.textContent = `${restantes} tâche${restantes > 1 ? 's' : ''} restante${restantes > 1 ? 's' : ''}`;
}

function afficherTaches() {
    listeTaches.innerHTML = '';

    taches.forEach((tache, index) => {
        const li = document.createElement('li');
        li.className = tache.faite ? 'tache faite' : 'tache';

        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tache.faite;
        checkbox.addEventListener('change', () => {
            taches[index].faite = checkbox.checked;
            sauvegarder();
            afficherTaches();
        });

        const texte = document.createElement('span');
        texte.textContent = tache.texte;

        label.appendChild(checkbox);
        label.appendChild(texte);

        const btnSupprimer = document.createElement('button');
        btnSupprimer.type = 'button';
        btnSupprimer.className = 'btn-supprimer';
        btnSupprimer.textContent = '✕';
        btnSupprimer.setAttribute('aria-label', 'Supprimer la tâche');
        btnSupprimer.addEventListener('click', () => {
            taches.splice(index, 1);
            sauvegarder();
            afficherTaches();
        });

        li.appendChild(label);
        li.appendChild(btnSupprimer);
        listeTaches.appendChild(li);
    });

    mettreAJourCompteur();
}

formTache.addEventListener('submit', (e) => {
    e.preventDefault();
    const texte = inputTache.value.trim();
    if (!texte) return;

    taches.push({ texte, faite: false });
    inputTache.value = '';
    sauvegarder();
    afficherTaches();
});

btnEffacerFaites.addEventListener('click', () => {
    taches = taches.filter((t) => !t.faite);
    sauvegarder();
    afficherTaches();
});


afficherTaches();