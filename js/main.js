'use strict';

/* ---------- Modales ---------- */
const modals = {
    tarifs: document.getElementById('modal-tarifs'),
    sponsors: document.getElementById('modal-sponsors'),
};

let lastTrigger = null;

function openModal(modal, trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const firstField = modal.querySelector('input, select, textarea');
    if (firstField) firstField.focus();
}

function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
}

// Boutons qui ouvrent une modale : { sélecteur CSS : modale }
const triggers = {
    '.btn-tarif': modals.tarifs,
    '.btn-sponsor': modals.sponsors,
};

Object.entries(triggers).forEach(([selector, modal]) => {
    document.querySelectorAll(selector).forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(modal, btn);
        });
    });
});

// Fermeture : croix
document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-overlay')));
});

// Fermeture : clic en dehors de la boîte
document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
    });
});

// Fermeture : touche Échap
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const opened = document.querySelector('.modal-overlay.open');
    if (opened) closeModal(opened);
});

/* ---------- Formulaires (démo) ---------- */
document.querySelectorAll('.modal-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const success = form.querySelector('.form-success');
        if (success) success.hidden = false;
        form.reset();
    });
});
