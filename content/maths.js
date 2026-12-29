/* Maths. Contenu rédigé pour l'application à partir du programme de cycle 4 et des attendus de fin de 3e (voir sources.js).
   qcm : [compétence, question, bonne réponse, mauvaises réponses…, explication en dernier]
   exos : [compétence, énoncé, [réponses acceptées] ou 0 si auto-évaluation, correction, indice, unité]
   Notations : [[a|b]] fraction, **gras**, \n retour à la ligne. */
add('relatifs', {
  e: ['Additionner deux fractions : on les met d’abord **au même dénominateur**.', 'Multiplier : numérateurs entre eux, dénominateurs entre eux. [[a|b]] × [[c|d]] = [[a × c|b × d]].', 'Diviser par une fraction, c’est **multiplier par son inverse**. L’inverse de [[3|4]] est [[4|3]].', 'Produit de deux relatifs : même signe, résultat positif ; signes contraires, résultat négatif.'],
  x: '[[2|3]] − [[1|4]] = [[8|12]] − [[3|12]] = [[5|12]]',
  p: 'On n’additionne jamais les dénominateurs. [[1|2]] + [[1|3]] ne fait pas [[2|5]], mais [[5|6]].',
  qcm: [
    ['ca','Calcule [[1|2]] + [[1|3]].','[[5|6]]','[[2|5]]','[[1|6]]','[[2|6]]','On écrit [[3|6]] + [[2|6]] = [[5|6]]. Additionner les dénominateurs donnerait [[2|5]], qui est plus petit que [[1|2]] : impossible.'],
    ['ca','Calcule (−7) × (−3).','21','−21','−10','10','Les deux facteurs ont le même signe, le produit est positif : 7 × 3 = 21.'],
    ['ca','Calcule [[2|3]] ÷ [[4|5]].','[[5|6]]','[[8|15]]','[[6|5]]','[[2|15]]','On multiplie par l’inverse : [[2|3]] × [[5|4]] = [[10|12]] = [[5|6]].'],
    ['ca','Calcule 5 − 8 + (−4).','−7','1','−1','7','5 − 8 = −3, puis −3 − 4 = −7.'],
    ['mo','Léa lit [[2|5]] d’un livre de 150 pages. Combien de pages a-t-elle lues ?','60','75','30','375','[[2|5]] de 150, c’est 150 ÷ 5 × 2 = 60. Le mot « de » se traduit par une multiplication.'],
    ['ra','Quel est le signe d’un produit de 5 facteurs négatifs ?','Négatif','Positif','On ne peut pas savoir','Nul','Avec un nombre **impair** de facteurs négatifs, le produit est négatif.']],
  exos: [
    ['ca','Calcule [[3|4]] + [[5|6]]. Donne le résultat en fraction irréductible (écris a/b).',['19/12'],'On cherche un dénominateur commun : 12.\n[[3|4]] = [[9|12]] et [[5|6]] = [[10|12]].\nLa somme vaut [[19|12]]. 19 est premier et ne divise pas 12, la fraction est irréductible.','Un multiple commun de 4 et 6 est 12.'],
    ['mo','Dans une classe, [[1|3]] des élèves viennent à vélo et [[2|5]] viennent en bus. Quelle fraction vient autrement ? (écris a/b)',['4/15'],'À vélo ou en bus : [[1|3]] + [[2|5]] = [[5|15]] + [[6|15]] = [[11|15]].\nAutrement : 1 − [[11|15]] = [[4|15]].','La classe entière correspond à 1.']]});

add('puissances', {
  e: ['aⁿ est le produit de n facteurs égaux à a. Exemple : 2⁵ = 32.', '10⁻ⁿ = [[1|10ⁿ]]. Exemple : 10⁻³ = 0,001.', '10ⁿ × 10ᵐ = 10ⁿ⁺ᵐ et [[10ⁿ|10ᵐ]] = 10ⁿ⁻ᵐ et (10ⁿ)ᵐ = 10ⁿˣᵐ.', 'Notation scientifique : a × 10ⁿ, avec **1 ≤ a < 10** (ou son opposé si le nombre est négatif).'],
  x: '0,00052 = 5,2 × 10⁻⁴ et 73 000 = 7,3 × 10⁴',
  p: '(−3)² = 9 mais −3² = −9. Sans parenthèses, le carré ne porte que sur 3.',
  qcm: [
    ['ca','Écris 10⁵ × 10⁻² sous la forme d’une seule puissance.','10³','10⁻¹⁰','10⁷','20³','On additionne les exposants : 5 + (−2) = 3.'],
    ['ca','Quelle est la notation scientifique de 45 600 ?','4,56 × 10⁴','45,6 × 10³','456 × 10²','4,56 × 10³','Le premier nombre doit être compris entre 1 et 10, et 4,56 × 10 000 = 45 600. Avec 10³, on obtiendrait 4 560.'],
    ['ca','Combien vaut 2⁻³ ?','[[1|8]]','−8','−6','[[1|6]]','2⁻³ = [[1|2³]] = [[1|8]]. Un exposant négatif ne rend pas le nombre négatif.'],
    ['ca','Combien vaut −4² ?','−16','16','−8','8','Le carré porte seulement sur 4 : −(4 × 4) = −16.'],
    ['ca','Simplifie [[10⁷|10³]].','10⁴','10¹⁰','10²¹','1⁴','On soustrait les exposants : 7 − 3 = 4.'],
    ['ra','Quel nombre est le plus grand ?','2,1 × 10⁶','9,8 × 10⁵','8 × 10⁴','9,99 × 10⁵','En notation scientifique, on compare d’abord les exposants : 10⁶ gagne sur 10⁵.']],
  exos: [
    ['ca','Donne l’écriture décimale de 3,07 × 10⁻³.',['0,00307'],'Multiplier par 10⁻³, c’est diviser par 1 000. 3,07 ÷ 1 000 = 0,00307.','Décale chaque chiffre de 3 rangs vers la droite.'],
    ['mo','Un fichier pèse 4 × 10⁶ octets. Une clé peut contenir 8 × 10⁹ octets. Combien de fichiers de ce type tiennent sur la clé ?',['2000','2×10^3'],'[[8 × 10⁹|4 × 10⁶]] = 2 × 10³ = 2 000 fichiers.','Divise les nombres entre eux, puis les puissances entre elles.']]});

add('racine', {
  e: ['√a est le nombre **positif** dont le carré vaut a. Il existe seulement si a est positif.', '(√a)² = a.', 'Carrés parfaits à connaître : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.', 'Pour encadrer √20 : 16 < 20 < 25, donc 4 < √20 < 5.'],
  x: 'Un carré a une aire de 30 cm². Son côté mesure √30 cm, soit environ 5,5 cm.',
  p: '√(9 + 16) = √25 = 5, alors que √9 + √16 = 7. La racine d’une somme n’est pas la somme des racines.',
  qcm: [
    ['ca','Combien vaut √81 ?','9','40,5','−9','81','9 × 9 = 81 et une racine carrée est toujours positive.'],
    ['ra','Entre quels entiers se trouve √50 ?','7 et 8','5 et 6','24 et 26','6 et 7','49 < 50 < 64, donc 7 < √50 < 8.'],
    ['ca','Combien vaut (√13)² ?','13','169','6,5','26','Par définition, le carré de √13 est 13.'],
    ['ca','Combien vaut √(36 + 64) ?','10','14','100','50','On calcule d’abord la somme : √100 = 10. Faire 6 + 8 = 14 est l’erreur classique.'],
    ['mo','L’aire d’un carré est 121 m². Combien mesure son côté ?','11 m','30,25 m','60,5 m','12 m','On cherche le nombre positif dont le carré est 121 : c’est 11.'],
    ['ca','Combien vaut √7 × √7 ?','7','49','√14','14','√7 × √7 = (√7)² = 7.']],
  exos: [
    ['ca','Donne l’arrondi au dixième de √75.',['8,7'],'La calculatrice donne √75 ≈ 8,660. Le chiffre des centièmes est 6, on arrondit donc à 8,7.','Vérifie : le résultat est entre 8 et 9.'],
    ['mo','Un jardin carré a une aire de 196 m². Quelle longueur de clôture faut-il pour en faire le tour ?',['56'],'Le côté mesure √196 = 14 m.\nLe périmètre vaut 4 × 14 = 56 m.','Trouve d’abord le côté.','m']]});

