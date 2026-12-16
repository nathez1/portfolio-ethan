// Tout le contenu du portfolio. Modifier ici, puis lancer : node build.mjs
const WEBIA = "https://nathez1.github.io/webia/";

export const person = { email: "pierreethan2@gmail.com", tel: "07 82 93 40 69", telHref: "+33782934069" };

export const sites = [
  { id: "seve", name: "Sève", type: "Mobilier", size: "big", ai: true, img: "site-seve.webp", url: "projets/seve-studio/index.html", text: "Un atelier de mobilier d'auteur. On choisit la teinte du fauteuil directement sur la page, puis on découvre la collection et l'atelier." },
  { id: "brut", name: "Brut", type: "Burgers", size: "s", ai: true, img: "site-brut.webp", url: "projets/brut-burger/index.html", text: "Un restaurant de smash burgers à Paris. Typo énorme, couleurs chaudes, carte et panier." },
  { id: "sole", name: "Sole", type: "Sneakers", size: "s", ai: true, img: "site-sole.webp", url: "projets/sole/index.html", text: "Une marketplace de sneakers entre particuliers, avec les paires à vendre, leur état et leur prix." },
  { id: "webia", name: "Webia", type: "Agence web", size: "s", ai: true, img: "site-webia.webp", url: WEBIA, text: "Le site de mon agence web pour les TPE et les indépendants : offres, tarifs, réalisations et demande de devis." },
  { id: "voltcore", name: "Voltcore", type: "Composants PC", size: "s", ai: true, img: "site-voltcore.webp", url: "projets/voltcore/index.html", text: "Une boutique de composants PC, avec catalogue, benchmarks et configurateur." },
  { id: "nova", name: "Nova", type: "Audio", size: "s", ai: true, img: "site-nova.webp", url: "projets/nova-audio/index.html", text: "Une marque de casques et d'écouteurs. L'histoire du produit se raconte au fil du défilement." },
  { id: "eclat", name: "Éclat", type: "Bijoux", size: "wide", ai: true, img: "site-eclat-wide.webp", url: "projets/eclat/index.html", text: "Une marketplace de bagues entre particuliers. Cinq récits, cinq ambiances, et un parcours pour vendre sa bague." },
];

// Une phrase par ligne. « soft: true » affiche la phrase en gris.
export const about = [
  { text: "Je suis Ethan, basé à Bagneaux-sur-Loing, en Seine-et-Marne." },
  { text: "Créateur de contenu et webdesigner, je cherche un poste en marketing digital.", soft: true },
  { text: "J'écris, je filme et je monte mes vidéos moi-même." },
  { text: "Je dessine aussi les visuels et je crée les sites web.", soft: true },
  { text: "J'ai commencé par un bac STI2D, côté programmation, avant un bachelor marketing digital à MyDigitalSchool." },
  { text: "En alternance, j'ai fait la communication d'un camping, d'un supermarché et d'une ressourcerie.", soft: true },
  { text: "En stage, j'ai travaillé sur des pages web, des maquettes et des supports imprimés." },
  { text: "À côté, je tourne des vidéos UGC pour des marques comme Bag Adventure et Urban Circus.", soft: true },
  { text: "J'ai aussi créé Webia, mon agence web pour les TPE et les indépendants." },
  { text: "À l'aise face caméra, j'adapte également des scripts en anglais.", soft: true },
  { text: "À chaque projet, je cherche le ton juste pour la marque et pour son public." },
];

export const skills = [
  { name: "CRÉATION DE CONTENU", img: "v-bag2.webp", items: ["Contenus TikTok, Instagram, Facebook et LinkedIn", "Vidéos UGC", "Démonstrations, unboxings et témoignages", "Scripts publicitaires", "Hooks et appels à l'action", "Face caméra et voix off", "Montage vidéo dynamique", "Sous-titres et éléments graphiques", "Visuels, affiches et publications"] },
  { name: "RÉSEAUX SOCIAUX", img: "camping-copines.webp", items: ["Community management", "Animation de communautés", "Planification et publication", "Calendriers éditoriaux", "Adaptation à chaque plateforme", "Modération et interactions", "Communication multicanale", "Campagnes de communication"] },
  { name: "MARKETING DIGITAL", img: "v-telecom.webp", items: ["Stratégies social media", "Besoins et cibles", "Personas", "Messages adaptés à l'audience", "Angles marketing", "Veille concurrentielle et digitale", "Analyse des performances", "Suivi des vues et de l'engagement", "Optimisation des contenus"] },
  { name: "DESIGN ET WEB", img: "site-brut.webp", items: ["Identités visuelles", "Respect d'une charte graphique", "Webdesign et maquettes", "Pages et interfaces", "Photoshop, Illustrator et Figma", "CapCut, Premiere Pro et After Effects", "PowerPoint et outils Meta"] },
  { name: "GESTION DE PROJET", img: "v-packfocus.webp", items: ["Plusieurs projets en parallèle", "Organisation des étapes", "Respect des délais", "Priorisation des missions", "Tournages et livrables", "Coordination clients et collaborateurs"] },
  { name: "RELATION CLIENT", img: "v-agence.webp", items: ["Analyse du brief", "Conseil et concepts créatifs", "Communication professionnelle", "Demandes et révisions", "Fidélisation", "Prospection B2B"] },
];

