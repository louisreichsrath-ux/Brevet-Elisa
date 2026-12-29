/* Physique-chimie. Contenu rédigé pour l'application à partir du programme de cycle 4. */
add('etats', {
  e: ['Trois états : **solide**, **liquide**, **gaz**. Un solide a une forme propre, un gaz occupe tout l’espace disponible.', 'Au niveau microscopique : particules serrées et ordonnées (solide), proches et mobiles (liquide), éloignées et très agitées (gaz).', 'Lors d’un changement d’état, la **masse** ne change pas, mais le **volume** peut changer.', 'Un **corps pur** change d’état à température constante. L’eau pure fond à 0 °C et bout à 100 °C, à la pression normale.', '**Masse volumique** : ρ = [[m|V]]. Celle de l’eau est de 1 g/cm³, soit 1 000 kg/m³.'],
  x: 'Un objet de 54 g a un volume de 20 cm³. ρ = 54 ÷ 20 = 2,7 g/cm³ : c’est la masse volumique de l’aluminium.',
  p: 'La vapeur d’eau est invisible. Le nuage blanc au-dessus d’une casserole est fait de gouttelettes d’eau liquide.',
  qcm: [
    ['co','Le passage de l’état liquide à l’état gazeux s’appelle…','la vaporisation','la fusion','la solidification','la liquéfaction','La fusion est le passage de solide à liquide.'],
    ['in','Un schéma montre des particules très éloignées et désordonnées. C’est…','un gaz','un solide','un liquide','un cristal','Dans un liquide, les particules restent proches les unes des autres.'],
    ['co','Quand un glaçon fond, sa masse…','reste la même','augmente','diminue','devient nulle','Aucune particule n’apparaît ou ne disparaît.'],
    ['ca','Un liquide de 80 g occupe 100 mL. Quelle est sa masse volumique ?','0,8 g/mL','1,25 g/mL','8 g/mL','180 g/mL','ρ = m ÷ V = 80 ÷ 100 = 0,8 g/mL.'],
    ['ra','La température d’un liquide reste à 78 °C pendant toute l’ébullition. Il s’agit…','d’un corps pur','d’un mélange','d’un solide','d’eau pure','Un corps pur bout à température constante. L’eau pure bout à 100 °C.'],
    ['ra','La glace flotte sur l’eau car sa masse volumique est…','plus petite que celle de l’eau','plus grande que celle de l’eau','égale à celle de l’eau','nulle','L’eau prend plus de place en gelant. Pour la même masse, son volume augmente.']],
  exos: [
    ['ca','Un cube de fer a une masse de 158 g et un volume de 20 cm³. Calcule sa masse volumique.',['7,9'],'ρ = m ÷ V = 158 ÷ 20 = 7,9 g/cm³.','Divise la masse par le volume.','g/cm³'],
    ['de','Décris une expérience pour mesurer la masse volumique d’un caillou.',0,'Matériel : une balance, une éprouvette graduée, de l’eau.\n1. Je pèse le caillou : j’obtiens m.\n2. Je verse de l’eau dans l’éprouvette et je note le volume V1.\n3. Je plonge le caillou et je note le volume V2.\n4. Le volume du caillou est V2 − V1.\n5. Je calcule ρ = m ÷ (V2 − V1).','Il faut une masse et un volume.']] });
add('melanges', {
  e: ['Un **mélange** contient plusieurs espèces chimiques. Il est **homogène** si on ne distingue pas ses constituants, **hétérogène** sinon.', '**Dissolution** : un soluté (sel) se disperse dans un solvant (eau). La masse se conserve.', '**Solubilité** : masse maximale de soluté que l’on peut dissoudre dans 1 L de solution, en g/L. Au-delà, la solution est **saturée**.', 'Deux liquides **miscibles** forment un mélange homogène. L’eau et l’huile ne sont pas miscibles.', 'L’**air** contient environ 78 % de diazote et 21 % de dioxygène.'],
  x: '10 g de sel dissous dans 200 g d’eau donnent 210 g d’eau salée. Le sel n’a pas disparu.',
  p: 'Dissoudre n’est pas fondre. Le sucre **se dissout** dans l’eau, un glaçon **fond** quand il chauffe.',
  qcm: [
    ['co','Quel est le gaz principal de l’air ?','Le diazote','Le dioxygène','Le dioxyde de carbone','Le dihydrogène','L’air contient environ 78 % de diazote et 21 % de dioxygène.'],
    ['co','Un mélange d’eau et d’huile, laissé au repos, est…','hétérogène','homogène','un corps pur','une solution saturée','On distingue deux couches, car ces liquides ne sont pas miscibles.'],
    ['ca','On dissout 15 g de sucre dans 100 g d’eau. Quelle est la masse du mélange ?','115 g','100 g','85 g','15 g','La masse se conserve : 100 + 15 = 115 g.'],
    ['ra','Du sel reste au fond du verre malgré l’agitation. La solution est…','saturée','pure','gazeuse','trop froide pour être liquide','L’eau ne peut plus dissoudre davantage de sel.'],
    ['ca','La solubilité d’une substance est de 200 g/L. Quelle masse maximale dissout-on dans 0,5 L ?','100 g','200 g','400 g','50 g','200 × 0,5 = 100 g.'],
    ['de','Comment récupérer le sel dissous dans l’eau de mer ?','En faisant évaporer l’eau','Avec un filtre à café','Avec un aimant','En laissant reposer l’eau','Le sel dissous traverse le filtre. Quand l’eau s’évapore, il reste, comme dans les marais salants.']],
  exos: [
    ['ca','Une pièce contient 50 m³ d’air. Quel volume de dioxygène contient-elle, avec 21 % de dioxygène ?',['10,5'],'50 × 21 ÷ 100 = 10,5 m³ de dioxygène.','Calcule 21 % de 50.','m³'],
    ['de','Tu as deux verres : de l’eau pure et de l’eau salée. Propose une expérience pour les distinguer sans goûter.',0,'On ne goûte jamais au laboratoire.\nJe verse la même quantité de chaque liquide dans deux coupelles.\nJe chauffe ou je laisse évaporer.\nUn dépôt blanc apparaît dans la coupelle d’eau salée. Rien ou presque ne reste dans l’autre.\nAutre idée : peser le même volume. L’eau salée est plus lourde.','Que reste-t-il quand l’eau s’évapore ?']] });
