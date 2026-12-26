'use strict';


const btnTheme = document.querySelector('#btn-theme');

function appliquerTheme(sombre) {
  document.body.classList.toggle('sombre', sombre);
  btnTheme.textContent = sombre ? 'Mode clair' : 'Mode sombre';
  btnTheme.setAttribute('aria-pressed', String(sombre));
}

appliquerTheme(localStorage.getItem('theme') === 'sombre');

btnTheme.addEventListener('click', () => {
  const sombre = !document.body.classList.contains('sombre');
  appliquerTheme(sombre);
  localStorage.setItem('theme', sombre ? 'sombre' : 'clair');
});


const btnHaut = document.querySelector('#btn-haut');

window.addEventListener('scroll', () => {
  btnHaut.hidden = window.scrollY < 300;
});
btnHaut.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (!entree.isIntersecting) return;
    const barre = entree.target;
    const cible = Number(barre.dataset.cible);
    const minuterie = setInterval(() => {
      barre.value += 1;
      if (barre.value >= cible) clearInterval(minuterie);
    }, 12);
    observateur.unobserve(barre); // animation jouée une seule fois
  });
});

document.querySelectorAll('progress').forEach((barre) => {
  barre.dataset.cible = barre.value;
  barre.value = 0;
  observateur.observe(barre);
});


const formulaire = document.querySelector('#form-contact');
const succes = document.querySelector('#succes');

const regles = {
  nom: (v) => (v.length >= 3 ? '' : 'Le nom doit contenir au moins 3 caractères.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Adresse e-mail invalide.'),
  message: (v) => (v.length >= 10 ? '' : 'Le message doit contenir au moins 10 caractères.'),
};

formulaire.addEventListener('submit', (event) => {
  event.preventDefault(); // pas de serveur : on empêche le rechargement
  let valide = true;

  Object.entries(regles).forEach(([champ, verifier]) => {
    const saisie = formulaire.elements[champ];
    const erreur = verifier(saisie.value.trim());
    document.querySelector(`#erreur-${champ}`).textContent = erreur;
    saisie.setAttribute('aria-invalid', String(erreur !== ''));
    if (erreur) valide = false;
  });

  succes.textContent = valide ? 'Formulaire valide (démonstration : aucun envoi réel).' : '';
  if (valide) formulaire.reset();
});