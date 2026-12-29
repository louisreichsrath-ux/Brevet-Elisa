/* Technologie. Contenu rédigé pour l'application à partir du programme de cycle 4 publié au BO n° 9 du 29 février 2024. */
add('objets', {
  e: ['Un **objet technique** est fabriqué pour répondre à un **besoin**. Un **système technique** associe plusieurs éléments qui agissent ensemble.', 'La **fonction technique** dit ce qu’il faut faire, la **solution technique** dit comment on le fait.', '**Invention** : une idée nouvelle. **Innovation** : une nouveauté adoptée par des utilisateurs.', 'Une **innovation de rupture** change fortement les usages, comme le téléphone tactile connecté.', 'Le numérique et l’**intelligence artificielle** transforment la société. Une IA peut reproduire des **biais** présents dans ses données.'],
  x: 'Fonction : éclairer. Solutions successives : bougie, lampe à incandescence, tube fluorescent, LED. C’est une évolution technique.',
  p: 'Une invention qui reste au laboratoire n’est pas encore une innovation. Il faut qu’elle trouve un usage.',
  qcm: [
    ['co','Un objet technique est toujours…','fabriqué pour répondre à un besoin','électrique','connecté à internet','fabriqué avec des pièces électriques','Une chaise ou un stylo sont aussi des objets techniques.'],
    ['co','« Freiner le vélo » est…','une fonction technique','une solution technique','un matériau','un besoin en énergie','Les patins ou le disque sont des solutions techniques pour freiner.'],
    ['ra','Pourquoi le GPS dans les téléphones est-il une innovation ?','Il a changé les usages de déplacement','Il n’est utilisé par personne','Il n’a jamais trouvé d’utilisateurs','Il a un prix élevé','Une nouveauté largement adoptée est une innovation.'],
    ['ra','Une IA est entraînée avec des photos presque toutes identiques. Quel est le risque ?','Un résultat biaisé','Une panne de courant','Une image plus lourde','Un réseau plus lent','Elle reconnaîtra mal ce qui est absent de ses données.'],
    ['in','Un tableau montre que les LED consomment moins et durent plus longtemps. Elles répondent au besoin…','d’économiser l’énergie','d’augmenter les déchets','de chauffer la pièce','de stocker des données','L’évolution répond ici à une contrainte environnementale.'],
    ['ra','Quelle donnée personnelle faut-il protéger ?','Sa position géographique','La couleur du ciel','Le nom d’un fleuve','La hauteur d’une montagne','La géolocalisation renseigne sur la vie privée.']],
  exos: [
    ['co','Quel mot désigne une nouveauté adoptée par les utilisateurs : invention ou innovation ?',['innovation','une innovation','l\'innovation'],'C’est une innovation. L’invention est l’idée nouvelle, avant son adoption.','Le mot contient « nov », comme nouveau.'],
    ['ra','Explique en cinq ou six lignes comment le téléphone portable a changé la vie des gens.',0,'Le besoin de départ : téléphoner partout.\nLes évolutions : écran tactile, appareil photo, internet, GPS.\nLes avantages : communiquer, s’orienter, apprendre, payer.\nLes limites : temps d’écran, données personnelles, métaux rares, déchets.\nConclusion : c’est une innovation de rupture, à utiliser de façon raisonnée.','Avant, après, avantages, limites.']] });
