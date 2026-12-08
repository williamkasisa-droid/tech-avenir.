// panier.js - Tech Avenir (Menu icône profil + Créer un compte / Se connecter, hors index.html)
const NUMERO_WHATSAPP = "243890140749";
const NOM_BOUTIQUE = "Tech Avenir";

/* ---------- DÉTECTION PAGE D'ENTRÉE (index.html) ---------- */

function estPageAccueilIndex() {
    const chemin = window.location.pathname.toLowerCase();
    const fichier = chemin.split('/').pop();
    return fichier === '' || fichier === 'index.html';
}

/* ---------- GESTION DES COMPTES CLIENTS ---------- */

function lireComptesEnregistres() {
    try {
        return JSON.parse(localStorage.getItem('tech_avenir_comptes')) || {};
    } catch (e) {
        return {};
    }
}

function sauverComptesEnregistres(comptes) {
    localStorage.setItem('tech_avenir_comptes', JSON.stringify(comptes));
}

function lireCompteClient() {
    try {
        const brut = localStorage.getItem('tech_avenir_client');
        return brut ? JSON.parse(brut) : null;
    } catch (e) {
        return null;
    }
}

function connecterClient(email, nom) {
    const propre = String(email || '').trim().toLowerCase();
    const comptes = lireComptesEnregistres();
    const nomFinal = String(nom || (comptes[propre] && comptes[propre].nom) || '').trim();

    comptes[propre] = {
        email: propre,
        nom: nomFinal,
        majLe: new Date().toISOString()
    };
    sauverComptesEnregistres(comptes);

    const session = {
        email: propre,
        nom: nomFinal,
        connecteLe: new Date().toISOString()
    };
    localStorage.setItem('tech_avenir_client', JSON.stringify(session));
    mettreAJourAffichageCompte();
    return session;
}

function deconnecterClient() {
    localStorage.removeItem('tech_avenir_client');
    mettreAJourAffichageCompte();
    afficherNotification('Vous êtes déconnecté.');
}

