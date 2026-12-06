// produits.js - CATALOGUE DE LA BOUTIQUE TECH AVENIR
// C'est le SEUL endroit à modifier pour changer un prix, un stock ou un produit.
// Les pages Boutique1, Boutique2, Boutique3 et PAGE2 se remplissent toutes seules.
//
// Pour chaque produit :
//   id        : identifiant unique (sans accents), ne le changez pas une fois le site en ligne
//   categorie : "portables" (Boutique1), "bureau" (Boutique2), "accessoires" (Boutique3)
//               ou "accueil" (produits phare de la page d'accueil)
//   titre     : le titre affiché sur la carte
//   desc      : la description affichée sous le titre
//   prix      : le prix en dollars, SANS le signe $ (exemple : 1899)
//   nom       : le nom complet qui apparaît dans le panier et dans le message WhatsApp
//   image     : le nom exact du fichier photo (même dossier que les pages)
//   alt       : courte description de la photo
//   stock     : "en-stock" (vert), "faible" (rouge, Stock Faible) ou "rupture" (bouton bloqué)
//
// Pour AJOUTER un produit : copiez une ligne, collez-la dans la bonne catégorie,
// puis changez les valeurs (gardez la virgule à la fin de la ligne).
// Pour SUPPRIMER un produit : effacez sa ligne.
 