add('environnement', {
  e: ['Un objet interagit avec des **éléments extérieurs** : utilisateur, énergie, autres objets, milieu.', 'Les **contraintes** peuvent concerner la sécurité, le coût, l’**ergonomie** ou l’environnement. Elles sont réunies dans le **cahier des charges**.', '**Cycle de vie** : extraction, fabrication, transport, utilisation, fin de vie.', 'Développement durable : trois piliers, **environnemental**, **social** et **économique**.', 'L’**indice de réparabilité** aide à choisir un objet facile à réparer.'],
  x: 'Pour comparer deux gourdes, on regarde le matériau, la durée d’usage, le transport, le prix et le recyclage.',
  p: 'Un objet qui ne pollue pas pendant son utilisation peut polluer à la fabrication. On compare tout le cycle de vie.',
  qcm: [
    ['co','L’ergonomie, c’est…','la facilité et le confort d’utilisation','le prix et la durée de vie d’un objet','le recyclage','la couleur','Un objet ergonomique est adapté à la personne qui l’utilise.'],
    ['co','Quelle est la première étape du cycle de vie d’un objet ?','L’extraction des matières premières','L’utilisation','Le recyclage','Le transport vers les magasins','Il faut d’abord obtenir les matériaux.'],
    ['co','Quels sont les trois piliers du développement durable ?','Environnement, social, économie','Prix, couleur, taille','Eau, air, feu','Matière, énergie, information','Un choix durable essaie de les respecter tous les trois.'],
    ['in','Deux téléphones ont un indice de réparabilité de 8,5 et 4 sur 10. Lequel est le plus facile à réparer ?','Celui noté 8,5','Celui noté 4','Les deux','On ne peut pas savoir','Plus l’indice est élevé, plus la réparation est facile.'],
    ['ra','Pourquoi garder son téléphone plus longtemps est-il utile ?','On évite l’impact d’une nouvelle fabrication','On consomme plus d’énergie pour le recharger','On augmente les déchets','On utilise plus de métaux','Pour un téléphone, la fabrication pèse très lourd dans l’impact total.'],
    ['ra','« La trottinette doit supporter 100 kg. » Cette phrase est…','une contrainte','une solution','une panne','un utilisateur','Elle fixe une exigence mesurable dans le cahier des charges.']],
  exos: [
    ['in','Une bouilloire A consomme 0,1 kWh par usage, la B 0,15 kWh. Combien de kWh économise-t-on avec A pour 100 usages ?',['5'],'Écart par usage : 0,15 − 0,1 = 0,05 kWh. Pour 100 usages : 0,05 × 100 = 5 kWh.','Calcule d’abord l’écart pour un usage.','kWh'],
    ['ra','Ta classe choisit entre gobelets jetables et gobelets réutilisables. Donne trois critères et conclus.',0,'Critères possibles.\nEnvironnement : fabrication, déchets, eau de lavage.\nCoût : prix d’achat divisé par le nombre d’utilisations.\nUsage : solidité, hygiène, rangement.\nConclusion : les gobelets réutilisables sont intéressants s’ils servent de nombreuses fois et sont lavés sans gaspillage.','Pense aux trois piliers.']] });
add('chaines', {
  e: ['**Chaîne d’information** : **acquérir** (capteur), **traiter** (microcontrôleur), **communiquer** (voyant, écran, réseau).', '**Chaîne d’énergie** : **alimenter** (pile, prise), **distribuer** (relais, interrupteur), **convertir** (moteur, lampe), **transmettre** (engrenages, courroie).', 'La chaîne d’information envoie des ordres à la chaîne d’énergie.', 'On choisit un **matériau** selon ses propriétés : résistance, masse, conductibilité, prix, recyclage.', 'Un **bit** vaut 0 ou 1, un **octet** contient 8 bits. Sur un réseau, une **adresse IP** identifie un appareil, un **routeur** oriente les données.'],
  x: 'Porte automatique : un capteur détecte une personne, le microcontrôleur décide, le relais laisse passer l’énergie, le moteur ouvre la porte.',
  p: 'Un **capteur** reçoit une information (température, présence). Un **actionneur** agit (moteur, vérin).',
  qcm: [
    ['co','Quel est le rôle d’un capteur ?','Acquérir une information','Convertir l’énergie','Stocker de l’énergie','Transmettre un mouvement','Il mesure ou détecte une grandeur : lumière, distance, température.'],
    ['co','Dans la chaîne d’énergie, un moteur a pour fonction de…','convertir','alimenter','acquérir','communiquer','Il convertit l’énergie électrique en énergie de mouvement.'],
    ['in','Un store reçoit l’ordre d’un capteur de lumière. Quel ordre est exact ?','Capteur, microcontrôleur, moteur','Moteur, capteur, microcontrôleur','Microcontrôleur, moteur, capteur','Moteur, microcontrôleur, capteur','On acquiert, on traite, puis on agit.'],
    ['co','Combien de bits y a-t-il dans un octet ?','8','2','10','100','Un octet peut prendre 256 valeurs différentes.'],
    ['co','Quel appareil relie un réseau local à internet ?','Un routeur','Un capteur','Un relais','Un écran','Il oriente les données vers leur destination.'],
    ['ra','Pourquoi choisir l’aluminium pour un cadre de vélo ?','Il est léger et assez résistant','Il est transparent','Il est isolant électrique','Il est très lourd et très stable','Le choix d’un matériau dépend des contraintes de l’objet.']],
  exos: [
    ['co','Combien de bits y a-t-il dans 4 octets ?',['32'],'4 × 8 = 32 bits.','Un octet contient 8 bits.','bits'],
    ['ra','Décris la chaîne d’information et la chaîne d’énergie d’un ventilateur qui démarre quand il fait chaud.',0,'Chaîne d’information.\nAcquérir : un capteur mesure la température.\nTraiter : le microcontrôleur la compare à un seuil.\nCommuniquer : il envoie l’ordre et allume un voyant.\nChaîne d’énergie.\nAlimenter : la prise ou la batterie. Distribuer : le relais. Convertir : le moteur. Transmettre : l’axe fait tourner l’hélice.','Acquérir, traiter, communiquer, puis alimenter, distribuer, convertir, transmettre.']] });