function emailEstValide(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/* ---------- FENÊTRE MODALE (CRÉER UN COMPTE / SE CONNECTER) ---------- */

let actionEnAttente = null;

function ouvrirModalConnexion(mode = 'login', onSuccess = null) {
    if (estPageAccueilIndex()) return;
    actionEnAttente = typeof onSuccess === 'function' ? onSuccess : null;

    let modal = document.getElementById('modal-connexion-email');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modal-connexion-email';
        modal.innerHTML = `
            <div class="auth-boite" role="dialog" aria-modal="true" aria-labelledby="auth-titre">
                <button type="button" class="auth-fermer" id="auth-fermer" aria-label="Fermer">✕</button>
                <div class="auth-onglets">
                    <button type="button" class="auth-tab" id="tab-register">Créer un compte</button>
                    <button type="button" class="auth-tab" id="tab-login">Se connecter</button>
                </div>
                <h3 id="auth-titre">Se connecter</h3>
                <p id="auth-sous-titre">Connectez-vous avec votre e-mail pour commander et suivre vos achats.</p>
                <form id="form-connexion-email">
                    <div id="champ-nom-groupe" style="display:none;">
                        <input type="text" id="auth-nom-input" placeholder="Votre nom complet">
                    </div>
                    <input type="email" id="auth-email-input" placeholder="Votre adresse e-mail" required>
                    <p class="auth-erreur" id="auth-erreur"></p>
                    <button type="submit" class="auth-valider" id="auth-submit-btn">Se connecter</button>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('auth-fermer').addEventListener('click', fermerModalConnexion);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) fermerModalConnexion();
        });

        document.getElementById('tab-register').addEventListener('click', () => basculerModeAuth('register'));
        document.getElementById('tab-login').addEventListener('click', () => basculerModeAuth('login'));

        document.getElementById('form-connexion-email').addEventListener('submit', (e) => {
            e.preventDefault();
            const modeActuel = modal.getAttribute('data-mode') || 'login';
            const inputEmail = document.getElementById('auth-email-input');
            const inputNom = document.getElementById('auth-nom-input');
            const erreur = document.getElementById('auth-erreur');

            const emailVal = inputEmail.value.trim().toLowerCase();
            const nomVal = inputNom.value.trim();

            if (!emailEstValide(emailVal)) {
                erreur.textContent = 'Veuillez entrer une adresse e-mail valide.';
                erreur.style.display = 'block';
                return;
            }

            if (modeActuel === 'register' && !nomVal) {
                erreur.textContent = 'Veuillez entrer votre nom complet pour créer le compte.';
                erreur.style.display = 'block';
                return;
            }

            erreur.style.display = 'none';
            const session = connecterClient(emailVal, modeActuel === 'register' ? nomVal : '');
            const callback = actionEnAttente;
            fermerModalConnexion();
            afficherNotification(
                modeActuel === 'register'
                    ? '✔ Compte créé : ' + session.email
                    : '✔ Connecté : ' + session.email
            );
            if (callback) callback(session);
        });
    }

    basculerModeAuth(mode);
    const compte = lireCompteClient();
    const inputEmail = document.getElementById('auth-email-input');
    const inputNom = document.getElementById('auth-nom-input');
    if (inputEmail) inputEmail.value = compte ? compte.email : '';
    if (inputNom) inputNom.value = compte && compte.nom ? compte.nom : '';

    modal.classList.add('visible');
    setTimeout(() => {
        if (mode === 'register' && inputNom) inputNom.focus();
        else if (inputEmail) inputEmail.focus();
    }, 50);
}

function basculerModeAuth(mode) {
    const modal = document.getElementById('modal-connexion-email');
    if (!modal) return;
    modal.setAttribute('data-mode', mode);

    const tabReg = document.getElementById('tab-register');
    const tabLog = document.getElementById('tab-login');
    const champNom = document.getElementById('champ-nom-groupe');
    const titre = document.getElementById('auth-titre');
    const sousTitre = document.getElementById('auth-sous-titre');
    const btn = document.getElementById('auth-submit-btn');
    const erreur = document.getElementById('auth-erreur');

    if (erreur) erreur.style.display = 'none';

    if (mode === 'register') {
        tabReg.classList.add('actif');
        tabLog.classList.remove('actif');
        champNom.style.display = 'block';
        titre.textContent = 'Créer un compte';
        sousTitre.textContent = 'Créez votre profil client Tech Avenir pour enregistrer vos informations et commander.';
        btn.textContent = 'Créer mon compte';
    } else {
        tabLog.classList.add('actif');
        tabReg.classList.remove('actif');
        champNom.style.display = 'none';
        titre.textContent = 'Se connecter';
        sousTitre.textContent = 'Entrez votre e-mail pour accéder au panier et identifier votre commande.';
        btn.textContent = 'Se connecter';
    }
}

function fermerModalConnexion() {
    const modal = document.getElementById('modal-connexion-email');
    if (modal) modal.classList.remove('visible');
    actionEnAttente = null;
}

function exigerConnexionEmail(action) {
    if (estPageAccueilIndex()) {
        if (typeof action === 'function') action(null);
        return true;
    }
    const compte = lireCompteClient();
    if (compte && emailEstValide(compte.email)) {
        if (typeof action === 'function') action(compte);
        return true;
    }
    ouvrirModalConnexion('login', action);
    return false;
}

/* ---------- ICÔNE PROFIL + MENU DÉROULANT EN HAUT À DROITE ---------- */

function mettreAJourAffichageCompte() {
    if (estPageAccueilIndex()) return;
    const nav = document.querySelector('header nav');
    if (!nav) return;

    let wrapper = document.getElementById('nav-account-wrapper');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.id = 'nav-account-wrapper';
        nav.appendChild(wrapper);
    }

    const compte = lireCompteClient();
    const estConnecte = compte && emailEstValide(compte.email);

    const iconeUserOutline = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>`;
    const iconeChevron = `
        <svg class="nav-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>`;
    const iconeUserSolid = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/>
        </svg>`;
    const iconeLoginArrow = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
            <polyline points="10 17 15 12 10 7"></polyline>
            <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>`;
    const iconeLogout = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>`;

    wrapper.innerHTML = `
        <button type="button" class="nav-account-trigger ${estConnecte ? 'connecte' : ''}" id="nav-account-trigger" aria-expanded="false" aria-haspopup="true" title="Compte client">
            ${iconeUserOutline}
            ${estConnecte ? `<span class="nav-account-dot"></span>` : ''}
            ${iconeChevron}
        </button>
        <div class="nav-account-dropdown" id="nav-account-dropdown">
            ${estConnecte ? `
                <div class="dropdown-user-info">
                    ${compte.nom ? `<div class="dropdown-user-name">${echapper(compte.nom)}</div>` : ''}
                    <div class="dropdown-user-email">${echapper(compte.email)}</div>
                </div>
                <div class="dropdown-divider"></div>
                <button type="button" class="dropdown-item" id="menu-changer-compte">
                    ${iconeUserSolid}
                    <span>Changer de compte</span>
                </button>
                <button type="button" class="dropdown-item danger" id="menu-deconnecter">
                    ${iconeLogout}
                    <span>Se déconnecter</span>
                </button>
            ` : `
                <button type="button" class="dropdown-item" id="menu-creer-compte">
                    ${iconeUserSolid}
                    <span>Créer un compte</span>
                </button>
                <button type="button" class="dropdown-item" id="menu-se-connecter">
                    ${iconeLoginArrow}
                    <span>Se connecter</span>
                </button>
            `}
        </div>
    `;

    const trigger = document.getElementById('nav-account-trigger');
    const dropdown = document.getElementById('nav-account-dropdown');

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const ouvert = dropdown.classList.toggle('open');
        trigger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });

    if (estConnecte) {
        document.getElementById('menu-changer-compte').addEventListener('click', () => {
            dropdown.classList.remove('open');
            ouvrirModalConnexion('login');
        });
        document.getElementById('menu-deconnecter').addEventListener('click', () => {
            dropdown.classList.remove('open');
            deconnecterClient();
        });
    } else {
        document.getElementById('menu-creer-compte').addEventListener('click', () => {
            dropdown.classList.remove('open');
            ouvrirModalConnexion('register');
        });
        document.getElementById('menu-se-connecter').addEventListener('click', () => {
            dropdown.classList.remove('open');
            ouvrirModalConnexion('login');
        });
    }
}

document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('nav-account-wrapper');
    const dropdown = document.getElementById('nav-account-dropdown');
    const trigger = document.getElementById('nav-account-trigger');
    if (wrapper && dropdown && !wrapper.contains(e.target)) {
        dropdown.classList.remove('open');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
});

/* ---------- CATALOGUE ---------- */

function trouverProduit(id) {
    if (typeof PRODUITS === 'undefined') return null;
    return PRODUITS.find(p => p.id === id) || null;
}

/* ---------- PANIER ---------- */

function lirePanier() {
    try {
        return JSON.parse(localStorage.getItem('panier')) || [];
    } catch (e) {
        return [];
    }
}

function sauverPanier(panier) {
    localStorage.setItem('panier', JSON.stringify(panier));
}

function panierActualise() {
    const brut = lirePanier();
    if (typeof PRODUITS === 'undefined') return brut;
    const propre = [];
    brut.forEach(ligne => {
        const produit = trouverProduit(ligne.id);
        if (produit && produit.stock !== 'rupture') {
            propre.push({ id: produit.id, nom: produit.nom, prix: produit.prix, quantite: ligne.quantite });
        }
    });
    if (propre.length !== brut.length) sauverPanier(propre);
    return propre;
}

function ajouterAuPanier(id, nom, prix) {
    exigerConnexionEmail(() => {
        const produit = trouverProduit(id);
        if (produit) {
            if (produit.stock === 'rupture') {
                afficherNotification('Désolé, ' + produit.nom + ' est en rupture de stock');
                return;
            }
            nom = produit.nom;
            prix = produit.prix;
        }
        if (!nom || isNaN(Number(prix))) return;

        const panier = lirePanier();
        const existant = panier.find(p => p.id === id);
        if (existant) {
            existant.quantite += 1;
        } else {
            panier.push({ id: id, nom: nom, prix: Number(prix), quantite: 1 });
        }
        sauverPanier(panier);
        mettreAJourCompteurPanier();
        afficherNotification('✔ ' + nom + ' ajouté au panier');
    });
}

function mettreAJourCompteurPanier() {
    const total = panierActualise().reduce((somme, p) => somme + p.quantite, 0);
    const compteur = document.getElementById('compteur-panier');
    if (compteur) {
        compteur.textContent = total;
    }
}

/* ---------- NOTIFICATION ---------- */

function afficherNotification(message) {
    let toast = document.getElementById('toast-panier');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-panier';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('visible'), 2200);
}

/* ---------- STYLES AJOUTÉS PAR LE SCRIPT ---------- */

function injecterStyles() {
    const css = `
        #toast-panier {
            position: fixed; left: 50%; bottom: 30px;
            transform: translateX(-50%) translateY(20px);
            background: #111827; color: #fff; padding: 12px 22px;
            border-radius: 30px; font-size: 0.95rem; z-index: 9999;
            opacity: 0; pointer-events: none; transition: all 0.3s ease;
            max-width: 90%; text-align: center;
        }
        #toast-panier.visible { opacity: 1; transform: translateX(-50%) translateY(0); }

        /* Bouton profil + chevron en haut à droite */
        #nav-account-wrapper {
            position: relative;
            display: inline-flex;
            align-items: center;
            margin-left: 6px;
        }
        .nav-account-trigger {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: transparent;
            border: 1px solid rgba(148, 163, 184, 0.35);
            color: inherit;
            padding: 6px 9px;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.2s, border-color 0.2s;
        }
        .nav-account-trigger:hover {
            background: rgba(59, 130, 246, 0.12);
            border-color: #3b82f6;
        }
        .nav-account-trigger .nav-chevron {
            transition: transform 0.2s ease;
        }
        .nav-account-trigger[aria-expanded="true"] .nav-chevron {
            transform: rotate(180deg);
        }
        .nav-account-dot {
            position: absolute;
            top: 4px;
            right: 24px;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #10b981;
        }

        /* Menu déroulant style épuré (Créer un compte / Se connecter) */
        .nav-account-dropdown {
            position: absolute;
            top: calc(100% + 10px);
            right: 0;
            min-width: 230px;
            background: #ffffff;
            color: #374151;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
            border: 1px solid #e5e7eb;
            padding: 8px 0;
            display: none;
            z-index: 10001;
            text-transform: none;
            letter-spacing: normal;
        }
        .nav-account-dropdown.open {
            display: block;
        }
        .dropdown-item {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 13px 18px;
            background: none;
            border: none;
            color: #374151;
            font-family: inherit;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
            transition: background 0.15s;
        }
        .dropdown-item:hover {
            background: #f3f4f6;
        }
        .dropdown-item svg {
            color: #4b5563;
            flex-shrink: 0;
        }
        .dropdown-item.danger {
            color: #dc2626;
        }
        .dropdown-item.danger svg {
            color: #dc2626;
        }
        .dropdown-user-info {
            padding: 10px 18px;
        }
        .dropdown-user-name {
            font-size: 14px;
            font-weight: 700;
            color: #111827;
        }
        .dropdown-user-email {
            font-size: 12.5px;
            color: #6b7280;
            word-break: break-all;
        }
        .dropdown-divider {
            height: 1px;
            background: #e5e7eb;
            margin: 4px 0;
        }

        /* Fenêtre modale */
        #modal-connexion-email {
            position: fixed; inset: 0; background: rgba(6, 11, 17, 0.75);
            display: none; align-items: center; justify-content: center;
            z-index: 10002; padding: 16px;
        }
        #modal-connexion-email.visible { display: flex; }
        .auth-boite {
            position: relative; background: #ffffff; color: #0f172a;
            max-width: 420px; width: 100%; padding: 24px; border-radius: 14px;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
        }
        .auth-onglets {
            display: flex;
            gap: 8px;
            margin-bottom: 16px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 10px;
        }
        .auth-tab {
            flex: 1;
            padding: 8px 10px;
            border: 1px solid #cbd5e1;
            background: #f8fafc;
            color: #475569;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
        }
        .auth-tab.actif {
            background: #2563eb;
            color: #ffffff;
            border-color: #2563eb;
        }
        .auth-boite h3 { margin-bottom: 6px; color: #1e3a8a; }
        .auth-boite p { font-size: 0.9rem; color: #475569; margin-bottom: 14px; line-height: 1.45; }
        .auth-boite input[type="email"],
        .auth-boite input[type="text"] {
            width: 100%; padding: 11px 12px; border: 1px solid #cbd5e1;
            border-radius: 8px; font-size: 1rem; margin-bottom: 10px; box-sizing: border-box;
        }
        .auth-valider {
            width: 100%; background: #2563eb; color: #fff; border: none;
            padding: 11px; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;
        }
        .auth-valider:hover { background: #1d4ed8; }
        .auth-fermer {
            position: absolute; top: 10px; right: 12px; background: none; border: none;
            font-size: 1.2rem; cursor: pointer; color: #64748b;
        }
        .auth-erreur { color: #dc2626 !important; font-size: 0.85rem !important; display: none; margin-bottom: 10px !important; }

        .barre-outils {
            display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
            margin-bottom: 20px;
        }
        .barre-outils input[type="search"], .barre-outils select {
            padding: 10px 12px; border: 1px solid #b6c9d6; border-radius: 6px;
            font-size: 1rem; background: #fff; color: #111;
        }
        .barre-outils input[type="search"] { flex: 1; min-width: 180px; }
        .fav-only { color: #111; display: flex; align-items: center; gap: 6px; cursor: pointer; }
        .btn-favori {
            position: absolute; top: 8px; right: 8px; background: rgba(255,255,255,0.9);
            border: none; border-radius: 50%; width: 36px; height: 36px;
            font-size: 1.2rem; cursor: pointer; z-index: 5;
        }
        #aucun-resultat { color: #111; text-align: center; padding: 30px; font-size: 1.1rem; }
        .stock-out { color: #6b7280; }
        .add-to-cart-btn:disabled {
            opacity: 0.5; cursor: not-allowed; box-shadow: none;
        }
        .whatsapp-flottant {
            position: fixed; right: 18px; bottom: 18px; width: 56px; height: 56px;
            background: #25D366; color: #fff; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.7rem; text-decoration: none; z-index: 9998;
            box-shadow: 0 4px 14px rgba(0,0,0,0.3);
        }
        .whatsapp-flottant:hover { background: #1ebe5b; }
    `;
    const balise = document.createElement('style');
    balise.textContent = css;
    document.head.appendChild(balise);
}

/* ---------- BOUTON WHATSAPP FLOTTANT ---------- */

function ajouterBoutonWhatsApp() {
    const lien = document.createElement('a');
    lien.className = 'whatsapp-flottant';
    lien.href = 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' +
                encodeURIComponent('Bonjour ' + NOM_BOUTIQUE + ', j\'ai une question.');
    lien.target = '_blank';
    lien.rel = 'noopener';
    lien.title = 'Nous écrire sur WhatsApp';
    lien.setAttribute('aria-label', 'Nous écrire sur WhatsApp');
    lien.textContent = '💬';
    lien.addEventListener('click', () => {
        const compte = lireCompteClient();
        if (compte && emailEstValide(compte.email)) {
            lien.href = 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' +
                encodeURIComponent('Bonjour ' + NOM_BOUTIQUE + ' (' + compte.email + '), j\'ai une question.');
        }
    });
    document.body.appendChild(lien);
}

/* ---------- AFFICHAGE DES PRODUITS (depuis produits.js) ---------- */

function echapper(texte) {
    return String(texte).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function carteBoutique(p) {
    const rupture = p.stock === 'rupture';
    const etat = rupture ? ['stock-out', 'Rupture']
               : p.stock === 'faible' ? ['stock-low', 'Stock Faible']
               : ['stock-in', 'En Stock'];
    return '<div class="product-card" data-id="' + echapper(p.id) + '">' +
        '<div class="product-img-box"><img src="' + echapper(p.image) + '" alt="' + echapper(p.alt) + '" loading="lazy"></div>' +
        '<h3 class="product-title">' + echapper(p.titre) + '</h3>' +
        '<p class="product-desc">' + echapper(p.desc) + '</p>' +
        '<div class="product-meta">' +
            '<span class="product-price">$' + p.prix + '</span>' +
            '<span class="stock-status ' + etat[0] + '">' + etat[1] + '</span>' +
        '</div>' +
        '<button class="add-to-cart-btn" data-ajouter="' + echapper(p.id) + '"' + (rupture ? ' disabled' : '') + '>' +
            (rupture ? 'Indisponible' : 'Ajouter au Panier') + '</button>' +
        '</div>';
}

function carteAccueil(p) {
    const rupture = p.stock === 'rupture';
    return '<div class="product-card" data-id="' + echapper(p.id) + '">' +
        '<div class="product-img-wrapper"><img src="' + echapper(p.image) + '" alt="' + echapper(p.alt) + '" loading="lazy"></div>' +
        '<h4 class="product-name">' + echapper(p.titre) + '</h4>' +
        '<p class="product-specs">' + echapper(p.desc) + '</p>' +
        '<p class="product-price">Prix : ' + p.prix + '$</p>' +
        '<button class="add-to-cart-btn" data-ajouter="' + echapper(p.id) + '"' + (rupture ? ' disabled' : '') + '>' +
            (rupture ? 'Indisponible' : 'Ajouter au Panier') + '</button>' +
        '</div>';
}

function afficherProduits() {
    if (typeof PRODUITS === 'undefined') return;
    document.querySelectorAll('.products-grid[data-categorie]').forEach(grille => {
        const categorie = grille.getAttribute('data-categorie');
        grille.innerHTML = PRODUITS.filter(p => p.categorie === categorie).map(carteBoutique).join('');
    });
    document.querySelectorAll('.products-grid[data-accueil]').forEach(grille => {
        grille.innerHTML = PRODUITS.filter(p => p.categorie === 'accueil').map(carteAccueil).join('');
    });
    document.querySelectorAll('[data-ajouter]').forEach(bouton => {
        bouton.addEventListener('click', () => ajouterAuPanier(bouton.getAttribute('data-ajouter')));
    });
}

/* ---------- BOUTIQUE : RECHERCHE, TRI, FILTRES, FAVORIS ---------- */

function lireFavoris() {
    try {
        return JSON.parse(localStorage.getItem('favoris')) || [];
    } catch (e) {
        return [];
    }
}

function nomCarte(carte) {
    const t = carte.querySelector('.product-title');
    return t ? t.textContent.trim() : '';
}

function cleCarte(carte) {
    return carte.getAttribute('data-id') || nomCarte(carte);
}

function prixCarte(carte) {
    const el = carte.querySelector('.product-price');
    if (!el) return 0;
    return parseFloat(el.textContent.replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
}

function initialiserBoutique() {
    const grille = document.querySelector('.shop-container .products-grid');
    if (!grille) return;

    const cartes = Array.from(grille.querySelectorAll('.product-card'));
    const ordreInitial = cartes.slice();

    const barre = document.createElement('div');
    barre.className = 'barre-outils';
    barre.innerHTML =
        '<input type="search" id="recherche" placeholder="🔍 Rechercher un produit...">' +
        '<select id="tri">' +
            '<option value="">Trier par...</option>' +
            '<option value="asc">Prix croissant</option>' +
            '<option value="desc">Prix décroissant</option>' +
            '<option value="nom">Nom (A-Z)</option>' +
            '<option value="nom-desc">Nom (Z-A)</option>' +
        '</select>' +
        '<label class="fav-only"><input type="checkbox" id="fav-seulement"> ❤️ Favoris</label>';
    grille.parentNode.insertBefore(barre, grille);

    const message = document.createElement('p');
    message.id = 'aucun-resultat';
    message.textContent = 'Aucun produit trouvé.';
    message.style.display = 'none';
    grille.parentNode.insertBefore(message, grille.nextSibling);

    let selectMarque = null;
    let curseurPrix = null;
    let etiquettesPrix = [];
    document.querySelectorAll('.sidebar .filter-section').forEach(section => {
        const titre = section.querySelector('.filter-title');
        if (!titre) return;
        const nomFiltre = titre.textContent.trim().toLowerCase();
        if (nomFiltre === 'marque') selectMarque = section.querySelector('select');
        if (nomFiltre === 'prix') {
            curseurPrix = section.querySelector('.range-slider');
            etiquettesPrix = section.querySelectorAll('.price-labels span');
        }
    });

    const prix = cartes.map(prixCarte);
    const prixMin = prix.length ? Math.floor(Math.min.apply(null, prix)) : 0;
    const prixMax = prix.length ? Math.ceil(Math.max.apply(null, prix)) : 0;
    function majEtiquettesPrix() {
        if (etiquettesPrix.length >= 2 && curseurPrix) {
            etiquettesPrix[0].textContent = '$' + prixMin;
            etiquettesPrix[1].textContent = "Jusqu'à $" + curseurPrix.value;
        }
    }
    if (curseurPrix && prixMax > prixMin) {
        curseurPrix.min = prixMin;
        curseurPrix.max = prixMax;
        curseurPrix.step = 1;
        curseurPrix.value = prixMax;
        majEtiquettesPrix();
    } else {
        curseurPrix = null;
    }

    function appliquer() {
        const texte = document.getElementById('recherche').value.toLowerCase().trim();
        const marque = selectMarque ? selectMarque.value.toLowerCase() : 'tous';
        const prixLimite = curseurPrix ? Number(curseurPrix.value) : Infinity;
        const tri = document.getElementById('tri').value;
        const favSeulement = document.getElementById('fav-seulement').checked;
        const favoris = lireFavoris();

        const liste = ordreInitial.slice();
        if (tri === 'asc') liste.sort((a, b) => prixCarte(a) - prixCarte(b));
        else if (tri === 'desc') liste.sort((a, b) => prixCarte(b) - prixCarte(a));
        else if (tri === 'nom') liste.sort((a, b) => nomCarte(a).localeCompare(nomCarte(b), 'fr'));
        else if (tri === 'nom-desc') liste.sort((a, b) => nomCarte(b).localeCompare(nomCarte(a), 'fr'));

        let visibles = 0;
        liste.forEach(carte => {
            grille.appendChild(carte);
            const desc = carte.querySelector('.product-desc');
            const contenu = (nomCarte(carte) + ' ' + (desc ? desc.textContent : '')).toLowerCase();
            const ok = contenu.includes(texte) &&
                       (marque === 'tous' || contenu.includes(marque)) &&
                       prixCarte(carte) <= prixLimite &&
                       (!favSeulement || favoris.includes(cleCarte(carte)));
            carte.style.display = ok ? '' : 'none';
            if (ok) visibles++;
        });
        message.style.display = visibles ? 'none' : 'block';
    }

    cartes.forEach(carte => {
        const cle = cleCarte(carte);
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'btn-favori';
        bouton.title = 'Ajouter aux favoris';
        bouton.textContent = lireFavoris().includes(cle) ? '❤️' : '🤍';
        bouton.addEventListener('click', () => {
            exigerConnexionEmail(() => {
                let favoris = lireFavoris();
                favoris = favoris.includes(cle) ? favoris.filter(x => x !== cle) : favoris.concat(cle);
                localStorage.setItem('favoris', JSON.stringify(favoris));
                bouton.textContent = favoris.includes(cle) ? '❤️' : '🤍';
                appliquer();
            });
        });
        carte.style.position = 'relative';
        carte.appendChild(bouton);
    });

    document.getElementById('recherche').addEventListener('input', appliquer);
    document.getElementById('tri').addEventListener('change', appliquer);
    document.getElementById('fav-seulement').addEventListener('change', appliquer);
    if (selectMarque) selectMarque.addEventListener('change', appliquer);
    if (curseurPrix) {
        curseurPrix.addEventListener('input', () => { majEtiquettesPrix(); appliquer(); });
    }
}

/* ---------- DÉMARRAGE ---------- */

document.addEventListener('DOMContentLoaded', () => {
    injecterStyles();
    mettreAJourAffichageCompte();
    afficherProduits();
    mettreAJourCompteurPanier();
    initialiserBoutique();
    ajouterBoutonWhatsApp();
});