add('chimie', {
  e: ['Lors d’une **transformation chimique**, des **réactifs** disparaissent et des **produits** se forment.', 'Une **molécule** est un groupe d’atomes : H₂O (eau), CO₂ (dioxyde de carbone), O₂ (dioxygène), CH₄ (méthane).', 'Les **atomes** se réorganisent, mais ils se conservent : même nombre et même nature avant et après.', 'La **masse totale** se conserve : masse des réactifs = masse des produits.', 'Une équation équilibrée le montre : CH₄ + 2 O₂ donne CO₂ + 2 H₂O.'],
  x: 'H₂O contient 2 atomes d’hydrogène et 1 atome d’oxygène. Trois molécules (3 H₂O) contiennent 6 H et 3 O.',
  p: 'Un changement d’état ou une dissolution n’est pas une transformation chimique : les molécules restent les mêmes.',
  qcm: [
    ['co','Laquelle est une transformation chimique ?','La combustion du bois','La fonte de la glace','La dissolution du sel','L’ébullition de l’eau','Le bois et le dioxygène disparaissent, de nouvelles substances apparaissent.'],
    ['co','Combien d’atomes une molécule de CO₂ contient-elle ?','3','2','1','4','1 atome de carbone et 2 atomes d’oxygène.'],
    ['ra','Lors d’une transformation chimique, le nombre d’atomes de chaque sorte…','reste le même','augmente','diminue','est toujours nul','Les atomes changent de partenaires, mais ils sont conservés.'],
    ['ca','12 g de carbone réagissent totalement avec 32 g de dioxygène. Quelle masse de dioxyde de carbone obtient-on ?','44 g','20 g','32 g','12 g','La masse se conserve : 12 + 32 = 44 g.'],
    ['ra','Quel nombre équilibre l’équation « 2 H₂ + O₂ donne … H₂O » ?','2','1','3','4','À gauche : 4 H et 2 O. Avec 2 H₂O, on a bien 4 H et 2 O.'],
    ['co','Avec quoi teste-t-on la présence de dioxyde de carbone ?','L’eau de chaux','Une allumette éteinte','Le sulfate de cuivre anhydre','Un aimant','L’eau de chaux se trouble. Le sulfate de cuivre anhydre teste la présence d’eau.']],
  exos: [
    ['ca','Combien d’atomes au total y a-t-il dans 2 molécules de méthane CH₄ ?',['10'],'Une molécule contient 1 + 4 = 5 atomes. Pour deux molécules : 2 × 5 = 10 atomes.','Compte d’abord pour une molécule.'],
    ['ra','Vérifie que l’équation « CH₄ + 2 O₂ donne CO₂ + 2 H₂O » est équilibrée.',0,'Je compte chaque atome.\nCarbone : 1 avant, 1 après.\nHydrogène : 4 avant, 2 × 2 = 4 après.\nOxygène : 2 × 2 = 4 avant, 2 + 2 = 4 après.\nChaque sorte d’atome est conservée : l’équation est équilibrée.','Compte C, puis H, puis O.']] });
