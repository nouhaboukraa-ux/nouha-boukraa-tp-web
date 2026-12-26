


const unites = {
  longueur: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344 },
  masse: { kg: 1, g: 0.001, mg: 0.000001, tonne: 1000, livre: 0.45359237 },
  temperature: { '°C': null, '°F': null, K: null }, // formules, pas de facteur
};

const categorie = document.querySelector('#categorie');
const valeur = document.querySelector('#valeur');
const depart = document.querySelector('#depart');
const arrivee = document.querySelector('#arrivee');
const resultat = document.querySelector('#resultat');


function remplirUnites() {
  const noms = Object.keys(unites[categorie.value]);
  [depart, arrivee].forEach((liste) => {
    liste.replaceChildren(...noms.map((nom) => new Option(nom, nom)));
  });
  arrivee.selectedIndex = 1;
  convertir();
}


function convertirTemperature(x, de, vers) {
  let celsius = x;
  if (de === '°F') celsius = (x - 32) * 5 / 9;
  if (de === 'K') celsius = x - 273.15;

  if (vers === '°F') return celsius * 9 / 5 + 32;
  if (vers === 'K') return celsius + 273.15;
  return celsius;
}

function afficher(message, estErreur) {
  resultat.textContent = message;
  resultat.classList.toggle('erreur', estErreur);
}

function convertir() {
  const texte = valeur.value.trim().replace(',', '.');
  if (texte === '') return afficher('Saisissez une valeur.', true);

  const x = Number(texte);
  if (!Number.isFinite(x)) return afficher('La valeur doit être un nombre.', true);

  const de = depart.value;
  const vers = arrivee.value;
  let y;
  if (categorie.value === 'temperature') {
    if (convertirTemperature(x, de, 'K') < 0) return afficher('Température sous le zéro absolu.', true);
    y = convertirTemperature(x, de, vers);
  } else {
    if (x < 0) return afficher('La valeur ne peut pas être négative.', true);
    y = x * unites[categorie.value][de] / unites[categorie.value][vers];
  }

  
  const lisible = y.toLocaleString('fr-FR', { maximumSignificantDigits: 8 });
  return afficher(`${texte.replace('.', ',')} ${de} = ${lisible} ${vers}`, false);
}

categorie.addEventListener('change', remplirUnites);
valeur.addEventListener('input', convertir);
depart.addEventListener('change', convertir);
arrivee.addEventListener('change', convertir);
document.querySelector('#inverser').addEventListener('click', () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});
document.querySelector('#form-conversion').addEventListener('submit', (event) => event.preventDefault());

remplirUnites();