const PRODUITS = [
    // ----- PC PORTABLES (Boutique1.html) -----
    { id: "stealth-x", categorie: "portables", titre: "Stealth Blade X", desc: "Core i9, RTX 4080", prix: 1899, nom: "Stealth Blade X", image: "stealth black 1.png", alt: "Laptop", stock: "en-stock" },
    { id: "asus-vivobook", categorie: "portables", titre: "Asus", desc: "Vivobook 15,6\"", prix: 2499, nom: "Asus Vivobook", image: "Asus.jpg", alt: "Laptop", stock: "en-stock" },
    { id: "razer-15", categorie: "portables", titre: "Razer Blade 15", desc: "Modèle (RZ09-0369BF22)", prix: 2499, nom: "Razer Blade 15", image: "Razer.jpeg", alt: "Laptop", stock: "en-stock" },
    { id: "acer-nitro", categorie: "portables", titre: "Acer", desc: "Nitro 5, I9", prix: 1899, nom: "Acer Nitro 5", image: "Acer.jpg", alt: "Laptop", stock: "en-stock" },
    { id: "stealth-x-faible", categorie: "portables", titre: "Stealth Blade X", desc: "Core i9, RTX 4080", prix: 1899, nom: "Stealth Blade X (Faible)", image: "stealth blade.png", alt: "Laptop", stock: "faible" },
    { id: "msi-raider", categorie: "portables", titre: "MSI I9", desc: "Raider GE78HX 13 VI", prix: 1899, nom: "MSI Raider I9", image: "Msi-raider.jpg", alt: "Laptop", stock: "en-stock" },
    { id: "samsung-galaxy", categorie: "portables", titre: "Samsung Galaxy", desc: "ARM Windows 10", prix: 2499, nom: "Samsung Galaxy", image: "samsung.jpg", alt: "Laptop", stock: "en-stock" },
    { id: "hp-elitebook", categorie: "portables", titre: "HP elitebook", desc: "Core i7, tactile", prix: 1899, nom: "HP Elitebook", image: "hp-elitebook.jpg", alt: "Laptop", stock: "faible" },
    { id: "hp-monitor", categorie: "portables", titre: "hp Monitor M", desc: "Écran Gaming 4K", prix: 1899, nom: "HP Monitor M", image: "monitor.jpg", alt: "Moniteur", stock: "en-stock" },
    { id: "dell-inspiron", categorie: "portables", titre: "Dell inspiron", desc: "5406/i9, 11ème GEN", prix: 2499, nom: "Dell Inspiron", image: "Pc-portable-dell-inspiron-5406-i7-11e-gen-8go.jpg", alt: "Laptop", stock: "faible" },
    { id: "windows-laptop", categorie: "portables", titre: "windows laptop 2", desc: "Intel core i7", prix: 1599, nom: "Windows Laptop 2", image: "windows.jpg", alt: "Laptop", stock: "en-stock" },
    { id: "Lenovo", categorie: "portables", titre: "Lenovo", desc: "Ideapad 3 15.6", prix: 2499, nom: "Lenovo Ideapad 3", image: "Lenovo-4.jpg", alt: "PC Fixe", stock: "faible" },
 
    // ----- PC DE BUREAU (Boutique2.html) -----
    { id: "HP Intel", categorie: "bureau", titre: "HP intel", desc: "ProOne 440 G9", prix: 225, nom: "HP Intel ProOne 440 G9", image: "hp intel.png", alt: "pc du bureau", stock: "en-stock" },
    { id: "HP I3", categorie: "bureau", titre: "HP", desc: "I3 290", prix: 660, nom: "HP I3 290", image: "hp-290-g4-i3.webp", alt: "PC bureau hp2", stock: "en-stock" },
    { id: "Samsung", categorie: "bureau", titre: "Samsung One 7", desc: "Intel 5125H, Core Ultra 5225H", prix: 1000, nom: "Samsung Intel 512H", image: "samsung.jpg", alt: "PC de bureau", stock: "en-stock" },
    { id: "Acer", categorie: "bureau", titre: "Acer pc de bureau", desc: "Veriton i3 8e Gén., 4 Go", prix: 200, nom: "Acer version I3", image: "ACER BUREAU.jpg", alt: "PC de bureau", stock: "en-stock" },
    { id: "acer-aspir-x3900", categorie: "bureau", titre: "Acer", desc: "Aspire X3900", prix: 500, nom: "Acer Aspir X3900", image: "acer-aspire-x3900-2k7s-1-768x512.jpg", alt: "Laptop", stock: "faible" },
    { id: "lenovo-s510", categorie: "bureau", titre: "LENOVO S510", desc: "DUAL CORE / 4GO", prix: 99, nom: "Lenovo S510", image: "pc-de-bureau-lenovo-s510-dual-core-4go.jpg", alt: "PC de bureau", stock: "en-stock" },
    { id: "Positivo", categorie: "bureau", titre: "Ordinateur Positivo", desc: "Intel, Dual core 4GB", prix: 249, nom: "Ordinateur Positivo", image: "positivo.jpg", alt: "PC Fixe", stock: "en-stock" },
    { id: "Asus All One", categorie: "bureau", titre: "Pc All one Asus", desc: "A5702 I5 13Gèn", prix: 250, nom: "Pc All One Asus", image: "pc-all-in-one-asus-a5702-i5-13gen-16go-512go-ssd-windows-11.jpg", alt: "Laptop", stock: "faible" },
    { id: "Monitor", categorie: "bureau", titre: "hp Monitor M", desc: "Core i9, RTX 4080", prix: 600, nom: "HP Monitor", image: "monitor.jpg", alt: "Écran", stock: "en-stock" },
    { id: "Apple", categorie: "bureau", titre: "Apple", desc: "iMac 21.5\"", prix: 300, nom: "Apple Imac 21.5", image: "apple-imac.png", alt: "PC Fixe", stock: "faible" },
    { id: "MICROSOFT", categorie: "bureau", titre: "MICROSOFT", desc: "Core 17 / 1TO", prix: 350, nom: "MICROSOFT Core 17", image: "microsoft-surface-studio-4.jpg", alt: "PC Fixe", stock: "faible" },
    { id: "PC GAMER", categorie: "bureau", titre: "PC Gamer G1", desc: "AMD Ryzen", prix: 2499, nom: "Pc Gamer AMD Ryzen", image: "gamer Ryzer.jpg", alt: "PC Fixe", stock: "faible" },
 
    // ----- ACCESSOIRES (Boutique3.html) -----
    { id: "Souris", categorie: "accessoires", titre: "Souris Gaming", desc: "", prix: 95, nom: "Souris Gaming", image: "Souris gaming set (1).jpg", alt: "souris", stock: "faible" },
    { id: "AirPods", categorie: "accessoires", titre: "Air Pods", desc: "AirPods Pro", prix: 30, nom: "AirPods Pro", image: "Air pods.jpg", alt: "Air pods", stock: "en-stock" },
    { id: "Enceintes", categorie: "accessoires", titre: "Enceintes Actives", desc: "FENRIS A4 paire", prix: 50, nom: "Enceintes Actives", image: "Encintes.jpg", alt: "Enceintes paire", stock: "en-stock" },
    { id: "DisqueDur", categorie: "accessoires", titre: "Disque Dur externe", desc: "capacité 1To", prix: 100, nom: "Disque Dur 1TO", image: "disque dur.jpg", alt: "Disque dur", stock: "en-stock" },
    { id: "Sony", categorie: "accessoires", titre: "Sony casques", desc: "INZONE H6 Air", prix: 19, nom: "Sony Casques", image: "casques.webp", alt: "casques", stock: "faible" },
    { id: "GPU", categorie: "accessoires", titre: "Composants GPU", desc: "", prix: 90, nom: "Composants GPU", image: "composant GPU.jpg", alt: "composant GPU", stock: "en-stock" },
    { id: "6 Accessoir", categorie: "accessoires", titre: "6 Accessoires", desc: "", prix: 50, nom: "6 accessoires", image: "Accessoires.jpg", alt: "Accessoirs", stock: "en-stock" },
    { id: "Docking station", categorie: "accessoires", titre: "Docking Station", desc: "Dell 470-AFKL Adapter", prix: 18, nom: "Docking station Dell", image: "Aptateur.jpg", alt: "adaptateur", stock: "faible" },
    { id: "Chargeur Pc", categorie: "accessoires", titre: "Chargeur PC", desc: "Tous", prix: 9, nom: "chargeur PC", image: "chargeur.jpg", alt: "chargeur", stock: "en-stock" },
    { id: "Imprimentes", categorie: "accessoires", titre: "Imprimantes", desc: "toutes", prix: 299, nom: "Imprimante", image: "imprimantes.jpg", alt: "imprimantes", stock: "en-stock" },
    { id: "volent", categorie: "accessoires", titre: "Volant de course", desc: "", prix: 29, nom: "Volant de course", image: "volant-de-course-avec-pedales-logitech-g-g923-pour-pc-playstation-4-et-5-450x450.jpg", alt: "PC Fixe", stock: "faible" },
    { id: "Kit Gamer accessoires", categorie: "accessoires", titre: "Kit Gamer accessoires", desc: "", prix: 260, nom: "Kit Gamer accessoires", image: "brouillon-auto.jpg", alt: "kit gamer", stock: "faible" },
 
    // ----- PRODUITS PHARE DE L'ACCUEIL (PAGE2.html) -----
    { id: "Gamer", categorie: "accueil", titre: "Gamer Elite", desc: "Intel i7 / 16Go", prix: 500, nom: "Gamer Elite Intel i7", image: "Gamer elite.jpg", alt: "Gamer Elite", stock: "en-stock" },
    { id: "Station de travail", categorie: "accueil", titre: "Station de Travail", desc: "Ryzen 7 / 32Go", prix: 709, nom: "Station de travail Ryzen", image: "station-de-travail.jpg", alt: "Station de Travail", stock: "en-stock" },
    { id: "UltraBook", categorie: "accueil", titre: "UltraBook M3", desc: "M3 Chip / 8Go", prix: 100, nom: "UltraBook M3", image: "utrabook.jpg", alt: "UltraBook M3", stock: "en-stock" },
];
