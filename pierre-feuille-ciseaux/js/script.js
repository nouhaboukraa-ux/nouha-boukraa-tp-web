const boutonsChoix = document.querySelectorAll('.btn-choix');
const scoreJoueurEl = document.getElementById('score-joueur');
const scoreOrdiEl = document.getElementById('score-ordi');
const detailsCoups = document.getElementById('details-coups');
const messageResultat = document.getElementById('message-resultat');
const btnReset = document.getElementById('btn-reset');

const options = ['pierre', 'feuille', 'ciseaux'];
let scoreJoueur = 0;
let scoreOrdi = 0;

function jouerManche(choixJoueur) {
    const choixOrdi = options[Math.floor(Math.random() * options.length)];
    detailsCoups.textContent = `Vous : ${choixJoueur}  |  Ordinateur : ${choixOrdi}`;

    messageResultat.className = '';

    if (choixJoueur === choixOrdi) {
        messageResultat.textContent = 'Égalité !';
        messageResultat.classList.add('egalite');
    } else if (
        (choixJoueur === 'pierre' && choixOrdi === 'ciseaux') ||
        (choixJoueur === 'feuille' && choixOrdi === 'pierre') ||
        (choixJoueur === 'ciseaux' && choixOrdi === 'feuille')
    ) {
        scoreJoueur++;
        messageResultat.textContent = 'Gagné !';
        messageResultat.classList.add('gagne');
    } else {
        scoreOrdi++;
        messageResultat.textContent = 'Perdu !';
        messageResultat.classList.add('perdu');
    }

    scoreJoueurEl.textContent = scoreJoueur;
    scoreOrdiEl.textContent = scoreOrdi;
}

boutonsChoix.forEach((bouton) => {
    bouton.addEventListener('click', () => {
        jouerManche(bouton.dataset.choix);
    });
});

btnReset.addEventListener('click', () => {
    scoreJoueur = 0;
    scoreOrdi = 0;
    scoreJoueurEl.textContent = '0';
    scoreOrdiEl.textContent = '0';
    detailsCoups.textContent = 'En attente de votre premier coup...';
    messageResultat.textContent = '';
    messageResultat.className = '';
});