add('depanner', {
  e: ['Dépanner suit une **démarche** : observer, faire des hypothèses, tester, réparer, vérifier.', 'On teste **une seule chose à la fois**, du plus simple au plus complexe.', 'Sécurité : couper l’alimentation, porter des **équipements de protection individuelle** (EPI).', 'Une pièce peut être remplacée ou fabriquée : **impression 3D** (ajout de matière), **découpe laser** ou usinage (enlèvement).', '**Assemblage démontable** (vis) ou **permanent** (colle, soudure). Un objet démontable se répare mieux.'],
  x: 'Une lampe de poche ne s’allume plus. On teste d’abord les piles, puis les contacts, puis la lampe elle-même.',
  p: 'Changer trois pièces en même temps empêche de savoir laquelle était en panne.',
  qcm: [
    ['ra','Un appareil ne démarre plus. Que vérifier en premier ?','L’alimentation','Le programme complet','La couleur','La notice de recyclage','On commence par le test le plus simple : prise, batterie, interrupteur.'],
    ['co','Que faire avant d’ouvrir un appareil électrique ?','Couper l’alimentation','Augmenter la tension','Le mouiller','Allumer le moteur','C’est une règle de sécurité essentielle.'],
    ['co','L’impression 3D fabrique une pièce…','en ajoutant de la matière','en enlevant de la matière','en pliant une plaque','en collant du bois','On parle de fabrication additive.'],
    ['co','Quel assemblage est démontable ?','Une vis et un écrou','Une soudure','Une colle forte et durcie','Un rivet','On peut dévisser sans abîmer les pièces.'],
    ['in','Test 1 : la pile fournit 9 V. Test 2 : le fil est coupé. Quelle est la cause probable de la panne ?','Le fil','La pile','La lampe','Le boîtier','La pile fonctionne, mais le courant ne passe plus dans le fil.'],
    ['ra','Après une réparation, pourquoi refaire un test ?','Pour vérifier que la panne a disparu','Pour créer une panne','Pour changer le cahier des charges','Pour vider la batterie','Une réparation n’est validée que si l’objet remplit de nouveau sa fonction.']],
  exos: [
    ['co','Que signifie EPI ? Écris le premier mot.',['équipement','équipements','equipement','equipements'],'EPI veut dire équipement de protection individuelle : lunettes, gants, casque.','Ce que l’on porte pour se protéger.'],
    ['ra','Un portail automatique ne s’ouvre plus avec la télécommande. Propose un protocole de dépannage.',0,'1. Observer : un voyant s’allume-t-il ? Entend-on le moteur ?\n2. Tester la télécommande : pile, autre télécommande.\n3. Tester l’alimentation du portail.\n4. Vérifier les capteurs : un obstacle ou de la saleté peut bloquer l’ouverture.\n5. Couper l’alimentation avant d’ouvrir le boîtier, puis vérifier fils et moteur.\n6. Réparer et refaire un essai.','Du plus simple au plus complexe.']] });