add('premiers', {
  e: ['Un nombre premier a **exactement deux diviseurs** : 1 et lui-même. Début de la liste : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.', 'Critères : par 2 (finit par 0, 2, 4, 6, 8), par 5 (finit par 0 ou 5), par 3 (somme des chiffres divisible par 3), par 9 (somme divisible par 9).', 'Tout entier supérieur à 1 se décompose en produit de facteurs premiers.', 'Une fraction est irréductible quand le numérateur et le dénominateur n’ont que 1 comme diviseur commun.'],
  x: '84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. Donc [[84|126]] = [[2|3]].',
  p: '1 n’est pas premier : il n’a qu’un seul diviseur. 2 est le seul nombre premier pair.',
  qcm: [
    ['ra','Lequel de ces nombres est premier ?','37','39','51','91','39 = 3 × 13, 51 = 3 × 17 et 91 = 7 × 13. Seul 37 n’a pas d’autre diviseur que 1 et 37.'],
    ['ca','Quelle est la décomposition de 60 en facteurs premiers ?','2² × 3 × 5','4 × 15','2 × 30','2 × 3 × 5','4, 15 et 30 ne sont pas premiers, et 2 × 3 × 5 = 30.'],
    ['ca','Simplifie [[45|60]] au maximum.','[[3|4]]','[[9|12]]','[[15|20]]','[[5|6]]','Le plus grand diviseur commun est 15 : 45 = 3 × 15 et 60 = 4 × 15.'],
    ['ra','Par quoi 4 725 est-il divisible ?','Par 3, 5 et 9','Par 2 et 5','Par 5 et 10','Par 5 seulement','Il finit par 5 et la somme de ses chiffres est 18, divisible par 3 et par 9.'],
    ['ra','Pourquoi 1 n’est-il pas premier ?','Il a un seul diviseur','Il est impair','Il est trop petit','Il est divisible par 0','Un nombre premier a exactement deux diviseurs différents.'],
    ['mo','On partage 48 roses et 36 tulipes en bouquets identiques, sans reste. Combien de bouquets au maximum ?','12','6','4','84','On cherche le plus grand diviseur commun de 48 et 36. C’est 12 : chaque bouquet a 4 roses et 3 tulipes.']],
  exos: [
    ['ca','Rends [[210|126]] irréductible (écris a/b).',['5/3'],'210 = 2 × 3 × 5 × 7 et 126 = 2 × 3² × 7.\nOn simplifie par 2 × 3 × 7 = 42 : [[210|126]] = [[5|3]].','Décompose les deux nombres en facteurs premiers.'],
    ['mo','Deux lumières clignotent ensemble à 20 h. L’une clignote toutes les 12 secondes, l’autre toutes les 18 secondes. Au bout de combien de secondes clignoteront-elles à nouveau ensemble ?',['36'],'On cherche le plus petit multiple commun.\nMultiples de 12 : 12, 24, 36… Multiples de 18 : 18, 36…\nElles clignotent ensemble au bout de 36 secondes.','Écris les premiers multiples de 12 et de 18.','s']]});

add('litteral', {
  e: ['Distributivité : k(a + b) = ka + kb.', 'Double distributivité : (a + b)(c + d) = ac + ad + bc + bd.', 'Identité remarquable : (a + b)(a − b) = **a² − b²**.', 'Factoriser, c’est transformer une somme en produit : on cherche le facteur commun ou l’identité a² − b².'],
  x: '(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15',
  p: 'Un signe moins devant une parenthèse change **tous** les signes : 5 − (x − 2) = 5 − x + 2 = 7 − x.',
  qcm: [
    ['ca','Développe 3(2x − 5).','6x − 15','6x − 5','5x − 15','6x + 15','3 multiplie chaque terme : 3 × 2x = 6x et 3 × (−5) = −15.'],
    ['ca','Développe et réduis (x + 4)(x + 2).','x² + 6x + 8','x² + 8','2x + 6','x² + 8x + 6','x² + 2x + 4x + 8 = x² + 6x + 8. Il ne faut pas oublier les deux produits du milieu.'],
    ['ca','Factorise x² − 49.','(x + 7)(x − 7)','(x − 7)²','x(x − 49)','(x + 49)(x − 1)','49 = 7², on reconnaît a² − b² avec a = x et b = 7.'],
    ['ca','Factorise 6x² + 9x.','3x(2x + 3)','3(2x + 9x)','x(6x + 9x)','15x³','3x est un facteur commun : 6x² = 3x × 2x et 9x = 3x × 3.'],
    ['ca','Réduis 7 − (3x − 2).','9 − 3x','5 − 3x','4x − 2','9 + 3x','Le moins change les deux signes : 7 − 3x + 2 = 9 − 3x.'],
    ['mo','Quelle expression traduit « le double de la somme de x et de 3 » ?','2(x + 3)','2x + 3','x² + 3','x + 6','On calcule d’abord la somme x + 3, puis on la double : les parenthèses sont indispensables.']],
  exos: [
    ['ca','Calcule de tête 103 × 97 en utilisant une identité remarquable.',['9991'],'103 × 97 = (100 + 3)(100 − 3) = 100² − 3² = 10 000 − 9 = 9 991.','103 = 100 + 3 et 97 = 100 − 3.'],
    ['ra','Montre que, pour tout entier n, (n + 1)² − n² est un nombre impair.',0,'(n + 1)² = (n + 1)(n + 1) = n² + 2n + 1.\nDonc (n + 1)² − n² = 2n + 1.\nn est entier, donc 2n est pair et 2n + 1 est impair. C’est démontré.','Développe (n + 1)(n + 1). Un nombre impair s’écrit 2n + 1.']]});

add('equations', {
  e: ['Résoudre une équation, c’est trouver **toutes** les valeurs qui rendent l’égalité vraie.', 'On peut ajouter, soustraire, multiplier ou diviser les deux membres par un même nombre non nul.', 'Un produit est nul si **au moins un** de ses facteurs est nul.', 'x² = a a deux solutions, √a et −√a, si a est strictement positif.'],
  x: '5x − 3 = 2x + 9\n3x = 12\nx = 4. Vérification : 5 × 4 − 3 = 17 et 2 × 4 + 9 = 17.',
  p: 'x² = 25 a deux solutions, 5 **et −5**. On oublie souvent la solution négative.',
  qcm: [
    ['ca','Résous 4x + 7 = 31.','x = 6','x = 9,5','x = 24','x = 20','On soustrait 7 : 4x = 24. On divise par 4 : x = 6.'],
    ['ca','Résous 5x − 2 = 3x + 8.','x = 5','x = 3','x = 1,25','x = 10','5x − 3x = 8 + 2, donc 2x = 10 et x = 5.'],
    ['ra','Quelles sont les solutions de (x − 3)(x + 5) = 0 ?','3 et −5','−3 et 5','3 et 5','−15','x − 3 = 0 donne 3, et x + 5 = 0 donne −5.'],
    ['ca','Quelles sont les solutions de x² = 16 ?','4 et −4','4 seulement','8','256','4² = 16 et (−4)² = 16.'],
    ['mo','Je pense à un nombre, je le triple et j’ajoute 4. J’obtiens 25. Quelle équation convient ?','3x + 4 = 25','3(x + 4) = 25','x + 7 = 25','3x = 29','On triple d’abord (3x), puis on ajoute 4.'],
    ['ch','Quel nombre est solution de x² − x = 6 ?','3','2','6','−3','On teste : 3² − 3 = 9 − 3 = 6. Pour −3 on trouve 12, ce n’est pas une solution.']],
  exos: [
    ['mo','Un rectangle a un périmètre de 34 cm. Sa longueur mesure 5 cm de plus que sa largeur. Combien mesure sa largeur ?',['6'],'Soit x la largeur. La longueur est x + 5.\n2(x + x + 5) = 34, donc 4x + 10 = 34.\n4x = 24 et x = 6. Vérification : 2 × (6 + 11) = 34.','Appelle x la largeur et écris le périmètre.','cm'],
    ['ca','Résous 7 − 2x = 3x − 8.',['3'],'7 + 8 = 3x + 2x, donc 15 = 5x et x = 3.\nVérification : 7 − 6 = 1 et 9 − 8 = 1.','Regroupe les x du côté où il y en a le plus.']]});

