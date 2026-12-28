// Banque de questions de CurioThéories. Ajoutez vos concepts ici.
const CONCEPTS = [
 {
  "id": "pythagore",
  "title": "Théorème de Pythagore",
  "correct": "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.",
  "wrong": [
   "Dans tout triangle, la somme des angles est 180°, et c'est ce que dit Pythagore.",
   "Il garantit que chaque triangle possède un cercle inscrit.",
   "Il concerne uniquement les triangles équilatéraux."
  ],
  "explain": "a² + b² = c². Fondamental en géométrie euclidienne pour calculer des distances.",
  "world": "Laboratoire d'Euclide"
 },
 {
  "id": "gravitation",
  "title": "Gravitation universelle",
  "correct": "Deux masses s'attirent avec une force proportionnelle au produit des masses et inversement proportionnelle au carré de la distance.",
  "wrong": [
   "La gravité augmente quand les objets sont plus légers.",
   "La gravité n'agit que sur les objets en mouvement.",
   "La force est indépendante de la distance."
  ],
  "explain": "F = G·m1·m2 / r². Elle explique la chute des corps et les orbites.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "evolution",
  "title": "Sélection naturelle",
  "correct": "Les organismes aux traits avantageux survivent et se reproduisent davantage, et transmettent ces traits.",
  "wrong": [
   "L'évolution est un processus dirigé vers la perfection.",
   "Les individus évoluent volontairement pendant leur vie pour s'adapter.",
   "Tous les changements génétiques sont causés par l'environnement immédiat."
  ],
  "explain": "Les mutations aléatoires fournissent la variation ; la sélection trie ce qui se reproduit le mieux.",
  "world": "Jardin de Darwin"
 },
 {
  "id": "relativite",
  "title": "Relativité restreinte",
  "correct": "La vitesse de la lumière dans le vide est la même pour tous les observateurs et constitue une vitesse limite.",
  "wrong": [
   "Le temps est identique pour tous les observateurs, quel que soit leur mouvement.",
   "La masse ne change jamais avec la vitesse.",
   "Les lois de la physique diffèrent selon le référentiel inertiel."
  ],
  "explain": "Deux postulats : mêmes lois dans tous les référentiels inertiels, et c constante. Conséquences : dilatation du temps, contraction des longueurs.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "thermo",
  "title": "2e loi de la thermodynamique",
  "correct": "L'entropie d'un système isolé tend à augmenter ou reste constante.",
  "wrong": [
   "L'énergie se crée spontanément dans un système isolé.",
   "L'entropie peut diminuer globalement sans apport d'énergie.",
   "La chaleur passe spontanément du froid vers le chaud."
  ],
  "explain": "L'entropie mesure le désordre ; la loi explique l'irréversibilité (diffusion, dissipation de chaleur).",
  "world": "Observatoire de Newton"
 },
 {
  "id": "derivee",
  "title": "Dérivée",
  "correct": "La dérivée mesure le taux de variation instantané : c'est la pente de la tangente.",
  "wrong": [
   "La dérivée donne la surface sous la courbe.",
   "La dérivée d'une fonction est toujours positive.",
   "La dérivée est identique à l'intégrale."
  ],
  "explain": "f'(x) = lim h→0 (f(x+h) − f(x)) / h. Utile pour vitesses, optimisation, taux de changement.",
  "world": "Laboratoire d'Euclide"
 },
 {
  "id": "prob",
  "title": "Loi des grands nombres",
  "correct": "Avec beaucoup d'essais indépendants, la fréquence observée se rapproche de la probabilité théorique.",
  "wrong": [
   "Une courte série de tirages garantit la moyenne à long terme.",
   "La loi prédit le résultat exact du prochain essai.",
   "Elle supprime l'incertitude de chaque essai individuel."
  ],
  "explain": "Répéter l'expérience stabilise les fréquences vers la probabilité vraie. Elle ne dit rien du prochain tirage.",
  "world": "Laboratoire d'Euclide"
 },
 {
  "id": "arith",
  "title": "Théorème fondamental de l'arithmétique",
  "correct": "Tout entier > 1 s'écrit de façon unique, à l'ordre près, comme produit de nombres premiers.",
  "wrong": [
   "Certains entiers ont deux décompositions différentes en facteurs premiers.",
   "Le théorème concerne uniquement les nombres pairs.",
   "Les nombres premiers sont illimités mais ne servent pas à factoriser."
  ],
  "explain": "Base de la factorisation et très utile en cryptographie.",
  "world": "Forteresse des Nombres"
 },
 {
  "id": "adn",
  "title": "Structure de l'ADN",
  "correct": "L'ADN est une double hélice de deux chaînes de nucléotides complémentaires.",
  "wrong": [
   "L'ADN est composé uniquement de protéines.",
   "L'ADN est une seule chaîne sans complémentarité.",
   "L'ADN ne contient pas les instructions pour fabriquer des protéines."
  ],
  "explain": "Bases A-T et C-G ; double hélice décrite par Watson, Crick (et Franklin, Wilkins). Elle stocke l'information génétique.",
  "world": "Jardin de Darwin"
 },
 {
  "id": "maxwell",
  "title": "Équations de Maxwell",
  "correct": "Elles lient champ électrique et magnétique et prédisent que la lumière est une onde électromagnétique.",
  "wrong": [
   "Maxwell a prouvé que l'électricité et le magnétisme sont indépendants.",
   "Les champs magnétiques n'ont aucun effet sur les charges en mouvement.",
   "Selon Maxwell, la lumière est uniquement une particule."
  ],
  "explain": "Quatre équations unifient électricité, magnétisme et optique.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "rsa",
  "title": "Cryptographie RSA",
  "correct": "La sécurité de RSA repose sur la difficulté de factoriser le produit de deux grands nombres premiers.",
  "wrong": [
   "RSA repose sur une clé symétrique identique pour tous.",
   "RSA reste sûr même si les facteurs premiers sont publics.",
   "RSA est invulnérable aux ordinateurs quantiques."
  ],
  "explain": "La clé publique est n = p·q ; factoriser n révèle la clé privée. Un ordinateur quantique assez puissant casserait RSA grâce à l'algorithme de Shor.",
  "world": "Forteresse des Nombres"
 },
 {
  "id": "algo",
  "title": "Complexité algorithmique",
  "correct": "La complexité (O(n), O(n²)…) décrit comment le temps d'exécution croît avec la taille de l'entrée.",
  "wrong": [
   "Un algorithme O(n²) est toujours plus rapide qu'un O(n).",
   "La complexité ne concerne jamais les pires cas.",
   "O(1) signifie que le temps d'exécution est nul."
  ],
  "explain": "Big-O donne des bornes asymptotiques pour comparer des algorithmes indépendamment de la machine.",
  "world": "Forteresse des Nombres"
 },
 {
  "id": "heisenberg",
  "title": "Principe d'incertitude",
  "correct": "On ne peut pas connaître avec une précision arbitraire à la fois la position et la quantité de mouvement d'une particule.",
  "wrong": [
   "Il vient uniquement d'un manque de précision des instruments.",
   "Il dit que les particules n'ont jamais de position.",
   "Il ne s'applique qu'aux objets macroscopiques."
  ],
  "explain": "Δx·Δp ≥ ħ/2. C'est une propriété fondamentale de la nature quantique, pas un défaut de mesure.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "newton2",
  "title": "2e loi de Newton",
  "correct": "La somme des forces appliquées à un corps est égale à sa masse multipliée par son accélération.",
  "wrong": [
   "La vitesse est toujours proportionnelle à la force appliquée.",
   "Un corps sans force finit toujours par s'arrêter.",
   "L'accélération ne dépend pas de la masse."
  ],
  "explain": "ΣF = m·a. Sans force résultante, la vitesse reste constante (1re loi) ; les frottements sont des forces.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "photosynthese",
  "title": "Photosynthèse",
  "correct": "Les plantes utilisent l'énergie lumineuse pour transformer CO₂ et eau en glucose et dioxygène.",
  "wrong": [
   "Les plantes produisent leur énergie uniquement la nuit.",
   "La photosynthèse consomme du dioxygène et rejette du CO₂.",
   "Elle se déroule dans les racines."
  ],
  "explain": "6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂, principalement dans les chloroplastes des feuilles.",
  "world": "Jardin de Darwin"
 },
 {
  "id": "bigbang",
  "title": "Big Bang",
  "correct": "L'Univers observable était autrefois extrêmement dense et chaud, et il est en expansion depuis.",
  "wrong": [
   "Le Big Bang fut une explosion dans un point de l'espace déjà existant.",
   "Il prétend expliquer l'origine de la cause première de l'Univers.",
   "L'Univers est en contraction depuis le Big Bang."
  ],
  "explain": "Preuves : expansion de Hubble, fond diffus cosmologique, abondance des éléments légers. Le modèle décrit l'évolution, pas une explosion dans l'espace.",
  "world": "Observatoire de Newton"
 },
 {
  "id": "bayes",
  "title": "Théorème de Bayes",
  "correct": "Il permet de mettre à jour une probabilité à partir d'une nouvelle information : P(A|B) = P(B|A)·P(A) / P(B).",
  "wrong": [
   "P(A|B) est toujours égal à P(B|A).",
   "Il ne s'applique qu'à des événements indépendants.",
   "Il dit que les événements rares n'arrivent jamais."
  ],
  "explain": "Un test positif à 99 % de fiabilité ne signifie pas 99 % de chances d'être malade si la maladie est très rare : c'est le biais du taux de base.",
  "world": "Laboratoire d'Euclide"
 },
 {
  "id": "premiers",
  "title": "Infinité des nombres premiers",
  "correct": "Il existe une infinité de nombres premiers (preuve d'Euclide).",
  "wrong": [
   "Le plus grand nombre premier a été trouvé et il n'y en a plus.",
   "Tous les nombres premiers sont impairs.",
   "Les nombres premiers sont tous espacés d'exactement 2."
  ],
  "explain": "Si la liste était finie, p1·p2·…·pn + 1 aurait un facteur premier hors liste : contradiction. Notez que 2 est premier et pair.",
  "world": "Forteresse des Nombres"
 },
 {
  "id": "pi",
  "title": "Nombre π",
  "correct": "π est le rapport entre la circonférence d'un cercle et son diamètre, et il est irrationnel.",
  "wrong": [
   "π est égal à 22/7 exactement.",
   "π dépend de la taille du cercle.",
   "π est un nombre rationnel dont les décimales se répètent."
  ],
  "explain": "π ≈ 3,14159… est irrationnel (Lambert, 1761) et même transcendant (Lindemann, 1882).",
  "world": "Laboratoire d'Euclide"
 },
 {
  "id": "godel",
  "title": "Théorèmes d'incomplétude",
  "correct": "Dans tout système formel cohérent assez riche pour l'arithmétique, il existe des énoncés vrais non démontrables dans ce système.",
  "wrong": [
   "Ils prouvent que les mathématiques sont contradictoires.",
   "Ils disent qu'aucune vérité mathématique ne peut être prouvée.",
   "Ils ne concernent que la physique."
  ],
  "explain": "Gödel (1931) montre les limites de la démonstration formelle, pas l'inutilité des mathématiques.",
  "world": "Forteresse des Nombres"
 },
 {
  "id": "crispr",
  "title": "CRISPR-Cas9",
  "correct": "C'est un outil capable de couper l'ADN à un endroit ciblé grâce à un ARN guide.",
  "wrong": [
   "C'est un virus qui insère des gènes au hasard.",
   "Il ne fonctionne que sur les bactéries.",
   "Il lit l'ADN sans jamais le modifier."
  ],
  "explain": "Adapté d'un système immunitaire bactérien. Prix Nobel de chimie 2020 : Charpentier et Doudna.",
  "world": "Jardin de Darwin"
 },
 {
  "id": "effetserre",
  "title": "Effet de serre",
  "correct": "Certains gaz (CO₂, CH₄, vapeur d'eau) absorbent le rayonnement infrarouge de la Terre et réchauffent la surface.",
  "wrong": [
   "L'effet de serre n'existe que depuis l'ère industrielle.",
   "Il est causé par le trou dans la couche d'ozone.",
   "Il refroidit la surface terrestre."
  ],
  "explain": "L'effet de serre naturel rend la Terre habitable (~15 °C au lieu de −18 °C). L'activité humaine l'amplifie. Le trou d'ozone est un autre phénomène.",
  "world": "Jardin de Darwin"
 },
 {
  "id": "entrelacement",
  "title": "Intrication quantique",
  "correct": "Deux particules intriquées ont un état corrélé qui ne peut pas être décrit indépendamment, même éloignées.",
  "wrong": [
   "Elle permet d'envoyer de l'information plus vite que la lumière.",
   "Elle signifie que les deux particules sont reliées par un fil invisible.",
   "Elle n'a jamais été vérifiée expérimentalement."
  ],
  "explain": "Les corrélations violent les inégalités de Bell, vérifié expérimentalement (Nobel de physique 2022 : Aspect, Clauser, Zeilinger). Pas de communication instantanée.",
  "world": "Observatoire de Newton"
 }
];