add('ph', {
  e: ['Le **pH** se mesure avec du papier pH ou un pH-mètre, sur une échelle de 0 à 14.', 'pH < 7 : solution **acide**, avec plus d’ions **H⁺** que d’ions OH⁻. pH = 7 : **neutre**. pH > 7 : **basique**, avec plus d’ions **OH⁻**.', 'Un **ion** est un atome ou un groupe d’atomes chargé. Il a perdu ou gagné des électrons.', 'Une **combustion** a besoin d’un combustible, d’un comburant (souvent le dioxygène) et d’une énergie d’activation.', 'Brûler du gaz, du pétrole ou du charbon produit du **CO₂**, un gaz à effet de serre. Un acide peut attaquer un métal comme le fer.', 'On **identifie un ion** avec un réactif. S’il est présent, un solide coloré apparaît : un **précipité**. Avec la **soude** : bleu pour le cuivre II (Cu²⁺), vert pour le fer II (Fe²⁺), rouille pour le fer III (Fe³⁺). Avec le **nitrate d’argent** : blanc pour les ions chlorure (Cl⁻), et il noircit à la lumière.', '**Tester un gaz** : le dihydrogène (H₂) fait une petite détonation avec une flamme, le dioxygène (O₂) rallume une bûchette incandescente.'],
  x: 'Le jus de citron a un pH proche de 2 : il est acide. L’eau savonneuse a un pH proche de 9 : elle est basique.',
  p: 'Plus le pH est **petit**, plus la solution est **acide**. Le sens est inversé.',
  qcm: [
    ['co','Une solution de pH 3 est…','acide','basique','neutre','pure','Son pH est inférieur à 7.'],
    ['co','Quels ions sont majoritaires dans une solution basique ?','OH⁻','H⁺','Na⁺','Cl⁻','Les ions H⁺ dominent dans une solution acide.'],
    ['ra','Quand on ajoute de l’eau à une solution acide, son pH…','se rapproche de 7','descend vers 0','devient égal à 14','ne change jamais','La solution est diluée : elle devient moins acide.'],
    ['co','Quel est le rôle du dioxygène dans une combustion ?','Comburant','Combustible','Produit','Catalyseur','Le combustible est ce qui brûle, par exemple le bois.'],
    ['ra','Une combustion incomplète est dangereuse car elle peut produire…','du monoxyde de carbone','du diazote','du dioxygène et de l’eau','de l’eau de chaux','Le monoxyde de carbone (CO) est inodore et mortel. Il faut aérer et entretenir les chauffages.'],
    ['in','Un tableau donne : vinaigre 3, eau pure 7, déboucheur 13. Le liquide le plus basique est…','le déboucheur','le vinaigre','l’eau pure','aucun','Le pH le plus grand correspond à la solution la plus basique.'],
    ['co','On ajoute de la soude à une solution. Un précipité bleu apparaît. Quel ion est présent ?','L’ion cuivre II (Cu²⁺)','L’ion fer II (Fe²⁺)','L’ion fer III (Fe³⁺)','L’ion chlorure (Cl⁻)','Avec la soude, le précipité est bleu pour le cuivre II, vert pour le fer II et rouille pour le fer III.'],
    ['de','Quel réactif permet de savoir si une eau contient des ions chlorure ?','Le nitrate d’argent','La soude','L’eau de chaux','Le sulfate de cuivre anhydre','Un précipité blanc apparaît, et il noircit à la lumière. L’eau de chaux sert à tester le dioxyde de carbone.'],
    ['in','Avec la soude, le tube A donne un précipité vert et le tube B un précipité rouille. Que contiennent-ils ?','A : fer II, B : fer III','A : fer III, B : fer II','A : cuivre II, B : fer II','A : chlorure, B : cuivre II','Vert pour les ions Fe²⁺, rouille pour les ions Fe³⁺.'],
    ['ra','Un acide attaque du fer et un gaz se dégage. Près d’une flamme, on entend une petite détonation. Quel est ce gaz ?','Le dihydrogène','Le dioxygène','Le dioxyde de carbone','Le diazote','Cette détonation est le test du dihydrogène (H₂). Le dioxygène, lui, rallume une bûchette incandescente.']],
  exos: [
    ['co','Quel est le pH d’une solution neutre ?',['7'],'Une solution neutre a un pH égal à 7. Elle contient autant d’ions H⁺ que d’ions OH⁻.','Au milieu de l’échelle.'],
    ['ra','Une voiture à essence rejette du CO₂. Explique d’où il vient et pourquoi c’est un problème.',0,'L’essence contient des atomes de carbone. C’est le combustible.\nEn brûlant, elle réagit avec le dioxygène de l’air. Les atomes se réorganisent et forment du CO₂ et de l’eau.\nLe CO₂ est un gaz à effet de serre. Il absorbe une partie du rayonnement de la Terre.\nSon augmentation dans l’atmosphère renforce le réchauffement climatique.','Réactifs, produits, puis conséquence.'],
    ['de','On cherche à identifier les ions d’une solution bleue. Dans un premier tube, la soude donne un précipité bleu. Dans un second tube, le nitrate d’argent donne un précipité blanc. Quels ions sont présents ? Justifie.',0,'Avec la soude, un précipité bleu montre la présence d’ions cuivre II (Cu²⁺).\nAvec le nitrate d’argent, un précipité blanc montre la présence d’ions chlorure (Cl⁻).\nLa solution contient donc des ions cuivre II et des ions chlorure : c’est du chlorure de cuivre II en solution.\nOn fait chaque test dans un tube séparé, avec des lunettes et des gants, sous la responsabilité du professeur.','Un tube, un réactif, une couleur, un ion.']] });
