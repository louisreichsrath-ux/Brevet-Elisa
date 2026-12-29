/* Questions de physique-chimie ajoutées en version 2.3. L'ordre ne doit pas changer : les erreurs gardées sur l'appareil s'y réfèrent. */
(function () {
  const plus = window.plus;
  plus('etats', [
    [1, 'co', 'Le passage de l’état solide à l’état liquide s’appelle…', 'la fusion', 'la vaporisation', 'la solidification', 'la condensation', 'L’inverse, du liquide au solide, est la solidification.'],
    [2, 'ca', 'Un bloc de bois a une masse volumique de 0,6 g/cm³ et un volume de 50 cm³. Quelle est sa masse ?', '30 g', '83 g', '50,6 g', '300 g', 'm = ρ × V = 0,6 × 50 = 30 g.'],
    [2, 'in', 'Un tableau donne : huile 0,9 g/mL, eau 1 g/mL, miel 1,4 g/mL. Quel liquide se place au fond du verre ?', 'Le miel', 'L’huile', 'L’eau', 'Ils restent mélangés', 'Le liquide de plus grande masse volumique descend au fond. Le miel se dissout ensuite lentement dans l’eau.'],
    [2, 'co', 'Dans un solide, les particules sont…', 'serrées et presque immobiles', 'très éloignées', 'absentes', 'libres de circuler partout', 'C’est pourquoi un solide garde sa forme.'],
    [3, 'ra', 'On ferme bien une bouteille de gaz pleine d’air et on la chauffe. La masse de l’air…', 'reste la même', 'augmente', 'diminue', 'devient nulle', 'Rien n’entre et rien ne sort. Les particules s’agitent plus, mais leur nombre ne change pas.'],
    [3, 'ca', 'Un objet de 540 g a un volume de 200 cm³. Coule-t-il dans l’eau (1 g/cm³) ?', 'Oui, car ρ = 2,7 g/cm³', 'Non, car ρ = 0,37 g/cm³', 'Non, car ρ = 2,7 g/cm³', 'Oui, car ρ = 0,37 g/cm³', 'ρ = 540 ÷ 200 = 2,7 g/cm³. C’est plus que l’eau, donc l’objet coule.']]);
  plus('melanges', [
    [1, 'co', 'Dans l’eau salée, l’eau est…', 'le solvant', 'le soluté', 'le filtre', 'le précipité', 'Le sel est le soluté. L’ensemble est une solution.'],
    [2, 'de', 'Quelle technique sépare le sable de l’eau ?', 'La filtration', 'La dissolution', 'La fusion', 'La combustion', 'Le sable ne se dissout pas : il reste dans le filtre. On peut aussi laisser décanter.'],
    [2, 'ca', 'On dissout 6 g de sel pour obtenir 0,2 L de solution. Quelle est la concentration en masse ?', '30 g/L', '1,2 g/L', '6,2 g/L', '12 g/L', '6 ÷ 0,2 = 30 g/L.'],
    [2, 'in', 'L’étiquette d’une eau indique : calcium, magnésium, chlorure, sulfate. Cette eau est…', 'un mélange', 'un corps pur', 'de l’eau distillée', 'un gaz', 'Elle contient de l’eau et des ions dissous. « Pure » dans la publicité ne veut pas dire « corps pur ».'],
    [3, 'ra', 'La solubilité du sel est d’environ 360 g/L. On verse 400 g dans de l’eau pour faire 1 L de solution. Que voit-on ?', 'Environ 40 g de sel restent au fond', 'Tout le sel est dissous dans l’eau', 'L’eau devient solide', 'Rien ne se dissout', 'La solution est saturée : 400 − 360 = 40 g ne peuvent pas se dissoudre.'],
    [3, 'ca', 'Une salle contient 200 m³ d’air. Quel volume de diazote contient-elle environ (78 %) ?', '156 m³', '78 m³', '42 m³', '122 m³', '200 × 78 ÷ 100 = 156 m³.']]);
  plus('chimie', [
    [1, 'co', 'Dans une transformation chimique, les substances qui se forment sont…', 'les produits', 'les réactifs', 'les solvants', 'les filtres', 'Les réactifs, eux, disparaissent.'],
    [2, 'co', 'Combien d’atomes d’hydrogène y a-t-il dans une molécule de CH₄ ?', '4', '1', '5', '3', 'L’indice 4 est placé après H : 4 atomes d’hydrogène et 1 atome de carbone.'],
    [2, 'ca', '16 g de méthane brûlent avec 64 g de dioxygène. On obtient 44 g de CO₂ et de l’eau. Quelle masse d’eau ?', '36 g', '80 g', '20 g', '124 g', 'Masse des réactifs : 16 + 64 = 80 g. Eau : 80 − 44 = 36 g.'],
    [2, 'ra', 'Quel nombre équilibre « C + … O₂ donne CO₂ » ?', '1', '2', '3', '4', 'Il y a 1 atome C et 2 atomes O de chaque côté.'],
    [3, 'ra', 'Quel couple de nombres équilibre « … H₂ + … O₂ donne 4 H₂O » ?', '4 et 2', '2 et 4', '4 et 4', '2 et 1', 'À droite : 8 H et 4 O. Il faut donc 4 H₂ et 2 O₂.'],
    [3, 'in', 'On brûle du fer dans un flacon ouvert. Le solide obtenu est plus lourd que le fer de départ. Pourquoi ?', 'Le dioxygène de l’air s’est lié au fer', 'Des atomes de fer ont été créés par la chaleur', 'La chaleur a une masse', 'La balance se trompe toujours', 'La masse totale se conserve si l’on compte aussi le dioxygène consommé.']]);
  plus('ph', [
    [2, 'ra', 'Pour diluer un acide concentré en sécurité, on verse…', 'l’acide dans l’eau, doucement', 'l’eau dans l’acide, très vite', 'l’acide dans un autre acide', 'l’acide sur la paillasse', 'Verser l’eau dans l’acide peut provoquer des projections. On porte des gants et des lunettes.'],
    [3, 'in', 'Le pH d’une eau de mer passe de 8,2 à 8,1. Comment a-t-elle évolué ?', 'Elle est un peu moins basique', 'Elle est devenue acide', 'Elle est un peu plus basique', 'Elle est devenue neutre', 'Le pH baisse, mais il reste supérieur à 7. On parle d’acidification des océans, liée au CO₂.']]);
  plus('atome', [
    [1, 'co', 'Quelle particule a une charge négative ?', 'L’électron', 'Le proton', 'Le neutron', 'Le noyau', 'Le proton est positif et le neutron n’a pas de charge.'],
    [2, 'co', 'Dans quelle galaxie se trouve notre système solaire ?', 'La Voie lactée', 'Andromède', 'La Grande Ourse', 'Le Grand Nuage de Magellan', 'La Grande Ourse est une constellation, pas une galaxie.'],
    [2, 'ca', 'Le chlore a Z = 17. Combien d’électrons possède l’ion chlorure Cl⁻ ?', '18', '17', '16', '35', 'L’atome a 17 électrons. L’ion porte une charge négative : il a gagné 1 électron.'],
    [2, 'ra', 'Range du plus petit au plus grand.', 'Noyau, atome, molécule d’eau, cellule', 'Atome, noyau, molécule d’eau, cellule', 'Cellule, molécule d’eau, atome, noyau', 'Noyau, molécule d’eau, atome, cellule', 'Le noyau est environ 100 000 fois plus petit que l’atome.'],
    [3, 'ca', 'Le noyau d’un atome est environ 100 000 fois plus petit que l’atome. Si le noyau mesurait 1 cm, l’atome mesurerait…', '1 km', '1 m', '100 m', '100 km', '1 cm × 100 000 = 100 000 cm = 1 000 m = 1 km. L’atome est surtout fait de vide.'],
    [3, 'in', 'Sur un tableau, l’aluminium a pour symbole Al et Z = 13. Que contient l’ion Al³⁺ ?', '13 protons et 10 électrons', '10 protons et 13 électrons', '16 protons et 13 électrons', '13 protons et 16 électrons', 'Le nombre de protons ne change pas. La charge 3+ indique 3 électrons perdus : 13 − 3 = 10.']]);
  plus('mouvement', [
    [1, 'co', 'Une trajectoire en forme de cercle est…', 'circulaire', 'rectiligne', 'uniforme', 'ralentie', '« Uniforme » parle de la vitesse, pas de la forme du trajet.'],
    [2, 'ca', 'Un avion vole à 800 km/h pendant 2 h 30. Quelle distance parcourt-il ?', '2 000 km', '1 840 km', '320 km', '1 600 km', '2 h 30 = 2,5 h. d = 800 × 2,5 = 2 000 km.'],
    [2, 'ca', 'Combien de temps faut-il pour parcourir 6 km à 4 km/h ?', '1 h 30', '1 h 50', '24 min', '1 h 05', 't = d ÷ v = 6 ÷ 4 = 1,5 h, soit 1 h 30.'],
    [2, 'in', 'Sur un graphique, la distance en fonction du temps est une droite qui passe par l’origine. Le mouvement est…', 'uniforme', 'accéléré', 'ralenti', 'circulaire', 'La distance est proportionnelle au temps : la vitesse est constante.'],
    [3, 'ca', 'Un guépard court à 25 m/s. Une voiture roule à 80 km/h. Lequel est le plus rapide ?', 'Le guépard, à 90 km/h', 'La voiture, à 80 km/h', 'Ils vont à la même vitesse', 'La voiture, car 80 est plus grand que 25', '25 × 3,6 = 90 km/h. On compare toujours dans la même unité.'],
    [3, 'ra', 'Tu lâches une balle dans un train qui roule à vitesse constante. Vue par une passagère assise, elle tombe…', 'tout droit', 'vers l’arrière', 'vers l’avant', 'en cercle', 'La balle a déjà la vitesse du train. Depuis le quai, sa trajectoire serait une courbe.']]);
  plus('forces', [
    [2, 'in', 'Le poids d’objets est mesuré : 1 kg donne 9,8 N, 2 kg donnent 19,6 N, 3 kg donnent 29,4 N. Poids et masse sont…', 'proportionnels', 'égaux', 'sans lien', 'inversement proportionnels', 'On multiplie toujours la masse par 9,8. Ce nombre est g.'],
    [3, 'ca', 'Sur Mars, un robot de 900 kg a un poids de 3 330 N. Combien vaut g sur Mars ?', '3,7 N/kg', '9,8 N/kg', '0,27 N/kg', '2 430 N/kg', 'g = P ÷ m = 3 330 ÷ 900 = 3,7 N/kg.']]);
  plus('energie', [
    [1, 'co', 'Laquelle est une source d’énergie renouvelable ?', 'Le vent', 'Le pétrole', 'Le charbon', 'Le gaz naturel', 'Les trois autres sont des énergies fossiles. Leur stock est limité.'],
    [2, 'co', 'Une pile contient de l’énergie…', 'chimique', 'cinétique', 'nucléaire', 'lumineuse', 'Elle la convertit en énergie électrique, avec un peu de chaleur.'],
    [2, 'ca', 'Calcule l’énergie cinétique d’une balle de 0,5 kg à 4 m/s.', '4 J', '1 J', '8 J', '2 J', 'Ec = 0,5 × 0,5 × 4² = 0,25 × 16 = 4 J.'],
    [2, 'ra', 'Dans une centrale hydroélectrique, l’eau du barrage descend et fait tourner une turbine. Quelle énergie a-t-elle au départ ?', 'De l’énergie potentielle', 'De l’énergie nucléaire', 'De l’énergie lumineuse', 'De l’énergie chimique', 'Elle est en altitude. En descendant, cette énergie devient cinétique, puis électrique.'],
    [3, 'ca', 'Une voiture de 1 000 kg roule à 72 km/h, soit 20 m/s. Quelle est son énergie cinétique ?', '200 000 J', '2 592 000 J', '10 000 J', '20 000 J', 'Ec = 0,5 × 1 000 × 20² = 500 × 400 = 200 000 J. Il faut utiliser les m/s.'],
    [3, 'in', 'Une balle lâchée de 2 m rebondit seulement à 1,5 m. Où est passée une partie de l’énergie ?', 'Elle est convertie en chaleur et en son', 'Elle a disparu', 'Elle est restée au sol sous forme de lumière', 'Elle est devenue nucléaire', 'L’énergie se conserve toujours, mais une partie change de forme au moment du choc et dans l’air.']]);
  plus('circuits', [
    [1, 'co', 'L’intensité du courant se mesure en…', 'ampères', 'volts', 'kilowattheures', 'watts', 'Le volt est l’unité de la tension, l’ohm celle de la résistance.'],
    [2, 'ca', 'Convertis 250 mA en ampères.', '0,25 A', '2,5 A', '25 A', '0,025 A', '1 A = 1 000 mA, donc 250 ÷ 1 000 = 0,25 A.'],
    [2, 'de', 'Comment branche-t-on un ampèremètre ?', 'En série', 'En dérivation', 'Hors du circuit', 'À la place de la pile', 'Le courant doit le traverser. Le voltmètre, lui, se branche en dérivation.'],
    [2, 'ca', 'Une résistance est soumise à 6 V et traversée par 0,02 A. Combien vaut-elle ?', '300 Ω', '0,12 Ω', '30 Ω', '3 Ω', 'R = U ÷ I = 6 ÷ 0,02 = 300 Ω.'],
    [3, 'in', 'Le graphique de U en fonction de I est une droite passant par l’origine et par le point (0,1 A ; 5 V). Quelle est la résistance ?', '50 Ω', '0,5 Ω', '5 Ω', '500 Ω', 'R = U ÷ I = 5 ÷ 0,1 = 50 Ω. La droite traduit la loi d’Ohm.'],
    [3, 'ra', 'Qu’est-ce qu’un court-circuit aux bornes d’une pile ?', 'Ses deux bornes sont reliées directement par un fil', 'Le circuit est très petit', 'La pile est vide', 'Une des lampes du circuit est grillée et ne brille plus', 'L’intensité devient très grande et les fils chauffent : il y a un risque d’incendie.']]);
  plus('puissance', [
    [1, 'co', 'Que veut dire kWh sur une facture ?', 'Kilowattheure, une unité d’énergie', 'Kilowatt, une unité de puissance', 'Kilovolt, une unité de tension', 'Kilogramme par heure', 'C’est l’énergie consommée par un appareil de 1 000 W pendant 1 heure.'],
    [2, 'ca', 'Un appareil de 60 W fonctionne pendant 10 s. Quelle énergie reçoit-il ?', '600 J', '6 J', '70 J', '600 kWh', 'E = P × t = 60 × 10 = 600 J, avec les watts et les secondes.'],
    [2, 'ca', 'Une bouilloire de 2 300 W est branchée sous 230 V. Quelle intensité la traverse ?', '10 A', '0,1 A', '2 070 A', '100 A', 'I = P ÷ U = 2 300 ÷ 230 = 10 A.'],
    [2, 'in', 'Un four de 2 kW et une box internet de 10 W fonctionnent 1 h chacun. Lequel consomme le plus ?', 'Le four', 'La box', 'Les deux pareil', 'On ne peut pas savoir', 'Pour la même durée, le plus puissant consomme le plus : 2 kWh contre 0,01 kWh.'],
    [3, 'ca', 'Une box de 10 W reste allumée toute l’année, soit 8 760 h. Quelle énergie consomme-t-elle ?', '87,6 kWh', '876 kWh', '8,76 kWh', '87 600 kWh', '10 W = 0,01 kW. E = 0,01 × 8 760 = 87,6 kWh. Un petit appareil allumé longtemps compte aussi.'],
    [3, 'ra', 'Que fait un disjoncteur si trop d’appareils fonctionnent en même temps ?', 'Il coupe le courant pour éviter la surchauffe', 'Il augmente la tension pour tous les appareils', 'Il baisse le prix du kWh', 'Il recharge les appareils', 'En dérivation, les intensités s’additionnent. Au-delà d’une limite, les fils deviennent dangereux.']]);
  plus('lumiere', [
    [1, 'co', 'Un objet qui renvoie la lumière reçue dans toutes les directions est…', 'un objet diffusant', 'une source primaire', 'un objet transparent', 'un laser', 'Une feuille, un mur ou la Lune diffusent la lumière.'],
    [2, 'co', 'Un matériau qui laisse passer la lumière et permet de bien voir à travers est…', 'transparent', 'opaque', 'diffusant', 'primaire', 'Le verre d’une vitre est transparent, un mur est opaque.'],
    [2, 'ra', 'Pendant une éclipse de Soleil, quel astre est entre les deux autres ?', 'La Lune', 'Le Soleil', 'La Terre', 'Mars', 'La Lune passe entre le Soleil et la Terre, et cache le Soleil. Il faut des lunettes spéciales pour regarder.'],
    [2, 'ca', 'La lumière du Soleil met environ 500 s pour nous parvenir. Cela fait environ…', '8 min', '50 min', '5 min', '5 h', '500 ÷ 60 ≈ 8,3 minutes.'],
    [3, 'ca', 'Écris la vitesse de la lumière, 300 000 km/s, en mètres par seconde.', '3 × 10⁸ m/s', '3 × 10⁵ m/s', '3 × 10² m/s', '3 × 10¹¹ m/s', '300 000 km = 300 000 000 m = 3 × 10⁸ m.'],
    [3, 'in', 'Un radar envoie une onde qui va à la vitesse de la lumière. L’écho d’un avion revient après 0,0002 s. À quelle distance est l’avion ?', '30 km', '60 km', '300 km', '15 km', 'd = 300 000 × 0,0002 = 60 km pour l’aller-retour, donc 30 km pour l’aller.']]);
  plus('son', [
    [1, 'co', 'Avec quel appareil mesure-t-on le niveau sonore ?', 'Un sonomètre', 'Un voltmètre', 'Un thermomètre', 'Une balance', 'Le résultat s’exprime en décibels (dB).'],
    [2, 'co', 'Plus la fréquence d’un son est grande, plus il est…', 'aigu', 'grave', 'fort', 'lent', 'La fréquence donne la hauteur du son. Le niveau sonore dit s’il est fort ou faible.'],
    [2, 'ca', 'Une corde vibre 880 fois en 2 s. Quelle est sa fréquence ?', '440 Hz', '1 760 Hz', '880 Hz', '882 Hz', 'La fréquence est le nombre de vibrations par seconde : 880 ÷ 2 = 440 Hz.'],
    [2, 'in', 'Un tableau donne la vitesse du son : air 340 m/s, eau 1 500 m/s, acier environ 5 000 m/s. Où le son va-t-il le plus vite ?', 'Dans l’acier', 'Dans l’eau', 'Dans l’air', 'Partout pareil', 'Dans cet exemple, il va plus vite dans le solide que dans le liquide, et plus vite dans le liquide que dans le gaz.'],
    [3, 'ca', 'Tu cries face à une falaise et l’écho revient après 3 s. À quelle distance est-elle ? (340 m/s)', '510 m', '1 020 m', '113 m', '340 m', 'Aller-retour : 340 × 3 = 1 020 m. Aller simple : 1 020 ÷ 2 = 510 m.'],
    [3, 'ra', 'Pourquoi un médecin peut-il utiliser des ultrasons pour une échographie ?', 'Ils se réfléchissent sur les organes et reviennent', 'Ils éclairent l’intérieur du corps', 'Ils sont audibles par le médecin et par le patient', 'Ils se propagent dans le vide', 'L’appareil mesure la durée de l’aller-retour et reconstruit une image.']]);
})();