export const videos = [
  { id: "bag2", brand: "Bag Adventure", title: "Le sac de voyage", time: "0:26" },
  { id: "urban1", brand: "Urban Circus", title: "La veste Rainbow, de nuit", time: "0:25" },
  { id: "packfocus", brand: "Pack Focus", title: "Tirelire et e-book", time: "0:21" },
  { id: "bag1", brand: "Bag Adventure", title: "Le dialogue", time: "0:51" },
  { id: "telecom", brand: "Comparateur", title: "Internet et mobile", time: "0:23" },
  { id: "agence", brand: "Agence web", title: "Votre site vous dessert", time: "0:24" },
  { id: "urban2", brand: "Urban Circus", title: "Les trajets à vélo", time: "0:27" },
  { id: "bag3", brand: "Bag Adventure", title: "Le spot de marche", time: "0:36" },
  { id: "brickly", brand: "Brickly", title: "L'IA dans l'immobilier", time: "1:17" },
];

export const ugcMore = [
  { brand: "Campagne IA", text: "18 vidéos, scripts adaptés en français et en anglais, montage et couvertures." },
  { brand: "TokPilot.io", text: "10 scripts UGC et recherche de hooks pour un agent IA dédié à TikTok." },
  { brand: "Eagle Lock", text: "Unboxing, installation et démonstration du produit." },
  { brand: "Vocal Image", text: "Application mobile : face caméra, voix off et écran enregistré." },
  { brand: "Next-Part", text: "3 hooks publicitaires pour capter l'attention dès les premières secondes." },
];

// Expérience UGC : chiffres clés, puis une phrase par ligne dans chaque bloc.
export const ugcStats = [
  { value: "200+", label: "vidéos livrées" },
  { value: "100+", label: "marques accompagnées" },
  { value: "2M+", label: "de vues cumulées" },
  { value: "4,9/5", label: "sur Fiverr, 65 avis" },
];

export const ugcStory = [
  { title: "Ce que je fais", items: [
    "Je crée des vidéos pour des marques, dans le style naturel de TikTok et d'Instagram.",
    "Je trouve l'angle, j'écris le script, je tourne face caméra ou en voix off, puis je monte et je sous-titre.",
    "J'ai fait des unboxings, des démonstrations, des témoignages, des dialogues et des présentations d'applications.",
    "Je prépare souvent plusieurs accroches pour que la marque puisse les comparer.",
  ] },
  { title: "Comment je travaille avec les clients", shots: [
    { img: "c-message.webp", alt: "Message d'une cliente, en anglais, qui commande 6 vidéos en français", caption: "Une cliente me commande 6 vidéos en français" },
  ], items: [
    "Je commence par le brief : le produit, la cible, le message et le réseau visé.",
    "Je propose ensuite des idées et un script, avant de sortir la caméra.",
    "Je dis clairement ce qui est prévu et pour quand.",
    "Si le client veut une retouche, on en parle et je corrige.",
    "J'échange en français, et par écrit en anglais avec les clients internationaux.",
  ] },
  { title: "Les résultats", shots: [
    { img: "c-vues.webp", alt: "Vidéo d'Ethan affichant 1,4 million de vues", caption: "1,4 M de vues" },
    { img: "c-sponso.webp", alt: "Publicité FreePrints sur Instagram, 17,2 K j'aime", caption: "Une publicité FreePrints" },
  ], items: [
    "Une de mes vidéos a atteint 1,4 million de vues, une autre 877 000.",
    "Pour Pôle Démarches, j'ai livré 10 vidéos, dont une à environ 1 million de vues et une à 250 000.",
    "L'appel à l'action demandait de commenter « je suis intéressé », et beaucoup de gens l'ont fait.",
    "Sur Fiverr, je suis vendeur Level 2.",
  ] },
  { title: "Ce que ça m'a apporté", stacked: true, shots: [
    { img: "c-fiverr.webp", alt: "Page Fiverr d'Ethan, vendeur Level 2, 4,9 sur 5 avec 65 avis", caption: "Ma page Fiverr" },
    { img: "c-commandes.webp", alt: "Statistiques Fiverr : 61 193 affichages, 379 clics et 16 commandes en 30 jours", caption: "16 commandes en 30 jours" },
  ], items: [
    "J'ai appris à capter l'attention dès les premières secondes.",
    "Je sais m'adapter vite à un produit, à un ton et à un public que je ne connais pas.",
    "Je gère plusieurs projets en même temps, avec des délais à tenir.",
    "Et je suis à l'aise face caméra comme face à un client.",
  ] },
];