add('atome', {
  e: ['Un **atome** a un **noyau** positif entouré d’**électrons** négatifs. Il est électriquement **neutre**.', 'Le noyau contient des **nucléons** : **protons** (positifs) et **neutrons** (sans charge).', 'Le **numéro atomique** Z est le nombre de protons. Dans l’atome, il est égal au nombre d’électrons.', 'La même matière compose tout l’Univers. L’hydrogène et l’hélium dominent. Les étoiles fabriquent des éléments plus lourds.', 'L’Univers est né il y a environ **13,8 milliards** d’années, le système solaire il y a environ **4,6 milliards**. Une **année-lumière** est une distance.'],
  x: 'Le carbone a Z = 6 : 6 protons et 6 électrons. Avec 12 nucléons, il a 12 − 6 = 6 neutrons.',
  p: 'L’année-lumière mesure une **distance**, pas une durée. C’est la distance parcourue par la lumière en un an, environ 10¹³ km.',
  qcm: [
    ['co','Que contient le noyau d’un atome ?','Des protons et des neutrons','Des électrons et des protons','Des électrons seulement','Des molécules','Les électrons sont autour du noyau.'],
    ['co','Quelle est la charge électrique d’un atome ?','Nulle','Positive','Négative','Elle dépend de sa masse','Il a autant de protons positifs que d’électrons négatifs.'],
    ['ca','L’oxygène a Z = 8. Combien d’électrons un atome d’oxygène possède-t-il ?','8','16','4','0','Dans un atome, il y a autant d’électrons que de protons.'],
    ['ca','Un atome de sodium a 23 nucléons et 11 protons. Combien a-t-il de neutrons ?','12','11','23','34','23 − 11 = 12 neutrons.'],
    ['co','L’année-lumière sert à mesurer…','une distance','une durée','une vitesse','une énergie','Elle est utile pour les distances entre les étoiles.'],
    ['ra','Un atome qui perd un électron devient…','un ion positif','un ion négatif','un neutron','une molécule','Il a alors plus de charges positives que de charges négatives.']],
  exos: [
    ['ca','Le fer a Z = 26 et 56 nucléons. Combien son noyau a-t-il de neutrons ?',['30'],'56 − 26 = 30 neutrons.','Nucléons moins protons.'],
    ['ra','Une étoile est à 8 années-lumière. Explique pourquoi on dit que « voir loin, c’est voir dans le passé ».',0,'La lumière met du temps à nous parvenir.\nÀ 8 années-lumière, la lumière a voyagé pendant 8 ans.\nOn voit donc l’étoile telle qu’elle était il y a 8 ans.\nPlus l’objet est loin, plus l’image est ancienne.','Combien de temps la lumière a-t-elle voyagé ?']] });
add('mouvement', {
  e: ['On décrit un mouvement par rapport à un **référentiel** : un même objet peut être immobile pour l’un et en mouvement pour l’autre.', '**Trajectoire** : **rectiligne** (droite), **circulaire** (cercle) ou curviligne.', '**Vitesse** : v = [[d|t]]. Le mouvement est **uniforme** si sa valeur est constante, **accéléré** si elle augmente, **ralenti** si elle diminue.', 'La vitesse a une direction, un sens et une valeur. On la représente par une flèche.', 'Conversion : 1 m/s = 3,6 km/h.'],
  x: 'Un cycliste parcourt 100 m en 20 s. v = 100 ÷ 20 = 5 m/s, soit 5 × 3,6 = 18 km/h.',
  p: 'Accorde les unités : des mètres avec des secondes, ou des kilomètres avec des heures.',
  qcm: [
    ['co','Un train roule en ligne droite à vitesse constante. Son mouvement est…','rectiligne uniforme','circulaire uniforme','rectiligne accéléré','rectiligne ralenti','« Rectiligne » décrit la trajectoire, « uniforme » la vitesse.'],
    ['ca','Une voiture parcourt 150 km en 2 h. Quelle est sa vitesse moyenne ?','75 km/h','300 km/h','152 km/h','50 km/h','v = d ÷ t = 150 ÷ 2 = 75 km/h.'],
    ['ra','Dans un train en marche, une passagère assise est immobile par rapport…','au train','au quai','à la Terre','aux arbres','Le mouvement dépend du référentiel choisi.'],
    ['in','Sur une chronophotographie, les positions sont de plus en plus espacées. Le mouvement est…','accéléré','ralenti','uniforme','immobile','L’objet parcourt une distance de plus en plus grande pendant la même durée.'],
    ['ca','Convertis 72 km/h en m/s.','20 m/s','259,2 m/s','7,2 m/s','36 m/s','72 ÷ 3,6 = 20 m/s.'],
    ['ra','Une nacelle de grande roue tourne à vitesse de valeur constante. Sa vitesse…','change de direction','ne change jamais de direction','est nulle','augmente sans arrêt','La valeur est constante, mais la direction change tout au long du cercle.']],
  exos: [
    ['ca','Une coureuse parcourt 400 m en 80 s. Calcule sa vitesse en m/s.',['5'],'v = d ÷ t = 400 ÷ 80 = 5 m/s.','Divise la distance par la durée.','m/s'],
    ['ca','Un piéton marche à 1,5 m/s pendant 10 minutes. Quelle distance parcourt-il, en mètres ?',['900'],'10 minutes = 600 s. d = v × t = 1,5 × 600 = 900 m.','Convertis d’abord en secondes.','m']] });