add('programme', {
  e: ['Un **algorithme** est une suite d’étapes pour résoudre un problème. Un **programme** est sa traduction pour une machine.', 'Une **variable** garde une valeur en mémoire : nombre, mot ou **booléen** (vrai ou faux).', '**Condition** : si… alors… sinon… **Boucle** : répéter.', 'Opérateurs logiques : **ET** (les deux conditions), **OU** (au moins une), **NON** (le contraire).', 'Un **événement** déclenche une suite d’instructions. Pour modifier un programme, on repère ses entrées, ses sorties et ses seuils.'],
  x: 'Si luminosité < 30 ET présence = vrai, alors allumer la lampe, sinon éteindre la lampe.',
  p: 'Avec ET, une seule condition vraie ne suffit pas. Avec OU, une seule condition vraie suffit.',
  qcm: [
    ['co','Un booléen peut valoir…','vrai ou faux','n’importe quel mot','un nombre décimal','une image','Il répond à une question par oui ou par non.'],
    ['pr','« Si température < 19 alors chauffer sinon arrêter. » Il fait 21 °C. Que se passe-t-il ?','Le chauffage s’arrête','Le chauffage démarre','Rien ne se passe','La température devient 19','21 n’est pas inférieur à 19 : on exécute le « sinon ».'],
    ['pr','x vaut 3. On exécute « x prend la valeur x + 2 » deux fois. Que vaut x ?','7','5','9','3','3 + 2 = 5, puis 5 + 2 = 7.'],
    ['pr','La lampe s’allume si nuit ET présence. Il fait nuit, mais personne n’est là. La lampe…','reste éteinte','s’allume','clignote','tombe en panne','ET demande que les deux conditions soient vraies.'],
    ['pr','On veut que l’alarme sonne si la porte OU la fenêtre est ouverte. Quand reste-t-elle silencieuse ?','Quand les deux sont fermées','Quand la porte seule est ouverte','Quand la fenêtre seule est ouverte','Quand les deux sont ouvertes','OU est faux seulement si les deux conditions sont fausses.'],
    ['ra','Un arrosage démarre trop souvent. Il démarre si humidité < 60. Que faire ?','Abaisser le seuil à 40','Monter le seuil à 80','Supprimer le capteur','Ajouter une boucle infinie','Avec un seuil plus bas, il faut une terre plus sèche pour démarrer.']],
  exos: [
    ['pr','Une variable « compteur » vaut 0. On répète 5 fois « ajouter 3 à compteur ». Combien vaut-elle à la fin ?',['15'],'5 répétitions de + 3 : 5 × 3 = 15.','Compte étape par étape.'],
    ['pr','Écris en langage courant l’algorithme d’un feu de vélo qui s’allume la nuit quand le vélo roule.',0,'Répéter sans arrêt :\nMesurer la luminosité et la vitesse.\nSi la luminosité est inférieure au seuil ET si la vitesse est supérieure à 0,\nalors allumer le feu,\nsinon éteindre le feu.\nAmélioration possible : garder le feu allumé quelques secondes à l’arrêt.','Deux conditions reliées par ET.']] });