add('stats', {
  e: ['Moyenne : somme des valeurs divisée par l’effectif total. Avec des effectifs, on multiplie chaque valeur par son effectif.', 'Médiane : elle partage la série **rangée** en deux groupes de même effectif.', 'Étendue : plus grande valeur moins plus petite valeur.', 'Fréquence : effectif divisé par effectif total.'],
  x: 'Série 4 ; 7 ; 9 ; 12 ; 18 : moyenne 50 ÷ 5 = 10, médiane 9, étendue 18 − 4 = 14.',
  p: 'Pour la médiane, il faut d’abord **ranger** les valeurs dans l’ordre.',
  qcm: [
    ['ca','Quelle est la moyenne de 8, 12, 13 et 15 ?','12','12,5','48','11','(8 + 12 + 13 + 15) ÷ 4 = 48 ÷ 4 = 12. 12,5 est la médiane.'],
    ['ra','Quelle est la médiane de 9 ; 3 ; 14 ; 5 ; 11 ?','9','14','8,4','5','On range : 3 ; 5 ; 9 ; 11 ; 14. La valeur du milieu est 9.'],
    ['ca','Quelle est l’étendue de 17 ; 4 ; 22 ; 9 ?','18','22','13','5','22 − 4 = 18. L’étendue se calcule avec le maximum et le minimum.'],
    ['co','La médiane des notes est 11. Que peut-on dire ?','Au moins la moitié des élèves a 11 ou moins','La moyenne de la classe est aussi égale à 11','Tout le monde a environ 11','La meilleure note est 22','La médiane coupe la série rangée en deux groupes. Elle ne dit rien de la moyenne.'],
    ['ca','Dans une classe de 25 élèves, 10 font du sport. Quelle est la fréquence ?','40 %','10 %','25 %','2,5 %','[[10|25]] = 0,4, soit 40 %.'],
    ['ra','On remplace la plus grande valeur d’une série de 9 nombres par une valeur encore plus grande. Que se passe-t-il ?','La médiane ne change pas','La moyenne ne change pas','L’étendue ne change pas','Rien ne change','La valeur du milieu reste la même. La moyenne et l’étendue augmentent.']],
  exos: [
    ['ca','Notes d’une élève : 11 (coefficient 1), 14 (coefficient 2) et 9 (coefficient 1). Quelle est sa moyenne ?',['12'],'(11 × 1 + 14 × 2 + 9 × 1) ÷ (1 + 2 + 1) = 48 ÷ 4 = 12.','Divise par la somme des coefficients.'],
    ['co','Deux équipes ont la même moyenne de 10 points par match. L’étendue de l’équipe A est 3, celle de l’équipe B est 18. Compare les deux équipes en une ou deux phrases.',0,'Les deux équipes marquent autant en moyenne. L’équipe A est beaucoup plus régulière, car ses scores sont proches les uns des autres. Ceux de l’équipe B sont très dispersés.','Que mesure l’étendue ?']]});

add('probas', {
  e: ['Une probabilité est un nombre **entre 0 et 1**.', 'Si toutes les issues ont la même chance : probabilité = [[issues favorables|issues possibles]].', 'Événement contraire : P(non A) = 1 − P(A).', 'La somme des probabilités de toutes les issues vaut 1.'],
  x: 'On lance un dé équilibré. P(obtenir un multiple de 3) = [[2|6]] = [[1|3]], car seuls 3 et 6 conviennent.',
  p: 'Après 5 « pile » de suite, la probabilité d’obtenir « face » reste [[1|2]]. La pièce n’a pas de mémoire.',
  qcm: [
    ['ca','Une urne contient 3 boules rouges et 5 vertes. Quelle est la probabilité de tirer une rouge ?','[[3|8]]','[[3|5]]','[[1|3]]','[[5|8]]','Il y a 8 boules au total, dont 3 rouges.'],
    ['ra','Laquelle de ces valeurs ne peut pas être une probabilité ?','1,2','0','[[3|4]]','1','Une probabilité est toujours comprise entre 0 et 1.'],
    ['ca','La probabilité qu’il pleuve est 0,35. Quelle est la probabilité qu’il ne pleuve pas ?','0,65','0,35','−0,35','1,35','C’est l’événement contraire : 1 − 0,35 = 0,65.'],
    ['ra','On obtient 4 fois « pile » de suite avec une pièce équilibrée. Au 5ᵉ lancer, la probabilité de « pile » est…','[[1|2]]','plus petite que [[1|2]]','plus grande que [[1|2]]','[[1|5]]','Les lancers sont indépendants, chaque lancer garde la même probabilité.'],
    ['re','On lance deux pièces équilibrées. Quelle est la probabilité d’obtenir deux « face » ?','[[1|4]]','[[1|2]]','[[1|3]]','[[2|3]]','Quatre issues ont la même chance : PP, PF, FP, FF. Une seule convient.'],
    ['co','Que veut dire « événement certain » ?','Sa probabilité est 1','Sa probabilité est 0','Il arrive souvent','Sa probabilité est [[1|2]]','Certain signifie qu’il se produit toujours : probabilité 1.']],
  exos: [
    ['mo','Un sac contient 12 jetons bleus et des jetons rouges. La probabilité de tirer un jeton bleu est [[1|4]]. Combien y a-t-il de jetons rouges ?',['36'],'Les 12 jetons bleus représentent un quart du sac. Il y a donc 12 × 4 = 48 jetons.\nJetons rouges : 48 − 12 = 36.','Trouve d’abord le nombre total de jetons.'],
    ['re','On lance deux dés équilibrés à 6 faces et on additionne. Quelle est la probabilité d’obtenir 7 ? (écris a/b, irréductible)',['1/6','6/36'],'Un tableau à double entrée montre 36 issues.\nSix donnent 7 : 1+6, 2+5, 3+4, 4+3, 5+2, 6+1.\nLa probabilité est [[6|36]] = [[1|6]].','Fais un tableau de 6 lignes et 6 colonnes.']]});