add('forces', {
  e: ['Une action mécanique est de **contact** (pousser) ou **à distance** (gravitation, aimant).', 'On la modélise par une **force** : point d’application, direction, sens et valeur en **newtons** (N). On la dessine par une flèche.', '**Interaction** : si A agit sur B, alors B agit sur A.', 'La **masse** (kg) est la même partout. Le **poids** (N) dépend du lieu.', 'Relation : **P = m × g**. Sur Terre, g ≈ 9,8 N/kg. Sur la Lune, g ≈ 1,6 N/kg.', '**Gravitation universelle** : deux objets qui ont une masse s’attirent, avec la même valeur de force. F = G × [[mA × mB|d²]], avec F en newtons, les masses en kg, d en mètres (entre les centres) et G ≈ 6,67 × 10⁻¹¹ N·m²/kg². La formule est donnée au brevet : il faut savoir l’utiliser.'],
  x: 'Un sac de 5 kg sur Terre : P = 5 × 9,8 = 49 N. Sur la Lune : 5 × 1,6 = 8 N, mais sa masse reste 5 kg.',
  p: 'Une balance affiche des kilogrammes : c’est une masse. Le poids se mesure en newtons, avec un dynamomètre.',
  qcm: [
    ['co','Quelle est l’unité du poids ?','Le newton','Le kilogramme','Le joule','Le watt','Le kilogramme est l’unité de la masse.'],
    ['co','Laquelle est une action à distance ?','L’attraction de la Terre','Le pied sur un ballon','La main sur une porte','Le vent sur une voile','La Terre attire les objets sans les toucher.'],
    ['ca','Quel est le poids d’un objet de 10 kg sur Terre ? (g = 9,8 N/kg)','98 N','10 N','19,8 N','0,98 N','P = m × g = 10 × 9,8 = 98 N.'],
    ['ra','Une astronaute va sur la Lune. Que se passe-t-il ?','Son poids diminue, sa masse reste la même','Sa masse diminue, son poids reste le même','Tout diminue','Rien ne change','La valeur de g est plus petite sur la Lune.'],
    ['ra','Un livre est immobile sur une table. Quelles forces s’équilibrent ?','Son poids et l’action de la table','Son poids et sa masse','Le poids du livre et celui de la table','Aucune force n’existe','La table pousse le livre vers le haut avec la même valeur que son poids.'],
    ['in','Une flèche de force mesure 3 cm. L’échelle est 1 cm pour 2 N. Quelle est la valeur de la force ?','6 N','3 N','1,5 N','5 N','3 × 2 = 6 N.'],
    ['co','La Terre attire la Lune. Que fait la Lune ?','Elle attire la Terre avec une force de même valeur','Elle attire la Terre avec une force plus petite','Elle n’attire pas la Terre','Elle repousse la Terre','C’est une interaction. Les deux forces ont la même valeur et des sens opposés.'],
    ['ra','Dans F = G × [[mA × mB|d²]], la distance d est multipliée par 2. Que devient la force ?','Elle est divisée par 4','Elle est divisée par 2','Elle est multipliée par 2','Elle ne change pas','La distance est au carré : 2² = 4. La force est donc divisée par 4.'],
    ['ra','Dans F = G × [[mA × mB|d²]], la masse mA est multipliée par 3. Que devient la force ?','Elle est multipliée par 3','Elle est multipliée par 9','Elle est divisée par 3','Elle ne change pas','La force est proportionnelle à chaque masse. Seule la distance est au carré.'],
    ['ca','Deux élèves de 50 kg sont à 1 m l’un de l’autre. Avec G ≈ 6,67 × 10⁻¹¹ N·m²/kg², la force de gravitation entre eux vaut environ…','1,7 × 10⁻⁷ N','1,7 × 10⁷ N','490 N','6,67 × 10⁻¹¹ N','F = 6,67 × 10⁻¹¹ × 50 × 50 ÷ 1² ≈ 1,7 × 10⁻⁷ N. Cette force est bien trop faible pour être sentie.']],
  exos: [
    ['ca','Calcule le poids d’un élève de 50 kg sur Terre, avec g = 9,8 N/kg.',['490'],'P = m × g = 50 × 9,8 = 490 N.','Multiplie la masse par g.','N'],
    ['ra','Un objet pèse 32 N sur la Lune (g = 1,6 N/kg). Trouve sa masse, puis son poids sur Terre (g = 9,8 N/kg).',0,'Sur la Lune : m = P ÷ g = 32 ÷ 1,6 = 20 kg.\nLa masse est la même partout : 20 kg sur Terre aussi.\nSur Terre : P = 20 × 9,8 = 196 N.','La masse ne change pas.'],
    ['ca','Un satellite est attiré par la Terre avec une force de 900 N. Sa distance au centre de la Terre est multipliée par 3. Combien vaut la nouvelle force ?',['100'],'Dans la formule, la distance est au carré : 3² = 9. La force est divisée par 9 : 900 ÷ 9 = 100 N.','La distance est au carré.','N'],
    ['ca','Calcule la force de gravitation entre la Terre et la Lune. Données : F = G × [[mA × mB|d²]], G = 6,67 × 10⁻¹¹ N·m²/kg², masse de la Terre 6 × 10²⁴ kg, masse de la Lune 7 × 10²² kg, distance 384 000 km.',0,'Je convertis la distance en mètres : 384 000 km = 3,84 × 10⁸ m.\nF = 6,67 × 10⁻¹¹ × (6 × 10²⁴ × 7 × 10²²) ÷ (3,84 × 10⁸)²\nF ≈ 1,9 × 10²⁰ N.\nLa Lune attire la Terre avec une force de même valeur.','Attention à l’unité de la distance, puis mets-la au carré.']] });