add('realiser', {
  e: ['Un **projet** suit des étapes : besoin, cahier des charges, recherche d’idées, choix, prototype, tests, amélioration.', 'On représente une idée avec un **croquis**, un **schéma** ou une **modélisation 3D**.', 'Un **planning** répartit les tâches, leur durée et leur ordre. Une **revue de projet** fait le point.', 'Un **prototype** sert à essayer une solution avant de la produire.', '**Écoconception** : réduire les effets sur l’environnement dès la conception.'],
  x: 'Pour un support de téléphone : croquis, choix du carton recyclé, modélisation, découpe, test de stabilité, correction.',
  p: 'La première idée n’est pas forcément la meilleure. On compare plusieurs solutions avec les critères du cahier des charges.',
  qcm: [
    ['co','À quoi sert un prototype ?','À tester une solution','À vendre un produit','À décorer','À remplacer le cahier des charges','On l’améliore avant la version finale.'],
    ['ce','Quelle étape vient avant le choix d’une solution ?','L’analyse du besoin','La fabrication en série','Le recyclage','La vente','Sans besoin clair, on ne peut pas juger les solutions.'],
    ['co','L’écoconception consiste à…','réduire l’impact dès la conception','produire plus vite et moins cher','utiliser plus de matière','ajouter un emballage','On pense à la matière, à l’énergie, à la réparation et à la fin de vie.'],
    ['in','Tâche A : 2 h. Tâche B : 3 h, après A. Quelle est la durée minimale ?','5 h','3 h','6 h','1 h','B attend la fin de A : 2 + 3 = 5 h.'],
    ['ce','Une pièce doit être légère et fabriquée en un seul exemplaire. Quel procédé choisir ?','L’impression 3D','Un moule industriel','Une chaîne de montage','Une soudure de rails','Elle convient bien aux prototypes et aux pièces uniques.'],
    ['ra','Deux solutions répondent au besoin. Comment choisir ?','Comparer avec les critères du cahier des charges','Prendre la plus chère','Tirer au sort','Prendre la première idée proposée par le groupe','On peut faire un tableau avec coût, solidité, impact et facilité.']],
  exos: [
    ['in','Deux tâches de 2 h et 3 h peuvent se faire en même temps. Combien d’heures faut-il au minimum ?',['3'],'Les deux tâches avancent en parallèle. On attend la plus longue : 3 heures.','On ne les additionne pas.','h'],
    ['ce','Propose un cahier des charges pour une lampe de bureau : le besoin et quatre contraintes.',0,'Besoin : éclairer une zone de travail sans éblouir.\nContraintes possibles.\nSécurité : alimentation en basse tension.\nErgonomie : bras orientable, bouton facile à atteindre.\nÉnergie : LED de faible puissance.\nEnvironnement : pièces démontables et remplaçables.\nUne bonne contrainte est précise et, si possible, mesurable.','À quoi sert-elle ? Quelles exigences ?']] });
add('tests', {
  e: ['**Valider** une solution, c’est vérifier qu’elle respecte le cahier des charges.', 'Un **protocole de test** précise le matériel, les étapes, les mesures et le résultat attendu.', 'On change **un seul paramètre** à la fois et on répète les mesures.', 'Une **simulation** numérique prévoit un comportement avant de fabriquer. Elle ne remplace pas toujours l’essai réel.', 'On compare le résultat **mesuré** au résultat **attendu** : cela donne un **écart** à expliquer. Matériaux : flexion (plier), torsion (tordre).'],
  x: 'Exigence : autonomie d’au moins 10 h. Trois essais donnent 9 h, 9,5 h et 9 h. L’exigence n’est pas respectée.',
  p: 'Un seul essai réussi ne suffit pas. Les mesures varient, il faut les répéter.',
  qcm: [
    ['co','Un protocole de test sert à…','vérifier une exigence de façon précise','décorer le prototype','remplacer le cahier des charges du produit','choisir une couleur','Il doit pouvoir être refait par une autre personne.'],
    ['ra','Pourquoi répéter une mesure ?','Pour obtenir un résultat plus fiable','Pour perdre du temps','Pour obtenir le résultat espéré','Pour user l’objet','Une mesure isolée peut contenir une erreur.'],
    ['in','Exigence : porter au moins 5 kg. L’étagère casse à 4 kg. Que conclure ?','L’exigence n’est pas respectée','L’exigence est presque respectée, donc validée','Le test est inutile','Le besoin a changé','4 kg est inférieur à 5 kg : il faut améliorer la solution.'],
    ['co','Une poutre qui plie sous une charge travaille en…','flexion','torsion','dissolution','fusion','La torsion est l’action de tordre.'],
    ['ra','On compare deux roues sur un robot. Que doit-on garder identique ?','Le sol, la batterie et la distance','Rien','Les roues et leur diamètre exact','Seulement la couleur','On ne change que la roue pour connaître son effet.'],
    ['ra','Quel est l’intérêt d’une simulation ?','Prévoir avant de fabriquer','Supprimer toute erreur','Éviter tout calcul','Prouver que l’objet est parfait','Elle fait gagner du temps et de la matière, mais simplifie la réalité.']],
  exos: [
    ['in','Un robot parcourt 2 m en 4 s, 5 s et 3 s. Quelle est la durée moyenne, en secondes ?',['4'],'(4 + 5 + 3) ÷ 3 = 12 ÷ 3 = 4 s.','Additionne puis divise par 3.','s'],
    ['ra','Rédige un protocole pour vérifier qu’une lampe de poche a une autonomie d’au moins 6 heures.',0,'Matériel : la lampe, des piles neuves, un chronomètre.\n1. Mettre des piles neuves et allumer la lampe.\n2. Lancer le chronomètre.\n3. Noter l’heure à laquelle elle s’éteint.\n4. Recommencer trois fois avec des piles identiques.\n5. Comparer la durée obtenue avec 6 heures.\nConclusion : si toutes les durées dépassent 6 heures, l’exigence est respectée.','Matériel, étapes, répétition, comparaison.']] });