add('proportion', {
  e: ['Un tableau est proportionnel si on passe d’une ligne à l’autre en multipliant toujours par **le même nombre**.', 'Augmenter de 20 %, c’est multiplier par 1,20. Diminuer de 20 %, c’est multiplier par 0,80.', 'Partager 60 € selon le ratio 2:3, c’est faire 5 parts de 12 €, soit 24 € et 36 €.', 'Le graphique d’une situation proportionnelle est une droite qui passe par l’origine.'],
  x: 'Un pull à 45 € est soldé à −30 % : 45 × 0,70 = 31,50 €.',
  p: 'Une hausse de 10 % puis une baisse de 10 % ne ramène pas au départ : 1,10 × 0,90 = 0,99.',
  qcm: [
    ['ca','6 cahiers coûtent 9 €. Combien coûtent 10 cahiers au même prix unitaire ?','15 €','13 €','12 €','18 €','Un cahier coûte 1,50 €, donc 10 cahiers coûtent 15 €. Ajouter 4 ne marche pas.'],
    ['mo','Par quel nombre multiplie-t-on pour baisser un prix de 15 % ?','0,85','0,15','1,15','−15','Il reste 100 % − 15 % = 85 % du prix.'],
    ['ca','Deux amis partagent 80 € selon le ratio 3:5. Combien reçoit celui qui a la plus petite part ?','30 €','50 €','24 €','40 €','8 parts, donc 80 ÷ 8 = 10 € par part. La plus petite part vaut 3 × 10 = 30 €.'],
    ['re','Quel graphique représente une situation de proportionnalité ?','Une droite passant par l’origine','N’importe quelle droite','Une courbe qui monte','Une droite parallèle à l’axe horizontal','Il faut deux conditions : des points alignés, et alignés avec l’origine.'],
    ['ca','Un prix passe de 40 € à 50 €. Quelle est l’augmentation en pourcentage ?','25 %','10 %','20 %','80 %','L’augmentation est de 10 € par rapport à 40 € : [[10|40]] = 25 %.'],
    ['ra','Un article augmente de 50 % puis baisse de 50 %. Le prix final est…','plus bas qu’au départ','égal au départ','plus haut qu’au départ','nul','1,5 × 0,5 = 0,75. Le prix final vaut 75 % du prix de départ.']],
  exos: [
    ['ca','Un vélo coûte 260 €. Il est soldé à −35 %. Quel est le nouveau prix ?',['169'],'Il reste 65 % du prix : 260 × 0,65 = 169 €.','100 − 35 = 65.','€'],
    ['mo','Après une hausse de 20 %, une place coûte 54 €. Quel était son prix avant la hausse ?',['45'],'Prix de départ × 1,20 = 54.\nPrix de départ = 54 ÷ 1,20 = 45 €.\nVérification : 45 × 1,20 = 54.','Ne calcule pas 20 % de 54, la hausse porte sur l’ancien prix.','€']]});

add('fonction', {
  e: ['Une fonction associe à chaque nombre x **un seul** nombre, noté f(x).', 'Si f(3) = 7, alors 7 est l’**image** de 3, et 3 est un **antécédent** de 7.', 'Sur un graphique : on lit x sur l’axe horizontal et f(x) sur l’axe vertical.', 'Un nombre peut avoir aucun, un ou plusieurs antécédents.'],
  x: 'f(x) = x² + 1. L’image de 3 est 3² + 1 = 10. Les antécédents de 10 sont 3 et −3.',
  p: 'Ne confonds pas : dans f(a) = b, l’**image** b est à droite, l’antécédent a est dans la parenthèse.',
  qcm: [
    ['ca','f(x) = 2x² − 3. Quelle est l’image de −2 ?','5','−11','−19','13','f(−2) = 2 × 4 − 3 = 5, car (−2)² = 4.'],
    ['co','f(4) = −1. Quelle phrase est vraie ?','4 est un antécédent de −1','4 est l’image de −1','−1 est un antécédent de 4','La fonction vaut 4','L’image est −1. L’antécédent est le nombre dans la parenthèse, donc 4.'],
    ['ca','g(x) = 3x + 5. Quel est l’antécédent de 20 ?','5','65','25','[[20|3]]','On résout 3x + 5 = 20, donc 3x = 15 et x = 5.'],
    ['re','Le point A(2 ; 6) est sur la courbe de f. Que peut-on écrire ?','f(2) = 6','f(6) = 2','f(2 ; 6) = 0','f = 2 × 6','L’abscisse 2 est l’antécédent, l’ordonnée 6 est l’image.'],
    ['ra','Combien d’images un nombre peut-il avoir par une fonction ?','Une seule au maximum','Deux','Autant qu’on veut','Au moins deux','Une fonction associe à un nombre une seule image. Ce sont les antécédents qui peuvent être plusieurs.'],
    ['re','Pour lire les antécédents de 3 sur un graphique, on part…','de 3 sur l’axe vertical','de 3 sur l’axe horizontal','de l’origine','du point le plus haut','3 est ici une image, on la place donc sur l’axe des ordonnées, puis on rejoint la courbe.']],
  exos: [
    ['ca','f(x) = (x − 1)(x + 4). Calcule f(3).',['14'],'f(3) = (3 − 1)(3 + 4) = 2 × 7 = 14.','Remplace chaque x par 3.'],
    ['mo','Programme : choisir un nombre, le multiplier par 4, ajouter 6. On appelle h la fonction associée. Quel nombre faut-il choisir pour obtenir 0 ?',['-1,5','-3/2'],'h(x) = 4x + 6. On résout 4x + 6 = 0.\n4x = −6, donc x = −1,5.','Écris h(x), puis résous h(x) = 0.']]});

add('affines', {
  fig: 'affine',
  e: ['Fonction linéaire : f(x) = ax. Sa droite passe par l’origine et elle traduit une situation **proportionnelle**.', 'Fonction affine : f(x) = ax + b. Sa représentation est une droite.', 'a est le **coefficient directeur** : quand x augmente de 1, f(x) varie de a.', 'b est l’**ordonnée à l’origine** : c’est f(0).'],
  x: 'Un taxi prend 4 € au départ puis 2 € par km : f(x) = 2x + 4. Pour 7 km, f(7) = 18 €.',
  p: 'Si a est négatif, la droite **descend**. Une droite peut commencer haut et descendre.',
  qcm: [
    ['re','La droite de f(x) = −2x + 3 coupe l’axe vertical au point d’ordonnée…','3','−2','1,5','0','Sur l’axe vertical, x = 0 et f(0) = 3.'],
    ['ra','Laquelle de ces fonctions est linéaire ?','f(x) = −4x','f(x) = 4x + 1','f(x) = x²','f(x) = 5','Une fonction linéaire s’écrit ax, sans rien ajouter.'],
    ['mo','Abonnement de 15 € puis 3 € par séance. Quel est le prix de x séances ?','3x + 15','15x + 3','18x','3x − 15','Le prix fixe est 15, le prix qui dépend de x est 3x.'],
    ['ca','f est affine, f(0) = 5 et f(1) = 8. Combien vaut f(4) ?','17','20','13','32','b = 5 et a = 8 − 5 = 3, donc f(4) = 3 × 4 + 5 = 17.'],
    ['re','La droite d’une fonction affine descend de gauche à droite. Que peut-on dire de a ?','a est négatif','a est positif','a vaut 0','a est égal à b','Quand x augmente, f(x) diminue, donc a est négatif.'],
    ['ra','Une augmentation de 5 % se modélise par la fonction…','f(x) = 1,05x','f(x) = x + 5','f(x) = 0,05x','f(x) = 5x','On multiplie par 1 + [[5|100]] = 1,05.']],
  exos: [
    ['mo','Salle A : 8 € la séance. Salle B : 30 € d’abonnement puis 5 € la séance. À partir de combien de séances la salle B devient-elle strictement moins chère ?',['11'],'On compare 8x et 5x + 30.\nÉgalité : 3x = 30, donc x = 10. À 10 séances, les deux coûtent 80 €.\nLa salle B est donc moins chère à partir de 11 séances (85 € contre 88 €).','Cherche d’abord quand les deux prix sont égaux.','séances'],
    ['ca','f est affine avec f(2) = 7 et f(5) = 16. Détermine le coefficient directeur a.',['3'],'a = [[16 − 7|5 − 2]] = [[9|3]] = 3. On trouve ensuite b = 7 − 3 × 2 = 1, donc f(x) = 3x + 1.','Quand x augmente de 3, de combien augmente f(x) ?']]});