// « ai: true » affiche la mention « créé avec l'IA » sur l'image.
export const posters = [
  { name: "La Rivière Dorée", type: "Automne", ai: true, img: "camping-automne.webp", alt: "Affiche « L'automne arrive au camping », feuilles d'érable sur papier beige" },
  { name: "La Rivière Dorée", type: "Entre copines", ai: true, img: "camping-copines.webp", alt: "Affiche rouge « Vacances entre copines »" },
  { name: "La Rivière Dorée", type: "Petit déj'", ai: true, img: "camping-petitdej.webp", alt: "Affiche « Le petit déj' qui lance la journée »" },
];

export const designs = [
  { name: "For the win", type: "Affiche", img: "forthewin.webp", ratio: 0.750, alt: "Affiche rouge et noire d'une joueuse de badminton en mouvement" },
  { name: "DJ Samuel MGK", type: "Identité", img: "mgk.webp", ratio: 1.667, alt: "Planche d'identité : logo MGK, palette bleue, typographie et maquettes" },
  { name: "DJ Samuel MGK", type: "Recherches de logo", img: "d-mgk-pistes.webp", ratio: 2.462, alt: "Six propositions de logo pour DJ Samuel MGK" },
  { name: "Naufrage", type: "Logo", img: "naufrage.webp", ratio: 2.000, alt: "Logo Naufrage, lettres blanches fondues sur fond noir" },
  { name: "Naufrage", type: "Maquette web", img: "d-naufrage-site.webp", ratio: 0.462, alt: "Maquette sombre du site de l'association Naufrage" },
  { name: "Naufrage", type: "T-shirt", img: "d-naufrage-tee.webp", ratio: 1.718, alt: "T-shirt gris avec le logo Naufrage" },
  { name: "IGN", type: "Couverture", img: "ign.webp", ratio: 0.706, alt: "Couverture de rapport avec une carte de France en pictogrammes verts" },
  { name: "IGN", type: "Sommaire", img: "d-ign-2.webp", ratio: 0.707, alt: "Sommaire vert du rapport d'activité de l'IGN" },
  { name: "IGN", type: "Infographie", img: "d-ign-13.webp", ratio: 0.707, alt: "Infographie en roue du projet managérial des géocommuns" },
  { name: "Rap battle", type: "Affiche", img: "d-rapbattle.webp", ratio: 0.706, alt: "Affiche noir et blanc d'une rap battle, avec une silhouette et des typos découpées" },
  { name: "Rémi", type: "Maquette web", img: "remi.webp", ratio: 0.847, alt: "Maquette d'un site de transport, bleu nuit et jaune" },
  { name: "Rémi", type: "Parcours d'achat", img: "d-remi-achat.webp", ratio: 2.732, alt: "Quatre écrans pour recharger sa carte de transport" },
  { name: "Nathez", type: "Typographie", img: "d-nathez.webp", ratio: 0.643, alt: "Mot Nathez en lettres violettes qui coulent sur fond noir" },
  { name: "French UGC creator", type: "Miniature", img: "d-ugc.webp", ratio: 1.780, alt: "Miniature « French male UGC creator », Ethan et un téléphone" },
  { name: "Mon CV", type: "Mise en page", img: "d-cv.webp", ratio: 0.707, alt: "CV d'Ethan Pierre en noir et blanc, style collage sur papier quadrillé" },
  { name: "DJ Samuel MGK", type: "Trois univers", img: "d-mgk-decli.webp", ratio: 0.905, alt: "Trois pistes d'identité déclinées en logos, réseaux sociaux et objets" },
  { name: "Ville de Yèbles", type: "Affiche", img: "d-cmj.webp", ratio: 0.708, alt: "Affiche pour les élections du conseil municipal des jeunes" },
  { name: "MT Nettoyage", type: "Logo", img: "d-mt.webp", ratio: 1.779, alt: "Logo MT Nettoyage avec une voiture et une éponge" },
  { name: "IGN", type: "Recherches de couverture", img: "d-ign-pistes.webp", ratio: 2.290, alt: "Trois pistes de couverture pour le rapport d'activité 2024" },
  { name: "IGN", type: "Page intérieure", img: "d-ign-4.webp", ratio: 0.707, alt: "Page « La transformation publique à l'IGN »" },
  { name: "IGN", type: "Ouverture de chapitre", img: "d-ign-8.webp", ratio: 0.707, alt: "Page « Le projet managérial des géocommuns »" },
  { name: "Naufrage", type: "Typographie", img: "d-naufrage-typo.webp", ratio: 1.000, alt: "Quatre versions colorées du logo Naufrage et son alphabet" },
  { name: "Nathez", type: "Bannière", img: "d-banniere.webp", ratio: 5.556, alt: "Bannière de chaîne Nathez, bleue et orange" },
];