add('energie', {
  e: ['Formes d’énergie : cinétique, potentielle, thermique, électrique, chimique, nucléaire, lumineuse. Unité : le **joule** (J).', '**Énergie cinétique** : Ec = [[1|2]] × m × v², avec m en kg et v en m/s.', 'L’**énergie potentielle** de position augmente avec l’altitude.', '**Transfert** : l’énergie passe d’un objet à un autre. **Conversion** : elle change de forme.', 'L’énergie se **conserve** : elle ne se crée pas et ne disparaît pas. Une partie est souvent dissipée en chaleur.'],
  x: 'Une lampe convertit l’énergie électrique en énergie lumineuse et en énergie thermique.',
  p: 'La vitesse est au carré : si elle **double**, l’énergie cinétique est multipliée par **4**.',
  qcm: [
    ['co','Quelle est l’unité de l’énergie ?','Le joule','Le newton','Le volt','Le mètre','On utilise aussi le kilowattheure pour l’électricité.'],
    ['co','Un moteur électrique convertit surtout l’énergie électrique en énergie…','cinétique','nucléaire','chimique','lumineuse','Il met un objet en mouvement et chauffe un peu.'],
    ['ca','Quelle est l’énergie cinétique d’un objet de 2 kg à 3 m/s ?','9 J','6 J','18 J','3 J','Ec = 0,5 × 2 × 3² = 9 J.'],
    ['ra','La vitesse d’une voiture passe de 40 à 80 km/h. Son énergie cinétique est multipliée par…','4','2','8','40','La vitesse double, et 2² = 4. C’est pourquoi la vitesse aggrave les accidents.'],
    ['ra','Une balle tombe sans frottement. Son énergie potentielle…','se convertit en énergie cinétique','augmente pendant toute la chute','reste constante','devient chimique','Elle perd de l’altitude et gagne de la vitesse. L’énergie totale est conservée.'],
    ['in','Une lampe reçoit 10 J d’énergie électrique et fournit 4 J de lumière. Le reste est…','6 J d’énergie thermique','6 J d’énergie détruite','14 J d’énergie thermique','4 J d’énergie cinétique','L’énergie se conserve : 10 − 4 = 6 J dissipés en chaleur.']],
  exos: [
    ['ca','Calcule l’énergie cinétique d’un cycliste de 80 kg qui roule à 5 m/s.',['1000'],'Ec = 0,5 × 80 × 5² = 40 × 25 = 1 000 J.','Mets d’abord la vitesse au carré.','J'],
    ['ra','Une skieuse descend une piste. Décris les conversions d’énergie, avec et sans frottements.',0,'En haut : elle a de l’énergie potentielle, car elle est en altitude.\nPendant la descente : l’altitude diminue et la vitesse augmente. L’énergie potentielle se convertit en énergie cinétique.\nSans frottements : l’énergie totale reste la même sous ces deux formes.\nAvec frottements : une partie est convertie en énergie thermique. La skieuse va moins vite.','Altitude, vitesse, frottements.']] });
add('circuits', {
  e: ['Un circuit **en série** forme une seule boucle. Un circuit **en dérivation** en a plusieurs.', '**Intensité** I en **ampères** (A), mesurée par un **ampèremètre** branché en série.', '**Tension** U en **volts** (V), mesurée par un **voltmètre** branché en dérivation.', 'En série : l’intensité est la même partout, les tensions s’additionnent. En dérivation : la tension est la même, les intensités s’additionnent.', '**Loi d’Ohm** : U = R × I, avec la résistance R en **ohms** (Ω).'],
  x: 'Une résistance de 100 Ω est traversée par 0,05 A. U = 100 × 0,05 = 5 V.',
  p: 'Convertis les milliampères : 200 mA = 0,2 A. Avec 200 dans la formule, le résultat serait mille fois trop grand.',
  qcm: [
    ['co','Avec quel appareil mesure-t-on une tension ?','Un voltmètre','Un ampèremètre','Un thermomètre','Un pH-mètre','Il se branche en dérivation, aux bornes du dipôle.'],
    ['ra','Deux lampes sont en série. L’une grille. L’autre…','s’éteint','brille plus','brille pareil','explose','La boucle unique est ouverte : le courant ne circule plus.'],
    ['ca','En série, une pile de 9 V alimente deux dipôles. L’un a 4 V à ses bornes. L’autre a…','5 V','4 V','9 V','13 V','Les tensions s’additionnent : 9 − 4 = 5 V.'],
    ['ca','En dérivation, deux branches reçoivent 0,2 A et 0,3 A. L’intensité fournie par la pile est…','0,5 A','0,1 A','0,3 A','0,06 A','Les intensités s’additionnent : 0,2 + 0,3 = 0,5 A.'],
    ['ca','Une résistance de 50 Ω est traversée par 0,1 A. Quelle est sa tension ?','5 V','500 V','50,1 V','0,5 V','U = R × I = 50 × 0,1 = 5 V.'],
    ['ra','Pourquoi les prises d’une maison sont-elles en dérivation ?','Chaque appareil fonctionne seul sous 230 V','Pour diviser la tension','Pour économiser les fils','Pour les arrêter tous en même temps','La tension est la même dans chaque branche. Une panne n’arrête pas les autres appareils.']],
  exos: [
    ['ca','Une résistance a une tension de 12 V et une intensité de 0,4 A. Calcule sa résistance.',['30'],'R = U ÷ I = 12 ÷ 0,4 = 30 Ω.','Transforme U = R × I.','Ω'],
    ['ra','Trop d’appareils sont branchés sur une multiprise. Explique le danger.',0,'Sur une multiprise, les appareils sont en dérivation.\nLeurs intensités s’additionnent dans le fil principal.\nSi l’intensité totale est trop grande, le fil chauffe : c’est une surintensité.\nCela peut provoquer un incendie. Un disjoncteur ou un fusible coupe le courant.','Que font les intensités en dérivation ?']] });