add('volumes', {
  e: ['Aires : rectangle L × l ; triangle [[base × hauteur|2]] ; disque π × r².', 'Prisme et cylindre : volume = **aire de la base × hauteur**.', 'Pyramide et cône : volume = [[aire de la base × hauteur|3]].', 'Boule : volume = [[4|3]] × π × r³. Longueur d’un cercle : 2 × π × r.'],
  x: 'Cylindre de rayon 3 cm et de hauteur 10 cm : V = π × 3² × 10 = 90π ≈ 283 cm³.',
  p: 'Vérifie si l’énoncé donne le rayon ou le **diamètre**. Le rayon est la moitié du diamètre.',
  qcm: [
    ['ca','Quel est le volume d’un cône d’aire de base 12 cm² et de hauteur 5 cm ?','20 cm³','60 cm³','30 cm³','17 cm³','On divise par 3 : 12 × 5 ÷ 3 = 20.'],
    ['ca','Quelle est l’aire exacte d’un disque de diamètre 10 cm ?','25π cm²','100π cm²','10π cm²','20π cm²','Le rayon est 5 cm, donc l’aire est π × 5² = 25π. 10π est la longueur du cercle.'],
    ['ca','Combien de litres contient un cube de 1 dm d’arête ?','1 L','10 L','0,1 L','1 000 L','1 dm³ = 1 L. C’est l’équivalence à connaître.'],
    ['ra','Un cône et un cylindre ont la même base et la même hauteur. Le volume du cylindre est…','3 fois celui du cône','2 fois celui du cône','le même','la moitié','Le volume du cône est le tiers de celui du cylindre.'],
    ['ca','Quelle est l’aire d’un triangle de base 8 cm et de hauteur 5 cm ?','20 cm²','40 cm²','13 cm²','26 cm²','8 × 5 ÷ 2 = 20. Oublier de diviser par 2 donne 40, l’aire du rectangle.'],
    ['re','Quelle est la base d’un prisme droit à base triangulaire ?','Une des deux faces triangulaires','Une des faces rectangulaires','La face posée sur la table','La plus grande face','Les bases sont les deux faces parallèles et superposables, même si le solide est couché.']],
  exos: [
    ['ca','Calcule le volume d’une boule de rayon 6 cm, arrondi au cm³.',['905'],'V = [[4|3]] × π × 6³ = [[4|3]] × π × 216 = 288π ≈ 904,78, soit 905 cm³.','6³ = 216.','cm³'],
    ['mo','Un aquarium pavé mesure 60 cm sur 30 cm, et l’eau monte à 25 cm. Combien de litres d’eau contient-il ?',['45'],'V = 60 × 30 × 25 = 45 000 cm³.\n1 L = 1 000 cm³, donc 45 L.','Convertis les cm³ en litres à la fin.','L']]});

add('vitesse', {
  e: ['Vitesse moyenne : v = [[d|t]]. On en tire d = v × t et t = [[d|v]].', '1 m/s = 3,6 km/h. Pour passer de km/h à m/s, on divise par 3,6.', 'Débit = [[volume|temps]], par exemple en L/min ou m³/h.', '1 h 30 min = 1,5 h, car 30 min = [[30|60]] h.'],
  x: '150 km en 1 h 15 min : 1 h 15 = 1,25 h, donc v = 150 ÷ 1,25 = 120 km/h.',
  p: '1 h 20 min ne s’écrit pas 1,20 h. 20 min = [[20|60]] h = [[1|3]] h.',
  qcm: [
    ['ca','Convertis 72 km/h en m/s.','20 m/s','259,2 m/s','7,2 m/s','1,2 m/s','72 ÷ 3,6 = 20.'],
    ['ca','Combien d’heures font 2 h 45 min en écriture décimale ?','2,75 h','2,45 h','2,8 h','2,25 h','45 min = [[45|60]] h = 0,75 h.'],
    ['ca','Un cycliste roule à 18 km/h pendant 40 min. Quelle distance parcourt-il ?','12 km','7,2 km','720 km','27 km','40 min = [[2|3]] h, donc 18 × [[2|3]] = 12 km.'],
    ['ca','Un robinet débite 12 L/min. Combien de temps faut-il pour remplir 180 L ?','15 min','21,6 min','2 160 min','12 min','t = 180 ÷ 12 = 15 min.'],
    ['ra','Un aller se fait à 60 km/h et le retour, même distance, à 30 km/h. La vitesse moyenne est…','40 km/h','45 km/h','90 km/h','30 km/h','Pour 60 km : 1 h à l’aller, 2 h au retour, soit 120 km en 3 h. On ne fait pas la moyenne des vitesses.'],
    ['ca','Convertis 2,5 m³ en litres.','2 500 L','250 L','25 L','0,0025 L','1 m³ = 1 000 L.']],
  exos: [
    ['ca','Un train parcourt 210 km en 1 h 45 min. Quelle est sa vitesse moyenne ?',['120'],'1 h 45 min = 1,75 h.\nv = 210 ÷ 1,75 = 120 km/h.','45 min, c’est trois quarts d’heure.','km/h'],
    ['mo','Une piscine de 48 m³ se remplit avec un débit de 40 L/min. Combien d’heures faut-il ?',['20'],'48 m³ = 48 000 L.\n48 000 ÷ 40 = 1 200 min, et 1 200 ÷ 60 = 20 h.','Mets les volumes dans la même unité.','h']]});

add('echelle', {
  e: ['Dans un agrandissement ou une réduction de rapport k, les **longueurs** sont multipliées par k.', 'Les **aires** sont multipliées par k².', 'Les **volumes** sont multipliés par k³.', 'Les angles ne changent pas. Si k > 1 on agrandit, si 0 < k < 1 on réduit.'],
  x: 'On double les longueurs d’un cube (k = 2) : son aire est multipliée par 4 et son volume par 8.',
  p: 'Doubler les longueurs ne double pas l’aire. Utilise bien k² et k³.',
  qcm: [
    ['ca','Les longueurs d’une figure sont multipliées par 3. Son aire est multipliée par…','9','3','6','27','L’aire est multipliée par k² = 3² = 9.'],
    ['ca','Une maquette est à l’échelle [[1|50]]. Une porte réelle mesure 2 m. Combien mesure-t-elle sur la maquette ?','4 cm','100 cm','25 cm','0,4 cm','200 cm ÷ 50 = 4 cm.'],
    ['ca','Un cône de 80 cm³ est réduit avec k = [[1|2]]. Quel est le volume obtenu ?','10 cm³','40 cm³','20 cm³','160 cm³','On multiplie par ([[1|2]])³ = [[1|8]] : 80 ÷ 8 = 10.'],
    ['ra','Dans une réduction de rapport [[1|2]], un angle de 60° devient…','60°','30°','120°','15°','Un agrandissement ou une réduction conserve les angles.'],
    ['ra','Une aire est multipliée par 16. Par combien les longueurs ont-elles été multipliées ?','4','16','8','2','k² = 16, donc k = 4.'],
    ['co','Que veut dire « échelle [[1|200]] » ?','1 cm sur le plan représente 200 cm en réalité','1 cm sur le plan représente 200 m en réalité','Le plan est 200 fois plus grand','1 m représente 200 cm','Les deux longueurs sont dans la même unité : 1 cm pour 200 cm, soit 2 m.']],
  exos: [
    ['ca','On coupe une pyramide de hauteur 12 cm et de volume 270 cm³ par un plan parallèle à la base, à 4 cm du sommet. Quel est le volume de la petite pyramide ?',['10'],'k = [[4|12]] = [[1|3]].\nVolume : 270 × ([[1|3]])³ = 270 ÷ 27 = 10 cm³.','Calcule k avec les hauteurs, puis k³.','cm³'],
    ['mo','Sur une carte au [[1|25 000]], deux villages sont à 6 cm. Quelle est la distance réelle en km ?',['1,5'],'6 × 25 000 = 150 000 cm = 1 500 m = 1,5 km.','1 km = 100 000 cm.','km']]});

