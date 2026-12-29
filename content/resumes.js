/* Fiches résumés par matière. Chaque ligne vient d'une fiche de chapitre : [chapitre, numéros des lignes de « L'essentiel »]. Rien n'est recopié. */
const RESUMES = {
  maths: [['Théorèmes', [['pythagore', [0, 1, 2, 3]], ['thales', [0, 1, 2]], ['trigo', [0, 1, 2, 3]], ['angles', [0, 1, 2, 3]], ['semblables', [0, 1, 2]]]],
    ['Formules', [['volumes', [0, 1, 2, 3]], ['echelle', [0, 1, 2]], ['vitesse', [0, 1, 2]], ['proportion', [1, 2]], ['puissances', [1, 2, 3]], ['racine', [0, 1, 2]], ['litteral', [0, 1, 2]], ['stats', [0, 1, 2, 3]], ['probas', [1, 2, 3]]]],
    ['Règles de calcul', [['relatifs', [0, 1, 2, 3]], ['premiers', [0, 1]], ['equations', [1, 2, 3]]]],
    ['Fonctions', [['fonction', [1, 2]], ['affines', [0, 1, 2, 3]]]],
    ['Figures et programmes', [['transfo', [0, 1, 2, 3]], ['solides', [2, 3]], ['scratch', [0, 2]]]]],
  fr: [['Grammaire', [['classes', [0, 1, 2, 3]], ['phrase', [0, 1, 2, 3]], ['passif', [1, 2]], ['paroles', [0, 1, 2, 3]]]],
    ['Orthographe', [['accords', [0, 1, 2, 3]], ['participe', [0, 1, 2]]]],
    ['Conjugaison', [['conjugaison', null], ['valeurs', [0, 1, 2, 3]]]],
    ['Lire et expliquer un texte', [['interpreter', [0, 3]], ['poesie', [0, 1, 2, 3]], ['image', [0, 2]], ['vocab', [0, 1, 3]], ['soi', [0, 1, 2]], ['satire', [0, 1]], ['cite', [1, 3]], ['progres', [1]]]],
    ['Écrire', [['imagination', [0, 2]], ['reflexion', [1, 2, 3, 4]]]]],
  svt: [['La Terre', [['plaques', [1, 2, 3, 4]], ['climat', [0, 2, 3]], ['risques', [0, 1, 2, 3]], ['ressources', [0, 1]], ['ecosystemes', [0]]]],
    ['Le vivant', [['nutrition', [0, 1]], ['plantes', [0, 1, 2]], ['populations', [1, 2]], ['parente', [0, 1, 3]], ['genetique', [0, 1, 2, 3, 4]], ['biodiversite', [0, 1]], ['evolution', [1, 2]]]],
    ['Le corps humain', [['effort', [0, 1]], ['nerveux', [0, 1, 2]], ['digestion', [0, 1, 2]], ['microbes', [1, 2, 4]], ['immunite', [0, 1, 2, 3, 4]], ['reproduction', [1, 2, 3, 4]]]]],
  hg: [['Histoire : dates et définitions', [['guerre14', [0, 3, 4]], ['regimes', [0, 1, 2, 3]], ['guerre39', [0, 2, 4]], ['occupation', [0, 1, 3, 4]], ['independances', [1, 2, 3]], ['bipolaire', [0, 3, 4]], ['projet-ue', [1, 2, 3, 4]], ['apres89', [0, 2]], ['refonder', [1, 2, 4]], ['ve-republique', [0, 2, 3, 4]], ['femmes-hommes', [1, 2]]]],
    ['Géographie : notions et chiffres', [['aires-urbaines', [0, 2, 3]], ['espaces-productifs', [0, 1]], ['faible-densite', [0]], ['amenager', [0]], ['ultramarins', [0, 1]], ['ue', [0, 1, 3]], ['france-monde', [0]]]]],
  emc: [['Les notions à connaître', [['regles', [0, 1, 2, 3, 4]], ['opinion', [1, 2, 3]], ['engagement', [1, 2, 3]]]]],
  pc: [['Formules', [['etats', [4]], ['mouvement', [2, 4]], ['forces', [4, 5]], ['energie', [1]], ['circuits', [4]], ['puissance', [0, 1, 2, 3, 4]]]],
    ['La matière', [['etats', [0, 1, 2, 3]], ['melanges', [0, 2]], ['chimie', [0, 2, 3]], ['ph', [1, 2, 5, 6]], ['atome', [0, 1, 2]]]],
    ['Électricité', [['circuits', [0, 1, 2, 3]]]], ['Lumière et son', [['lumiere', [1, 2, 3]], ['son', [0, 1, 2, 3]]]], ['Énergie et forces', [['energie', [3, 4]], ['forces', [0, 1, 3]]]]],
  techno: [['L’essentiel', [['objets', [0, 1, 2]], ['environnement', [1, 2, 3]], ['chaines', [0, 1, 4]], ['depanner', [0, 4]], ['programme', [0, 1, 3]], ['realiser', [0, 3]], ['tests', [0, 2]], ['concevoir', [1]]]]]
};
/* Ce qui est autorisé pendant l'épreuve écrite : définition des épreuves 2027 (BO spécial n° 4 du 17 septembre 2026) et consignes des sujets de juin 2026. */
const AUTORISE = {
  maths: 'Brouillon pendant toute l’épreuve. Calculatrice interdite dans la partie 1 (automatismes), autorisée dans la partie 2.',
  fr: 'Dictionnaire en papier pour la rédaction seulement. Tu apportes le tien. Pas de calculatrice.',
  sciences: 'Calculatrice autorisée. Dictionnaire interdit.',
  hg: 'Ni dictionnaire, ni calculatrice.'
};
