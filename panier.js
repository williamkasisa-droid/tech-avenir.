// panier.js - Tech Avenir (version complète)
// Panier, notification, affichage des produits, recherche, tri, filtres, favoris, bouton WhatsApp.
// À placer dans le MÊME dossier que les pages HTML, nom exact : panier.js
// Les produits et les prix se changent dans produits.js (pas ici).
 
// Numéro WhatsApp de la boutique (format international, sans + ni espaces)
const NUMERO_WHATSAPP = "243890140749";
const NOM_BOUTIQUE = "Tech Avenir";
 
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
 
// Le panier avec les prix et noms OFFICIELS du catalogue.
// Les produits en rupture ou inconnus sont retirés automatiquement.
function panierActualise() {
    const brut = lirePanier();
    if (typeof PRODUITS === 'undefined') return brut; // catalogue non chargé sur cette page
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
 
// Ajoute un produit. Appel normal : ajouterAuPanier('id-du-produit')
function ajouterAuPanier(id, nom, prix) {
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
}
 
// Met à jour le petit chiffre à côté du 🛒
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
    if (!grille) return; // pas une page de boutique
 
    const cartes = Array.from(grille.querySelectorAll('.product-card'));
    const ordreInitial = cartes.slice();
 
    // Barre de recherche / tri / favoris
    const barre = document.createElement('div');
    barre.className = 'barre-outils';
    barre.innerHTML =
        '<input type="search" id="recherche" placeholder="🔍 Rechercher un produit...">' +
        '<select id="tri">' +
            '<option value="">Trier par...</option>' +
            '<option value="asc">Prix croissant</option>' +
            '<option value="desc">Prix décroissant</option>' +
            '<option value="nom">Nom (A-Z)</option>' +
        '</select>' +
        '<label class="fav-only"><input type="checkbox" id="fav-seulement"> ❤️ Favoris</label>';
    grille.parentNode.insertBefore(barre, grille);
 
    const message = document.createElement('p');
    message.id = 'aucun-resultat';
    message.textContent = 'Aucun produit trouvé.';
    message.style.display = 'none';
    grille.parentNode.insertBefore(message, grille.nextSibling);
 
    // Filtres de la colonne de gauche : Marque et Prix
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
 
        let visibles = 0;
        liste.forEach(carte => {
            grille.appendChild(carte); // réordonne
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
 
    // Cœur ❤️ sur chaque produit
    cartes.forEach(carte => {
        const cle = cleCarte(carte);
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'btn-favori';
        bouton.title = 'Ajouter aux favoris';
        bouton.textContent = lireFavoris().includes(cle) ? '❤️' : '🤍';
        bouton.addEventListener('click', () => {
            let favoris = lireFavoris();
            favoris = favoris.includes(cle) ? favoris.filter(x => x !== cle) : favoris.concat(cle);
            localStorage.setItem('favoris', JSON.stringify(favoris));
            bouton.textContent = favoris.includes(cle) ? '❤️' : '🤍';
            appliquer();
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
    afficherProduits();
    mettreAJourCompteurPanier();
    initialiserBoutique();
    ajouterBoutonWhatsApp();
});