add('solides', {
  e: ['Dans un repère du plan, on lit d’abord l’abscisse (horizontal), puis l’ordonnée (vertical).', 'Dans un pavé, on ajoute une troisième coordonnée : l’**altitude**.', 'Sur la Terre : la **latitude** (nord ou sud) se mesure depuis l’équateur, la **longitude** (est ou ouest) depuis le méridien de Greenwich.', 'Section d’une boule par un plan : un disque. Section d’un pavé parallèle à une face : un rectangle.'],
  x: 'Un point de coordonnées (45° N ; 5° E) est au nord de l’équateur et à l’est de Greenwich.',
  p: 'On cite la latitude **avant** la longitude.',
  qcm: [
    ['re','Dans un repère, que lit-on en premier pour un point ?','L’abscisse, sur l’axe horizontal','L’ordonnée, sur l’axe vertical','L’altitude','La distance à l’origine','A(3 ; −2) : 3 est l’abscisse et −2 l’ordonnée.'],
    ['re','Quelle est la latitude d’un point situé sur l’équateur ?','0°','90°','180°','45°','L’équateur est l’origine des latitudes.'],
    ['re','On coupe un cylindre par un plan parallèle à sa base. Quelle est la section ?','Un disque','Un rectangle','Un triangle','Un ovale','La section est un disque de même rayon que la base.'],
    ['re','Le patron d’un cylindre est formé de…','deux disques et un rectangle','deux disques et un carré toujours','un disque et un triangle','trois rectangles','La longueur du rectangle est égale à la longueur du cercle de base.'],
    ['co','Comment s’appelle le méridien d’origine des longitudes ?','Le méridien de Greenwich','L’équateur','Le tropique du Cancer','Le parallèle zéro','Il passe par Greenwich, près de Londres.'],
    ['re','Combien d’arêtes possède un pavé droit ?','12','6','8','10','Un pavé a 6 faces, 8 sommets et 12 arêtes.']],
  exos: [
    ['ca','Une sphère a un rayon de 10 cm. On la coupe par un plan situé à 6 cm du centre. Quel est le rayon du cercle obtenu ?',['8'],'Le rayon r du cercle, la distance au centre (6) et le rayon de la sphère (10) forment un triangle rectangle.\nr² = 10² − 6² = 64, donc r = 8 cm.','Pense à Pythagore.','cm'],
    ['ca','Quelle est la longueur du rectangle dans le patron d’un cylindre de rayon 4 cm ? Arrondis au dixième.',['25,1'],'C’est la longueur du cercle de base : 2 × π × 4 = 8π ≈ 25,1 cm.','Le rectangle fait le tour du disque.','cm']]});

add('angles', {
  e: ['La somme des angles d’un triangle vaut **180°**.', 'Deux droites parallèles coupées par une sécante forment des angles alternes-internes **égaux** et des angles correspondants **égaux**.', 'Réciproque : si deux angles alternes-internes sont égaux, les droites sont parallèles.', 'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme. Si elles ont aussi la même longueur, c’est un rectangle. Si elles sont perpendiculaires, c’est un losange.'],
  x: 'Triangle isocèle avec un angle au sommet de 40° : les deux autres mesurent (180 − 40) ÷ 2 = 70°.',
  p: 'Des angles alternes-internes ne sont égaux **que si** les droites sont parallèles.',
  qcm: [
    ['ca','Un triangle a deux angles de 35° et 75°. Combien mesure le troisième ?','70°','110°','80°','40°','180 − 35 − 75 = 70.'],
    ['ra','Deux angles alternes-internes mesurent chacun 52°. Que peut-on conclure ?','Les deux droites sont parallèles','Les deux droites sont perpendiculaires','Le triangle est isocèle','Rien','C’est la réciproque de la propriété des angles alternes-internes.'],
    ['ra','Un quadrilatère a des diagonales qui se coupent en leur milieu et sont perpendiculaires. C’est au moins…','un losange','un rectangle','un trapèze','un carré toujours','Parallélogramme aux diagonales perpendiculaires : losange. Pour un carré, il faudrait aussi des diagonales de même longueur.'],
    ['ra','Peut-on construire un triangle de côtés 3 cm, 4 cm et 9 cm ?','Non, car 3 + 4 < 9','Oui, toujours','Oui, s’il est rectangle','Non, car 9 est impair','Le plus grand côté doit être plus petit que la somme des deux autres.'],
    ['co','Comment s’appelle la droite perpendiculaire à un segment en son milieu ?','La médiatrice','La médiane','La hauteur','La bissectrice','Tous les points de la médiatrice sont à égale distance des deux extrémités.'],
    ['co','Dans un triangle, une hauteur est une droite qui…','passe par un sommet et est perpendiculaire au côté opposé','passe par un sommet et par le milieu du côté opposé','coupe un angle en deux','est parallèle à un côté','Une droite qui coupe un angle en deux est une bissectrice.']],
  exos: [
    ['ca','ABC est isocèle en A et l’angle ABC mesure 72°. Combien mesure l’angle BAC ?',['36'],'Isocèle en A : les angles en B et en C sont égaux à 72°.\nBAC = 180 − 2 × 72 = 36°.','Quels sont les deux angles égaux ?','°'],
    ['ra','ABCD a des diagonales [AC] et [BD] de même milieu O. De plus AC = BD. Démontre que ABCD est un rectangle.',0,'Les diagonales se coupent en leur milieu, donc ABCD est un parallélogramme.\nOr un parallélogramme qui a ses diagonales de même longueur est un rectangle.\nDonc ABCD est un rectangle.','Avance en deux étapes : parallélogramme, puis rectangle.']]});

add('pythagore', {
  fig: 'pythagore',
  e: ['Dans un triangle **rectangle**, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.', 'Si ABC est rectangle en A : **BC² = AB² + AC²**.', 'Réciproque : si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle.', 'Si l’égalité est fausse, le triangle n’est pas rectangle.'],
  x: 'AB = 5 et AC = 12, rectangle en A : BC² = 25 + 144 = 169, donc BC = 13.',
  p: 'Pour un côté de l’angle droit, on **soustrait** : AB² = BC² − AC².',
  qcm: [
    ['ca','ABC est rectangle en A, AB = 6 et AC = 8. Combien vaut BC ?','10','14','100','√28','BC² = 36 + 64 = 100, donc BC = 10. Ne pas oublier la racine carrée.'],
    ['re','Un triangle DEF est rectangle en E. Quelle est l’hypoténuse ?','[DF]','[DE]','[EF]','On ne peut pas savoir','L’hypoténuse est le côté opposé à l’angle droit E.'],
    ['ca','L’hypoténuse mesure 13 et un côté mesure 5. Combien mesure l’autre côté ?','12','8','18','√194','13² − 5² = 169 − 25 = 144, et √144 = 12.'],
    ['ra','Un triangle a pour côtés 7, 8 et 11. Est-il rectangle ?','Non, car 121 ≠ 113','Oui, car 7 + 8 > 11','Oui','On ne peut pas savoir','11² = 121 et 7² + 8² = 49 + 64 = 113. L’égalité est fausse.'],
    ['ra','Quels côtés donnent un triangle rectangle ?','9, 12 et 15','5, 6 et 7','4, 5 et 6','8, 9 et 12','15² = 225 et 9² + 12² = 81 + 144 = 225.'],
    ['co','Pour prouver qu’un triangle est rectangle à partir de ses trois longueurs, on utilise…','la réciproque de Pythagore','le théorème de Pythagore','le théorème de Thalès','la trigonométrie','Le théorème part d’un triangle rectangle. La réciproque sert à prouver qu’il l’est.']],
  exos: [
    ['mo','Une échelle de 6,5 m est posée contre un mur vertical. Son pied est à 2,5 m du mur. À quelle hauteur arrive-t-elle ?',['6'],'Le mur et le sol forment un angle droit, l’échelle est l’hypoténuse.\nh² = 6,5² − 2,5² = 42,25 − 6,25 = 36.\nh = 6 m.','Fais un schéma et repère l’hypoténuse.','m'],
    ['ra','Un triangle MNP a MN = 20, NP = 21 et MP = 29. Démontre qu’il est rectangle et précise en quel point.',0,'Le plus grand côté est [MP]. MP² = 29² = 841.\nMN² + NP² = 400 + 441 = 841.\nDonc MP² = MN² + NP². D’après la réciproque du théorème de Pythagore, MNP est rectangle en N.','Calcule les deux membres séparément. L’angle droit est en face du plus grand côté.']]});