add('puissance', {
  e: ['La **puissance** électrique d’un appareil s’exprime en **watts** (W) : **P = U × I**.', 'L’**énergie** consommée dépend de la durée : **E = P × t**.', 'Avec P en watts et t en secondes, E est en **joules**.', 'Avec P en **kilowatts** et t en **heures**, E est en **kilowattheures** (kWh).', 'Le coût se calcule en multipliant l’énergie en kWh par le prix d’un kWh.'],
  x: 'Un four de 2 000 W fonctionne 1 h 30. E = 2 kW × 1,5 h = 3 kWh.',
  p: '1 h 30 s’écrit **1,5 h** dans le calcul, pas 1,30 h.',
  qcm: [
    ['co','Quelle est l’unité de la puissance ?','Le watt','Le joule','Le volt','L’ampère','Le joule est l’unité de l’énergie.'],
    ['ca','Un appareil fonctionne sous 230 V avec 2 A. Quelle est sa puissance ?','460 W','115 W','232 W','228 W','P = U × I = 230 × 2 = 460 W.'],
    ['ca','Convertis 1 500 W en kilowatts.','1,5 kW','15 kW','150 kW','0,15 kW','1 kW = 1 000 W, donc 1 500 ÷ 1 000 = 1,5 kW.'],
    ['ca','Un radiateur de 1 000 W chauffe pendant 3 h. Quelle énergie consomme-t-il ?','3 kWh','3 000 kWh','0,33 kWh','1 003 kWh','E = P × t = 1 kW × 3 h = 3 kWh.'],
    ['in','Une facture indique 200 kWh à 0,20 € le kWh. Quel est le coût de cette énergie ?','40 €','1 000 €','4 €','200,20 €','200 × 0,20 = 40 €.'],
    ['ra','Deux lampes éclairent autant : 8 W et 60 W. Laquelle choisir ?','Celle de 8 W','Celle de 60 W','Aucune différence','Les deux ensemble','Pour la même durée, elle consomme beaucoup moins d’énergie.']],
  exos: [
    ['ca','Une lampe de 10 W reste allumée 5 h par jour pendant 30 jours. Calcule l’énergie consommée en kWh.',['1,5'],'Durée : 5 × 30 = 150 h. Puissance : 10 W = 0,01 kW.\nE = 0,01 × 150 = 1,5 kWh.','Convertis en kilowatts et en heures.','kWh'],
    ['ra','Un sèche-cheveux porte l’indication « 230 V, 1 840 W ». Peut-on le brancher sur un circuit protégé à 10 A ? Justifie.',0,'P = U × I, donc I = P ÷ U = 1 840 ÷ 230 = 8 A.\n8 A est inférieur à 10 A : on peut le brancher seul.\nSi d’autres appareils fonctionnent sur le même circuit, les intensités s’additionnent. La limite peut être dépassée.','Calcule l’intensité.']] });