export const jobs = [
  { year: "2026", role: "Responsable communication", company: "Camping La Rivière Dorée", meta: "Alternance, Bagneaux-sur-Loing", items: ["Gestion de la communication digitale du camping", "Publications pour Instagram, Facebook et LinkedIn", "Visuels, affiches et supports promotionnels", "Création d'un calendrier éditorial", "Valorisation des hébergements, des activités et des services"] },
  { year: "2026", role: "Community manager", company: "Intermarché", meta: "Alternance, Châlette-sur-Loing", items: ["Contenus pour les réseaux sociaux du magasin", "Mise en avant des produits, des promotions et des événements", "Photographies et vidéos", "Planification et publication des contenus", "Communication adaptée à l'identité de l'enseigne", "Animation de la communauté locale"] },
  { year: "2025", role: "Chargé de communication digitale", company: "Au Grenier du Loing", meta: "Alternance, Nemours", items: ["Gestion du pôle digital de la ressourcerie", "Création et programmation de contenus pour les réseaux sociaux", "Gestion du compte Vinted « Les Fripes du Grenier »", "Photographie, tri, mise en ligne et valorisation des produits", "Communication autour du réemploi et de l'insertion professionnelle"] },
  { year: "2025", role: "Webdesigner et graphiste", company: "Edeny Agency", meta: "Stage de 3 mois", items: ["Création et amélioration de pages web sur Bubble.io", "Formulaires, pop-ups et interfaces", "Maquettes et éléments graphiques", "Participation à la définition de personas", "Veille concurrentielle et analyse de plateformes", "Amélioration de la lisibilité et de l'expérience utilisateur"] },
  { year: "2024", role: "Graphiste", company: "Thomas Lossie", meta: "Stage de 2 mois", items: ["Supports de communication print et digitaux", "Photoshop, Illustrator, InDesign et Figma", "Projets pour différents clients", "Mise en page de documents professionnels", "Respect des chartes graphiques et des demandes clients"] },
  { year: "2023", role: "Équipier polyvalent", company: "McDonald's", meta: "Avon", items: ["Accueil et service des clients", "Gestion des commandes et respect des procédures", "Travail en équipe dans un environnement dynamique", "Formation et accompagnement des nouveaux collaborateurs", "Transmission des méthodes de travail", "Gestion des priorités en période de forte activité"] },
];

export const studies = [
  { name: "Bachelor Marketing Digital", meta: "MyDigitalSchool, Melun, 2023 à 2026", items: ["Stratégies de communication digitale", "Gestion et animation des réseaux sociaux", "Contenus visuels et audiovisuels", "Calendriers éditoriaux", "Analyse de marché et veille concurrentielle", "Personas et publics cibles", "Analyses SWOT, PESTEL et concurrentielles", "Suivi des performances et KPI", "Projets individuels et collectifs", "Campagnes multicanales"] },
  { name: "Bac STI2D, option SIN", meta: "Lycée La Fayette, 2020 à 2023, mention assez bien", items: ["Programmation et solutions numériques", "Compréhension des systèmes informatiques", "Conception de projets techniques", "Recherche de solutions à une problématique", "Travail en équipe et répartition des missions", "Présentation et argumentation d'un projet", "Outils numériques et technologiques", "Logique, autonomie et capacité d'analyse"] },
];

export const languages = [
  { name: "Français", meta: "Langue maternelle", items: ["Excellente maîtrise à l'écrit et à l'oral", "Scripts, publications, emailing et supports professionnels", "Présentation de projets et prise de parole face caméra", "Ton adapté à la cible, à la marque et au réseau social"] },
  { name: "Anglais", meta: "Niveau B2, TOEIC", items: ["Compréhension de briefs et de demandes professionnelles", "Échanges écrits avec des clients internationaux", "Adaptation et traduction de scripts publicitaires", "Contenus et voix off simples", "Conversation dans un contexte professionnel"] },
];

export const tools = ["Photoshop", "Illustrator", "InDesign", "Premiere Pro", "After Effects", "CapCut", "Figma", "Canva", "Claude", "ChatGPT", "Meta Business Suite", "Word", "Excel", "PowerPoint", "Google Workspace"];