add('thales', {
  fig: 'thales',
  e: ['Situation : deux droites sécantes en A, avec **(BC) parallèle à (DE)**, B sur (AD) et C sur (AE).', 'Alors [[AB|AD]] = [[AC|AE]] = [[BC|DE]].', 'Réciproque : si [[AB|AD]] = [[AC|AE]] et si les points sont **alignés dans le même ordre**, alors (BC) et (DE) sont parallèles.', 'La configuration « papillon » fonctionne de la même façon.'],
  x: 'AB = 3, AD = 9 et BC = 4 : [[3|9]] = [[4|DE]], donc DE = 9 × 4 ÷ 3 = 12.',
  p: 'Prends les longueurs **depuis le point A**. Il faut AD, et non BD.',
  qcm: [
    ['ca','(BC) // (DE), AB = 4, AD = 10 et AC = 6. Combien vaut AE ?','15','12','2,4','16','[[4|10]] = [[6|AE]], donc AE = 10 × 6 ÷ 4 = 15.'],
    ['re','Quel est le bon départ quand (BC) // (DE), avec B sur [AD] et C sur [AE] ?','[[AB|AD]] = [[AC|AE]]','[[AB|BD]] = [[BC|DE]]','[[AB|AE]] = [[AC|AD]]','[[AD|AB]] = [[AC|AE]]','On compare sur chaque droite le petit triangle au grand, toujours depuis A.'],
    ['ra','Que faut-il vérifier pour utiliser le théorème de Thalès ?','Que deux droites sont parallèles','Que le triangle est rectangle','Que le triangle est isocèle','Que deux longueurs sont égales','Le parallélisme est la condition indispensable, à écrire dans la copie.'],
    ['ra','AB = 2, AD = 5, AC = 3 et AE = 7,5. Les droites (BC) et (DE) sont-elles parallèles, avec des points placés dans le même ordre ?','Oui, car les rapports valent 0,4','Non, car AB et AC sont différents','Non, car 5 ≠ 7,5','On ne peut pas savoir','[[2|5]] = 0,4 et [[3|7,5]] = 0,4. La réciproque s’applique.'],
    ['ca','[[AB|AD]] = [[1|3]] et BC = 5. Combien vaut DE ?','15','8','[[5|3]]','2','DE est 3 fois plus grand que BC.'],
    ['mo','Un bâton de 1 m a une ombre de 1,6 m. Au même moment, un arbre a une ombre de 12 m. Quelle est sa hauteur ?','7,5 m','19,2 m','11,4 m','10,4 m','Les rayons du soleil sont parallèles : 12 ÷ 1,6 = 7,5.']],
  exos: [
    ['ca','(MN) // (BC), M sur [AB], N sur [AC]. AM = 3, MB = 2 et BC = 8. Calcule MN.',['4,8'],'AB = AM + MB = 5.\n[[AM|AB]] = [[MN|BC]], donc [[3|5]] = [[MN|8]].\nMN = 3 × 8 ÷ 5 = 4,8.','Calcule d’abord AB.'],
    ['ra','A, B, D sont alignés dans cet ordre, ainsi que A, C, E. AB = 6, AD = 9, AC = 8 et AE = 12. Démontre que (BC) et (DE) sont parallèles.',0,'[[AB|AD]] = [[6|9]] = [[2|3]] et [[AC|AE]] = [[8|12]] = [[2|3]].\nLes rapports sont égaux et les points sont alignés dans le même ordre.\nD’après la réciproque du théorème de Thalès, (BC) et (DE) sont parallèles.','Compare deux rapports, puis cite la réciproque.']]});

add('semblables', {
  e: ['Deux triangles sont semblables s’ils ont **les mêmes angles**.', 'Il suffit de deux angles égaux : le troisième l’est forcément, car la somme vaut 180°.', 'Leurs côtés correspondants sont alors **proportionnels**.', 'L’un est un agrandissement ou une réduction de l’autre.'],
  x: 'Côtés 3, 4, 5 et 6, 8, 10 : les rapports valent tous 2. Les triangles sont semblables.',
  p: 'Associe les côtés qui sont **en face d’angles égaux**, pas ceux qui se ressemblent sur le dessin.',
  qcm: [
    ['ra','Un triangle a des angles de 50° et 60°. Un autre a des angles de 60° et 70°. Sont-ils semblables ?','Oui','Non','Seulement s’ils sont isocèles','On ne peut pas savoir','Le troisième angle du premier est 70°, celui du second est 50°. Les angles sont les mêmes.'],
    ['ca','Deux triangles semblables : 4, 6, 7 et 10, 15, x. Combien vaut x ?','17,5','16','14','18','Le rapport est 10 ÷ 4 = 2,5, donc x = 7 × 2,5 = 17,5.'],
    ['co','« Semblables » signifie que les triangles ont…','les mêmes angles','les mêmes longueurs','la même aire','le même périmètre','S’ils avaient aussi les mêmes longueurs, on dirait qu’ils sont égaux.'],
    ['ra','Deux triangles ont pour côtés 2, 3, 4 et 4, 6, 9. Sont-ils semblables ?','Non','Oui, de rapport 2','Oui, de rapport 3','On ne peut pas savoir','4 ÷ 2 = 2 et 6 ÷ 3 = 2, mais 9 ÷ 4 = 2,25. Les côtés ne sont pas proportionnels.'],
    ['ra','Deux triangles équilatéraux sont-ils toujours semblables ?','Oui','Non','Seulement s’ils ont la même aire','Seulement s’ils sont égaux','Leurs angles mesurent tous 60°.'],
    ['ca','Deux triangles semblables ont un rapport de longueurs de 3. Le rapport de leurs aires est…','9','3','6','27','Les aires sont multipliées par 3² = 9.']],
  exos: [
    ['ca','ABC et DEF sont semblables, A, B, C correspondant à D, E, F. AB = 5, BC = 8 et DE = 7,5. Calcule EF.',['12'],'Rapport : [[DE|AB]] = 7,5 ÷ 5 = 1,5.\nEF correspond à BC : EF = 8 × 1,5 = 12.','Quel côté correspond à [EF] ?'],
    ['ra','ABC est rectangle en A et H est le pied de la hauteur issue de A. Démontre que ABC et HBA sont semblables.',0,'Les deux triangles ont l’angle en B en commun.\nABC est rectangle en A et HBA est rectangle en H.\nIls ont donc deux angles égaux, et aussi le troisième. Ils sont semblables.','Trouve deux angles égaux.']]});

