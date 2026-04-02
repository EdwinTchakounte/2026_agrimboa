export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  sources: { label: string; url: string }[];
}

export const articles: Article[] = [
  {
    id: "cacao-production-record-cameroun",
    title: "Le Cameroun bat son record de production cacaoyere avec 309 518 tonnes",
    excerpt: "La campagne 2024-2025 marque un tournant historique pour la filiere cacao camerounaise, avec une hausse de 13% et des prix bord champ atteignant 5 400 FCFA/kg.",
    content: `La campagne cacaoyere 2024-2025 restera dans les annales de l'agriculture camerounaise. Avec une production record de 309 518 tonnes, le Cameroun confirme sa position de 5e producteur mondial de cacao et affiche une croissance de 13% par rapport a la campagne precedente.

Les prix bord champ ont oscille entre 3 210 et 5 400 FCFA le kilogramme, offrant aux producteurs des revenus significativement superieurs aux annees precedentes. Cette performance s'explique par plusieurs facteurs : l'amelioration des techniques culturales, le rajeunissement des vergers et l'accompagnement renforce du MINADER.

La transformation locale progresse egalement. Avec le lancement de l'usine Samen Industry a Bare Bakem (capacite de 32 000 tonnes/an), le Cameroun compte desormais six unites industrielles de broyage. Le taux de transformation locale atteint 35%, un signal fort pour la creation de valeur ajoutee sur le territoire national.

Chez AgriMboa, nous accompagnons cette dynamique en connectant directement les producteurs de cacao aux acheteurs locaux et internationaux, eliminant les intermediaires qui captaient jusqu'a 60% de la valeur. Notre vitrine diaspora permet desormais aux acheteurs en Europe et en Amerique du Nord de commander du cacao grade 1 directement depuis nos producteurs certifies.

La campagne 2025-2026, lancee officiellement a Mbankomo, s'annonce prometteuse malgre les previsions de suroffre mondiale qui pourraient exercer une pression sur les prix a l'export. Le defi pour les producteurs camerounais sera de maintenir la qualite qui fait leur reputation tout en s'adaptant aux nouvelles exigences du Reglement europeen sur la deforestation (RDUE) qui entre en application progressivement.`,
    category: "Filiere cacao",
    date: "2026-03-15",
    readTime: "5 min",
    author: "AgriMboa",
    sources: [
      { label: "Investir au Cameroun — Production record de 309 518 tonnes", url: "https://www.investiraucameroun.com/agriculture/0708-22321-cacao-le-cameroun-affiche-une-production-record-de-309-518-tonnes-13-au-cours-de-la-campagne-2024-2025" },
      { label: "Azna Press — 35% de transformation locale avec cinq usines", url: "https://aznapress.com/cacao-35-de-transformation-locale-au-cameroun-avec-cinq-usines-industrielles/" },
      { label: "CED Cameroun — RDUE et justice sociale pour les producteurs", url: "https://cedcameroun.org/evenements/atelier/rdue-cacao-et-justice-sociale-cap-sur-2026-avec-les-petits-producteurs-camerounais/" },
    ],
  },
  {
    id: "cafe-robusta-depasse-cacao",
    title: "Seisme agricole : le cafe robusta depasse le cacao pour la premiere fois au Cameroun",
    excerpt: "Evenement historique dans les filieres agricoles camerounaises : le cafe robusta a surpasse le cacao en valeur, tant a l'export qu'aux prix payes aux producteurs.",
    content: `Le 3 mars 2026 a marque un evenement sans precedent dans l'histoire agricole du Cameroun : pour la premiere fois, le cafe robusta a depasse le cacao en valeur. Un veritable seisme qui redistribue les cartes du secteur agricole national et ouvre de nouvelles perspectives pour les producteurs.

La production commercialisee de cafe en 2025 a atteint 11 637 tonnes, en hausse de 10% par rapport a l'annee precedente, pour une valeur de 3,5 milliards de FCFA. Cette dynamique s'explique par la montee des cours mondiaux du robusta, poussee par une demande asiatique en forte croissance et des conditions climatiques defavorables au Bresil et au Vietnam.

Pour les producteurs camerounais, cette nouvelle donne represente une opportunite majeure de diversification. Les regions de l'Ouest et du Littoral, traditionnellement orientees vers le cacao, voient emerger un interet croissant pour la cafeiculture. Le poivre de Penja, seul produit africain a beneficier d'une Indication Geographique Protegee (IGP), contribue egalement au rayonnement des produits camerounais a l'international.

Lors du Salon International de l'Agriculture de Paris (SIAP 2026), du 21 fevrier au 1er mars, le Cameroun a mis en avant cette diversification avec un stand presentant cacao, cafe, poivre de Penja et autres produits de terroir. La diaspora camerounaise en France, estimee a plus de 300 000 personnes, a repondu present.

Sur AgriMboa, nous constatons deja cette tendance : les demandes de cafe de specialite depuis la diaspora ont augmente de maniere significative. Notre plateforme integre desormais des fiches produits detaillees avec tracabilite complete — de la parcelle au consommateur final — repondant aux exigences croissantes des marches internationaux en matiere de transparence.`,
    category: "Marche agricole",
    date: "2026-03-08",
    readTime: "5 min",
    author: "AgriMboa",
    sources: [
      { label: "Cameroun24 — Le cafe robusta depasse le cacao", url: "https://cameroun24.net/article/73014-au-cameroun-le-cafe-robusta-depasse-le-cacao-un-seisme-inedit-dans-les-filieres-agricoles.html" },
      { label: "Investir au Cameroun — SIAP 2026 a Paris", url: "https://www.investiraucameroun.com/agriculture/2602-23138-siap-2026-a-paris-le-cameroun-mise-sur-cacao-cafe-et-poivre-de-penja-pour-soutenir-ses-exportations" },
      { label: "Tresor — La filiere cacaoyere au Cameroun", url: "https://www.tresor.economie.gouv.fr/Articles/df25523c-af44-4c0f-8c9b-4154ca4e364a/files/54791643-180f-47ed-859a-cf945a2aa6e0" },
    ],
  },
  {
    id: "digitalisation-agriculture-afrique",
    title: "AgriTech en Afrique : la digitalisation augmente les rendements de 30 a 50%",
    excerpt: "Les solutions numeriques transforment l'agriculture africaine. Avec 60% de la population active dans le secteur, le potentiel de la technologie est immense mais les defis restent reels.",
    content: `L'agriculture represente plus de 23% du PIB de l'Afrique subsaharienne et emploie pres de 60% de la population active. Pourtant, les petits exploitants qui assurent jusqu'a 80% de la production alimentaire peinent encore a acceder aux intrants agricoles, aux financements et aux marches remunerateurs. C'est dans ce contexte que l'AgriTech africaine connait une croissance sans precedent.

Les etudes recentes du CIRAD (Centre de cooperation internationale en recherche agronomique pour le developpement) montrent que la digitalisation agricole peut augmenter les rendements de 30 a 50% grace a une meilleure gestion des sols, des ressources en eau et des intrants. Des startups comme Apollo Agriculture (Kenya), Twiga Foods (Kenya), Wi Agri (Cote d'Ivoire) et Esoko (Ghana) montrent la voie avec des solutions couvrant toute la chaine de valeur.

Le projet DigitOP, lance en avril 2024 en Cote d'Ivoire par l'INADES-Formation, illustre cette dynamique. Sur 30 mois, il vise a soutenir l'adoption des technologies numeriques par les organisations paysannes dans 20 regions du pays. Les premiers resultats montrent une amelioration significative de l'acces aux marches et une reduction des pertes post-recolte.

Le defi technologique reste neanmoins reel. Selon les donnees du CIRAD sur l'Afrique de l'Ouest, 60% des agriculteurs n'ont qu'un telephone simple (feature phone) et 20% n'en possedent pas du tout. Seuls 20% disposent d'un smartphone. Toute solution AgriTech doit donc etre concue pour fonctionner dans ces conditions.

Au Cameroun, AgriMboa s'inscrit dans cette dynamique avec une approche qui se distingue : nous ne nous contentons pas de digitaliser la vente. Notre ecosysteme couvre toute la chaine — production, stockage, transport, vente locale et internationale, formation et conseil par IA. L'application est concue pour fonctionner sur des appareils d'entree de gamme, avec une interface pensee pour des utilisateurs peu familiers du numerique.

Au Salon de l'Agriculture 2026 a Paris, 8 startups AgriTech africaines ont ete mises en avant par BPI France, confirmant l'interet croissant des investisseurs pour ce secteur a fort impact social.`,
    category: "AgriTech",
    date: "2026-02-20",
    readTime: "6 min",
    author: "AgriMboa",
    sources: [
      { label: "CIRAD — Appropriation du numerique dans l'agriculture ouest-africaine", url: "https://www.cirad.fr/les-actualites-du-cirad/actualites/2024/appropriation-du-numerique-dans-l-agriculture-ouest-africaine" },
      { label: "INADES-Formation — Projet DigitOP en Cote d'Ivoire", url: "https://www.inadesformation.net/en/digital-technology-an-opportunity-for-farmers-organizations-the-digitop-project-launched-in-cote-divoire/" },
      { label: "Digital Frontiers Institute — Digitalisation au service des petits exploitants", url: "https://digitalfrontiersinstitute.org/la-digitalisation-au-service-des-petits-exploitants-agricoles-en-afrique/" },
      { label: "BPI France — 8 startups AgriTech au Salon 2026", url: "https://bigmedia.bpifrance.fr/nos-dossiers/salon-de-lagriculture-2026-8-startups-agritech-a-suivre" },
    ],
  },
  {
    id: "pertes-post-recolte-cameroun",
    title: "30% de pertes post-recolte : comment le stockage connecte change la donne",
    excerpt: "Au Cameroun, pres d'un tiers des recoltes sont perdues entre le champ et le consommateur. Le stockage connecte et la logistique intelligente offrent une solution concrete.",
    content: `Selon la FAO, les pertes post-recolte en Afrique subsaharienne representent entre 20 et 40% de la production totale. Au Cameroun, ce chiffre atteint environ 30%, soit des milliards de FCFA de nourriture perdue chaque annee — un paradoxe dans un pays ou l'insecurite alimentaire touche encore des millions de personnes.

Les causes sont multiples et bien identifiees : manque d'infrastructures de stockage adapte, chaine du froid insuffisante pour les produits perissables, transport inadequat et absence de coordination entre les acteurs de la chaine. Un producteur de tomates de Bafoussam peut perdre la moitie de sa recolte avant qu'elle n'atteigne le marche de Douala, simplement faute de camion refrigere ou d'entrepot intermediaire.

Le Programme d'Appui au Renforcement de la Production Agricole du Cameroun (PARPAC), soutenu par la Banque Africaine de Developpement, a identifie le stockage comme l'un des leviers prioritaires pour ameliorer la securite alimentaire. Les initiatives gouvernementales du MINADER s'orientent de plus en plus vers la modernisation des infrastructures de conservation.

AgriMboa attaque ce probleme sur deux fronts. D'abord, notre module Stockage connecte permet aux proprietaires d'entrepots secs, de chambres froides et de silos de proposer leurs espaces sur la plateforme. Les producteurs peuvent reserver de l'espace en quelques clics, comparer les tarifs et suivre le taux d'occupation en temps reel. Le systeme de double validation et de paiement integre securise chaque transaction.

Ensuite, notre reseau Transport integre met en relation producteurs et transporteurs verifies, avec estimation de prix, suivi et systeme de commission transparent (4% AgriMboa). La combinaison stockage + transport reduit significativement le delai entre la recolte et la mise en marche.

Les premiers resultats de notre phase pilote sont encourageants : nos utilisateurs rapportent une amelioration notable de la qualite des produits a la livraison et une reduction des pertes qui, a terme, pourrait atteindre 15 a 20 points de pourcentage.`,
    category: "Innovation",
    date: "2026-02-10",
    readTime: "5 min",
    author: "AgriMboa",
    sources: [
      { label: "BAD — Programme PARPAC Cameroun (rapport d'achevement)", url: "https://www.afdb.org/en/documents/cameroon-programme-dappui-au-renforcement-de-la-production-agricole-au-cameroun-parpac-rapport-dachevement-de-projet" },
      { label: "Mordor Intelligence — Agriculture au Cameroun (taille du marche)", url: "https://www.mordorintelligence.com/fr/industry-reports/agriculture-in-cameroon-industry" },
      { label: "Africa Coeur News — Agriculture durable au Cameroun : initiatives et defis", url: "https://africacoeurnews.com/2025/03/27/agriculture-durable-au-cameroun-initiatives-et-defis/" },
    ],
  },
  {
    id: "ia-agronomique-cameroun",
    title: "L'IA au service des agriculteurs camerounais : notre vision et nos premiers pas",
    excerpt: "AgriMboa deploie un chatbot agronomique pour conseiller les producteurs au quotidien, et ambitionne d'aller plus loin avec la detection de maladies par image et la prediction de rendements.",
    content: `L'acces au conseil agronomique reste un luxe pour la majorite des petits producteurs camerounais. Avec un ratio d'environ 1 agronome pour 5 000 exploitants, la plupart des agriculteurs prennent des decisions critiques — traitement des maladies, choix des semences, gestion de l'eau — sans expertise professionnelle. C'est un frein majeur a la productivite et a la qualite des recoltes.

La revolution de l'intelligence artificielle, et en particulier des grands modeles de langage (LLM), ouvre des perspectives inedites pour democratiser l'acces au savoir agronomique. Comme le souligne un rapport recent de CIO Mag sur l'AgriTech en Afrique, "le numerique permet de repondre au defi de la securite alimentaire" en rendant accessible des expertises auparavant reservees aux grandes exploitations.

Aujourd'hui, AgriMboa propose un chatbot agronomique alimente par un modele de langage avance et contextualise pour l'agriculture camerounaise. Les producteurs peuvent poser leurs questions en francais — sur les maladies, les techniques culturales, les engrais, la meteo — et recevoir des conseils pratiques adaptes au contexte local. Ce chatbot est disponible 24h/24 directement dans l'application.

Nous sommes conscients que ce n'est qu'un premier pas. Notre feuille de route prevoit plusieurs evolutions ambitieuses que nous comptons deployer progressivement :

Detection de maladies par image : nous travaillons sur l'integration de la reconnaissance d'image pour permettre aux producteurs de photographier une plante malade et recevoir un diagnostic. Cette fonctionnalite est en cours de developpement et necessite l'entrainement de modeles sur des donnees specifiques aux cultures camerounaises.

Prediction de rendements : notre ambition est de croiser les donnees meteo, les historiques de production et les pratiques culturales pour estimer les rendements attendus. Ce module est dans notre feuille de route et sera deploye quand nous aurons suffisamment de donnees terrain.

Analyse des sols : a terme, nous souhaitons proposer des recommandations de cultures adaptees au type de sol de chaque parcelle. Cette fonctionnalite est a l'etude.

Notre approche est pragmatique : nous preferons deployer un chatbot qui fonctionne reellement et apporte une valeur immediate, plutot que de promettre des fonctionnalites qui ne sont pas encore pretes. Les experts agronomes partenaires restent disponibles via le module de consultations pour les cas complexes que l'IA ne peut pas encore traiter.

L'innovation africaine en agriculture avance pas a pas. Chez AgriMboa, nous sommes fiers de poser les premieres briques de cette transformation au Cameroun.`,
    category: "Intelligence Artificielle",
    date: "2026-01-28",
    readTime: "6 min",
    author: "AgriMboa",
    sources: [
      { label: "CIO Mag — AgriTech et securite alimentaire en Afrique", url: "https://cio-mag.com/agritech-quand-le-numerique-permet-de-repondre-au-defi-de-la-securite-alimentaire-en-afrique-et-dans-le-monde/" },
      { label: "Les Afriques — Innovations qui changent la vie des producteurs", url: "https://lesafriques.com/2025/09/agriculture-afrique-innovations-techniques-producteurs-agriculteurs-developpement-agritech/" },
      { label: "Farmonaut — Modernisation de l'agriculture au Cameroun", url: "https://farmonaut.com/africa/relance-agricole-au-cameroun-defis-et-strategies-pour-moderniser-la-production-agro-industrielle-en-2024" },
    ],
  },
];