add('concevoir', {
  e: ['Avant de programmer, on écrit le **besoin**, les entrées, les sorties et l’algorithme.', 'On découpe un gros problème en **sous-programmes**, aussi appelés fonctions ou blocs personnalisés.', 'Un sous-programme peut être **réutilisé**. Le programme est plus court et plus clair.', '**Tester** chaque partie, avec des cas normaux et des cas limites, puis corriger.', 'Des noms clairs et des **commentaires** aident les autres à comprendre.'],
  x: 'Robot : sous-programmes « avancer », « tourner » et « éviter obstacle ». Le programme principal les appelle au bon moment.',
  p: 'Un programme sans message d’erreur peut être faux. Il faut vérifier qu’il fait ce qui est demandé.',
  qcm: [
    ['co','Un sous-programme est…','un bloc d’instructions réutilisable','une panne qui arrête tout le programme','un capteur ajouté au robot','un fichier image','On l’appelle par son nom, autant de fois que nécessaire.'],
    ['pr','Avant d’écrire un programme, on doit surtout…','définir le besoin et l’algorithme','choisir les couleurs de l’écran','supprimer les tests','acheter un robot','On sait alors ce que le programme doit faire.'],
    ['pr','Un seuil est fixé à 20 : « si t < 20, chauffer ». Quel est le cas limite à tester ?','t = 20','t = 5','t = 35','t = 0','C’est à la limite que les erreurs sont fréquentes. Ici, à 20, on ne chauffe pas.'],
    ['ra','Pourquoi découper un programme ?','Pour le lire et le corriger plus facilement','Pour le ralentir','Pour cacher les erreurs','Pour utiliser davantage de mémoire et de batterie','On teste chaque partie séparément.'],
    ['pr','Le bloc « carré » répète 4 fois « avancer 50, tourner 90 ». Quelle distance le robot parcourt-il ?','200','50','90','360','4 × 50 = 200.'],
    ['ra','Le robot tourne à gauche au lieu de droite. Que faire ?','Vérifier l’instruction de rotation puis retester','Réécrire tout le programme depuis la première ligne','Changer la batterie','Supprimer le capteur','On cible la partie concernée, on corrige, puis on teste de nouveau.']],
  exos: [
    ['pr','Un sous-programme « escalier » fait avancer un robot de 20 cm. On l’appelle 6 fois. Quelle distance parcourt-il en cm ?',['120'],'6 × 20 = 120 cm.','Chaque appel ajoute 20 cm.','cm'],
    ['pr','Écris l’algorithme d’un robot qui avance et évite les obstacles à moins de 10 cm.',0,'Répéter sans arrêt :\nMesurer la distance devant le robot.\nSi la distance est inférieure à 10 cm,\nalors arrêter, reculer un peu, tourner à droite,\nsinon avancer.\nTests : aucun obstacle, obstacle à 5 cm, obstacle à 10 cm exactement.','Une boucle, une mesure, une condition.']] });