add('trigo', {
  fig: 'trigo',
  e: ['Dans un triangle **rectangle**, pour un angle aigu :', 'cos = [[côté adjacent|hypoténuse]], sin = [[côté opposé|hypoténuse]], tan = [[côté opposé|côté adjacent]].', 'Pour retenir : **CAH SOH TOA**.', 'Pour trouver un angle, on utilise arccos, arcsin ou arctan (touches cos⁻¹, sin⁻¹, tan⁻¹).'],
  x: 'Hypoténuse 10 et angle 30° : côté opposé = 10 × sin(30°) = 5.',
  p: 'Vérifie que ta calculatrice est en **degrés** : sin(30) doit donner 0,5.',
  qcm: [
    ['re','ABC est rectangle en A. Pour l’angle en B, quel est le côté opposé ?','[AC]','[AB]','[BC]','Aucun','[AC] est en face de B, [AB] est adjacent et [BC] est l’hypoténuse.'],
    ['ch','On connaît l’hypoténuse et on cherche le côté adjacent. Quelle formule choisir ?','Le cosinus','Le sinus','La tangente','Le théorème de Thalès','CAH : cosinus = adjacent sur hypoténuse.'],
    ['ca','ABC est rectangle en A, AB = 3 et BC = 5. Combien vaut cos(B) ?','0,6','0,8','1,67','0,75','cos(B) = [[AB|BC]] = [[3|5]] = 0,6.'],
    ['ca','Le cosinus d’un angle vaut 0,5. Combien mesure cet angle ?','60°','30°','45°','50°','arccos(0,5) = 60°. C’est sin(30°) qui vaut 0,5.'],
    ['ra','Le sinus d’un angle aigu peut-il valoir 1,3 ?','Non, il est toujours plus petit que 1','Oui, si le triangle est assez grand','Oui, pour un angle de 80°','On ne peut pas savoir','L’hypoténuse est le plus grand côté, donc le rapport est inférieur à 1.'],
    ['ca','ABC est rectangle en A, l’angle B mesure 35° et AB = 10. Quel calcul donne AC ?','10 × tan(35°)','10 × sin(35°)','10 × cos(35°)','10 ÷ tan(35°)','AC est opposé et AB est adjacent, donc tan(35°) = [[AC|10]].']],
  exos: [
    ['mo','Une rampe de 8 m fait un angle de 6° avec le sol. De quelle hauteur monte-t-elle ? Arrondis au centimètre, en mètres.',['0,84'],'La rampe est l’hypoténuse et la hauteur est le côté opposé.\nh = 8 × sin(6°) ≈ 0,836, soit 0,84 m.','Opposé et hypoténuse : sinus.','m'],
    ['ca','Triangle rectangle : côté opposé 5, côté adjacent 9. Combien mesure l’angle, arrondi au degré ?',['29'],'tan = [[5|9]]. arctan(5 ÷ 9) ≈ 29,05°, soit 29°.','Utilise arctan.','°']]});

add('transfo', {
  e: ['Symétrie axiale : pliage le long d’une droite. Symétrie centrale : demi-tour autour d’un point.', 'Translation : glissement qui conserve la direction, le sens et la longueur.', 'Rotation : on tourne autour d’un **centre**, d’un **angle**, dans un **sens**.', 'Homothétie de centre O et de rapport k : agrandissement ou réduction depuis O. Si k est négatif, l’image est de l’autre côté de O.'],
  x: 'Par l’homothétie de centre O et de rapport 3, un segment de 2 cm devient un segment de 6 cm.',
  p: 'Symétries, translation et rotation conservent les longueurs. L’homothétie **ne les conserve pas** (sauf si k vaut 1 ou −1).',
  qcm: [
    ['co','Que faut-il préciser pour décrire une rotation ?','Le centre, l’angle et le sens','Le centre et l’axe seulement','Un axe','Une longueur','Sans l’angle et le sens, on ne sait pas où va la figure.'],
    ['ca','Homothétie de rapport 2 : un triangle d’aire 5 cm² a pour image un triangle d’aire…','20 cm²','10 cm²','25 cm²','7 cm²','Les aires sont multipliées par 2² = 4.'],
    ['re','Une symétrie centrale est aussi une rotation de…','180°','90°','360°','60°','C’est un demi-tour.'],
    ['ra','Laquelle de ces transformations peut changer les longueurs ?','L’homothétie','La translation','La rotation','La symétrie axiale','L’homothétie multiplie les longueurs par k (sans son signe).'],
    ['re','Homothétie de centre O et de rapport −1. C’est la même chose que…','la symétrie de centre O','une translation','la symétrie d’axe passant par O','aucune transformation','Le point image est à la même distance de O, de l’autre côté.'],
    ['re','Un hexagone régulier est conservé par une rotation autour de son centre de…','60°','45°','50°','90°','360 ÷ 6 = 60°.']],
  exos: [
    ['ca','Par une homothétie de centre O, A a pour image A’. OA = 4 cm et OA’ = 10 cm, du même côté de O. Quel est le rapport ?',['2,5','5/2'],'k = [[OA’|OA]] = 10 ÷ 4 = 2,5. Il est positif car A et A’ sont du même côté de O.','Divise la longueur image par la longueur de départ.'],
    ['co','Une frise répète le même motif tous les 5 cm vers la droite. Décris précisément la transformation qui fait passer d’un motif au suivant.',0,'C’est une translation, de direction horizontale, vers la droite et de longueur 5 cm. Elle conserve les longueurs, les angles et les aires.','Donne le nom, la direction, le sens et la longueur.']]});

add('scratch', {
  e: ['Une **variable** est une boîte qui garde une valeur. « mettre x à 5 » remplace, « ajouter 5 à x » augmente.', '« répéter 10 fois » : une boucle avec un nombre de tours connu.', '« répéter jusqu’à ce que… » : la boucle s’arrête quand la condition devient vraie.', '« si… alors… sinon… » : le programme choisit selon une condition.'],
  x: 'Carré : répéter 4 fois [avancer de 50 ; tourner de 90°].\nTriangle équilatéral : répéter 3 fois [avancer de 50 ; tourner de 120°].',
  p: 'Le lutin tourne de l’angle **extérieur**. Pour un polygone régulier à n côtés, c’est 360 ÷ n.',
  qcm: [
    ['ca','x vaut 4. Le programme fait « ajouter 3 à x » puis « mettre x à x × 2 ». Combien vaut x ?','14','10','11','8','4 + 3 = 7, puis 7 × 2 = 14. On suit l’ordre des blocs.'],
    ['ra','Pour tracer un hexagone régulier, de combien le lutin doit-il tourner à chaque sommet ?','60°','120°','90°','72°','360 ÷ 6 = 60°. 120° est l’angle intérieur.'],
    ['ch','« mettre s à 0 ; répéter 5 fois [ajouter 4 à s] ». Combien vaut s à la fin ?','20','4','9','5','On ajoute 4 cinq fois : 5 × 4 = 20.'],
    ['re','Que dessine « répéter 4 fois [avancer de 80 ; tourner de 90°] » ?','Un carré','Un triangle','Un cercle','Une ligne droite','Quatre côtés égaux et quatre angles droits.'],
    ['co','À quoi sert le bloc « si… alors… sinon… » ?','À faire un choix selon une condition','À répéter des actions plusieurs fois','À créer une variable','À arrêter le programme','C’est une instruction conditionnelle.'],
    ['ra','« mettre n à 1 ; répéter jusqu’à ce que n > 20 [mettre n à n × 3] ». Combien vaut n à la fin ?','27','9','21','81','1, 3, 9, 27. À 27 la condition est vraie, la boucle s’arrête.']],
  exos: [
    ['ch','Programme : demander un nombre ; le multiplier par 5 ; soustraire 8 ; dire le résultat. Quel nombre faut-il donner pour que le lutin dise 27 ?',['7'],'On résout 5x − 8 = 27.\n5x = 35, donc x = 7.','Remonte le programme à l’envers.'],
    ['mo','Écris avec des mots le programme qui trace un pentagone régulier de côté 40.',0,'Mettre le stylo en position d’écriture, puis répéter 5 fois : avancer de 40, tourner de 72°.\nL’angle est 360 ÷ 5 = 72°.','Combien de côtés ? Quel angle à chaque sommet ?']]});