add('lumiere', {
  e: ['Une **source primaire** produit sa lumière (Soleil, flamme). Un **objet diffusant** renvoie la lumière reçue (Lune, livre).', 'Dans un milieu transparent et homogène, la lumière se propage en **ligne droite**. On la modélise par un **rayon lumineux**.', 'Dans le vide, sa vitesse est d’environ **300 000 km/s**.', 'Une **année-lumière** est la distance parcourue par la lumière en un an, environ 10¹³ km.', 'D’autres rayonnements existent : ondes radio, infrarouges, rayons X.'],
  x: 'La lumière du Soleil parcourt 150 millions de km. Durée : 150 000 000 ÷ 300 000 = 500 s, soit environ 8 minutes.',
  p: 'La Lune n’est pas une source primaire. On la voit car elle diffuse la lumière du Soleil.',
  qcm: [
    ['co','Laquelle est une source primaire de lumière ?','Une étoile','La Lune','Un miroir','Une feuille blanche','Les trois autres renvoient une lumière reçue.'],
    ['co','Quelle est la vitesse de la lumière dans le vide ?','300 000 km/s','340 m/s','300 000 m/s','300 km/h','340 m/s est la vitesse du son dans l’air.'],
    ['ra','Pourquoi une ombre se forme-t-elle derrière un objet opaque ?','La lumière va en ligne droite','La lumière contourne l’objet','L’objet produit du noir','L’air bloque la lumière','La lumière ne peut pas contourner l’objet.'],
    ['ca','La lumière parcourt 300 000 km en 1 s. Quelle distance parcourt-elle en 10 s ?','3 000 000 km','30 000 km','300 010 km','3 000 km','300 000 × 10 = 3 000 000 km.'],
    ['ra','Pour voir un objet, il faut que…','de la lumière venant de lui entre dans l’œil','un rayon parte de l’œil vers l’objet','l’objet soit une source primaire','l’objet soit blanc','L’objet peut produire la lumière ou la diffuser.'],
    ['in','Une étoile est à 4,2 années-lumière. Sa lumière met…','4,2 ans à nous parvenir','4,2 jours','4,2 heures','300 000 ans à nous parvenir','C’est la définition de l’année-lumière.']],
  exos: [
    ['ca','Un signal laser met 1,3 s pour aller de la Terre à la Lune, à 300 000 km/s. Calcule la distance en km.',['390000'],'d = v × t = 300 000 × 1,3 = 390 000 km. La distance réelle moyenne est d’environ 384 000 km.','Multiplie la vitesse par la durée.','km'],
    ['de','Propose une expérience pour montrer que la lumière se propage en ligne droite.',0,'Matériel : une lampe et trois cartons percés d’un trou à la même hauteur.\nJ’aligne les trois trous : je vois la lumière à travers.\nJe décale un carton : je ne vois plus la lumière.\nConclusion : la lumière traverse seulement si les trous sont alignés, donc elle se propage en ligne droite.\nSécurité : ne jamais regarder un laser ou le Soleil.','Trois trous alignés, puis un décalé.']] });
add('son', {
  e: ['Un son est produit par une **vibration**. Il a besoin d’un **milieu matériel** (air, eau, solide) : il ne se propage pas dans le vide.', 'Dans l’air, sa vitesse est d’environ **340 m/s**. Il va plus vite dans l’eau et dans l’acier.', 'La **fréquence** est le nombre de vibrations par seconde, en **hertz** (Hz). Un son aigu a une grande fréquence.', 'L’oreille humaine entend d’environ **20 Hz à 20 000 Hz**. En dessous : **infrasons**. Au-dessus : **ultrasons**.', 'Le niveau sonore se mesure en **décibels** (dB). Un son trop fort ou trop long abîme l’oreille.'],
  x: 'On entend le tonnerre 3 s après l’éclair. Distance : 340 × 3 = 1 020 m, soit environ 1 km.',
  p: 'Avec un **écho** ou un sonar, le son fait un aller-retour. Il faut diviser la distance par 2.',
  qcm: [
    ['co','Dans quel milieu le son ne se propage-t-il pas ?','Le vide','L’eau','L’acier','L’air','Il faut des particules pour transmettre la vibration.'],
    ['co','Quelle est l’unité de la fréquence ?','Le hertz','Le décibel','Le watt','Le newton','Le décibel mesure le niveau sonore.'],
    ['co','Un son de 40 000 Hz est…','un ultrason','un infrason','un son grave audible','un son aigu audible','Il dépasse 20 000 Hz : l’oreille humaine ne l’entend pas.'],
    ['ca','Un son se propage à 340 m/s. Quelle distance parcourt-il en 5 s ?','1 700 m','68 m','345 m','340 m','d = v × t = 340 × 5 = 1 700 m.'],
    ['ra','Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?','La lumière est bien plus rapide que le son','L’éclair se produit bien avant le tonnerre','Le tonnerre est plus loin','L’œil est plus sensible','Les deux se produisent en même temps, mais le son met plus de temps.'],
    ['ra','Un sonar reçoit un écho après 2 s dans l’eau, à 1 500 m/s. À quelle profondeur est le fond ?','1 500 m','3 000 m','750 m','6 000 m','Aller-retour : 1 500 × 2 = 3 000 m. Aller simple : 1 500 m.']],
  exos: [
    ['ca','Tu entends le tonnerre 6 s après l’éclair. À quelle distance est l’orage, en mètres ? (340 m/s)',['2040'],'d = 340 × 6 = 2 040 m, soit environ 2 km. On néglige la durée du trajet de la lumière.','Distance = vitesse × durée.','m'],
    ['ra','Dans un film, on entend une explosion dans l’espace. Est-ce réaliste ? Explique.',0,'Non, ce n’est pas réaliste.\nUn son est une vibration qui se transmet dans un milieu matériel.\nL’espace est presque vide : il n’y a pas assez de particules pour transmettre la vibration.\nOn pourrait voir l’explosion, car la lumière se propage dans le vide, mais pas l’entendre.','Le son a besoin de quoi ?']] });
