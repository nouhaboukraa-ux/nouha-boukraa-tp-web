

const btnBurger = document.querySelector('.burger');
const menu = document.getElementById('menu');

if (btnBurger && menu) {
    btnBurger.addEventListener('click', () => {
        const ouvert = menu.classList.toggle('ouvert');
        btnBurger.setAttribute('aria-expanded', ouvert);
        btnBurger.textContent = ouvert ? '✕' : '☰';
    });

    
    menu.querySelectorAll('a').forEach((lien) => {
        lien.addEventListener('click', () => {
            menu.classList.remove('ouvert');
            btnBurger.setAttribute('aria-expanded', 'false');
            btnBurger.textContent = '☰';
        });
    });
}


const formReservation = document.getElementById('form-reservation');

if (formReservation) {
    formReservation.addEventListener('submit', (e) => {
        e.preventDefault();

        const nomInput = document.getElementById('nom');
        const dateInput = document.getElementById('date');
        const personnesInput = document.getElementById('personnes');
        let message = document.getElementById('message-reservation');

        
        if (!message) {
            message = document.createElement('p');
            message.id = 'message-reservation';
            message.className = 'message';
            message.setAttribute('aria-live', 'polite');
            formReservation.appendChild(message);
        }

        const nom = nomInput ? nomInput.value.trim() : '';
        const date = dateInput ? dateInput.value : '';
        const personnes = personnesInput ? Number(personnesInput.value) : 0;

        message.className = 'message';

        if (!nom || !date || !personnes || personnes < 1 || personnes > 20) {
            message.textContent = 'Veuillez remplir tous les champs correctement (1 à 20 personnes).';
            message.style.color = '#b91c1c';
            return;
        }

        message.textContent = `Merci ${nom}, votre table pour ${personnes} personne(s) le ${date} est bien réservée !`;
        message.style.color = '#15803d';
        formReservation.reset();
    });
}


