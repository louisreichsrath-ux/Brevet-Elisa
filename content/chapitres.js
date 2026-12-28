/* Liste des chapitres de 3e par matière, regroupés comme dans les programmes officiels.
   Chaque chapitre : [identifiant, titre]. Le contenu détaillé est dans maths.js, francais.js et svt.js. */
window.MATIERES = {
  maths: { nom: 'Maths', de: 'de maths', c: 'm', pic: 'maths', complet: true, themes: [
    ['Nombres et calculs', [['relatifs','Nombres relatifs et fractions'],['puissances','Puissances et notation scientifique'],['racine','Racine carrée'],['premiers','Divisibilité, nombres premiers, fraction irréductible'],['litteral','Développer et factoriser'],['equations','Équations']]],
    ['Données et fonctions', [['stats','Statistiques'],['probas','Probabilités'],['proportion','Proportionnalité, ratio et pourcentages'],['fonction','Notion de fonction'],['affines','Fonctions linéaires et affines']]],
    ['Grandeurs et mesures', [['volumes','Aires et volumes'],['vitesse','Vitesse, débit et conversions'],['echelle','Agrandissement et réduction']]],
    ['Espace et géométrie', [['solides','Solides et repérage'],['angles','Angles, triangles et parallélogrammes'],['pythagore','Pythagore et sa réciproque'],['thales','Thalès et sa réciproque'],['semblables','Triangles semblables'],['trigo','Trigonométrie'],['transfo','Transformations']]],
    ['Algorithmique', [['scratch','Programmer avec des blocs']]]]},
  fr: { nom: 'Français', de: 'de français', c: 'f', pic: 'fr', complet: true, themes: [
    ['Les thèmes de l’année', [['soi','Se raconter, se représenter'],['satire','Dénoncer les travers de la société'],['poesie','Visions poétiques du monde'],['cite','Agir dans la cité : individu et pouvoir'],['progres','Progrès et rêves scientifiques']]],
    ['Comprendre', [['interpreter','Interpréter un texte littéraire et justifier'],['image','Décrire une image et la relier au texte']]],
    ['Grammaire et vocabulaire', [['classes','Classes de mots et fonctions'],['phrase','Phrase complexe et subordonnées'],['paroles','Paroles rapportées'],['passif','Voix active et voix passive'],['vocab','Vocabulaire']]],
    ['Orthographe et conjugaison', [['accords','Accords dans le groupe nominal et avec le verbe'],['participe','Accord du participe passé'],['conjugaison','Conjugaison'],['valeurs','Valeurs des temps et des modes']]],
    ['Rédaction', [['imagination','Sujet d’imagination'],['reflexion','Sujet de réflexion']]]]},
  svt: { nom: 'SVT', de: 'de SVT', c: 's', pic: 'svt', complet: true, themes: [
    ['La planète Terre', [['plaques','Système solaire, séismes, volcans et plaques'],['climat','Météo, climat et changements climatiques'],['risques','Risques naturels'],['ressources','Ressources naturelles'],['ecosystemes','Activités humaines et écosystèmes']]],
    ['Le vivant et son évolution', [['nutrition','Nutrition des animaux et des cellules'],['plantes','Nutrition des plantes'],['populations','Reproduction et dynamique des populations'],['parente','Parenté et classification'],['genetique','Génétique'],['biodiversite','Biodiversité et relations entre espèces'],['evolution','Évolution et sélection naturelle']]],
    ['Le corps humain et la santé', [['effort','Effort physique, cœur et respiration'],['nerveux','Système nerveux et cerveau'],['digestion','Digestion et alimentation'],['microbes','Monde microbien'],['immunite','Défenses immunitaires, vaccination, antibiotiques'],['reproduction','Reproduction humaine, contraception et IST']]]]},
  hg: { nom: 'Histoire-géo', de: 'd’histoire-géo', c: 'hg', pic: 'hg', themes: [
    ['Histoire', [['guerre14','Civils et militaires dans la Première Guerre mondiale'],['regimes','Démocraties fragilisées et régimes totalitaires'],['guerre39','La Deuxième Guerre mondiale, guerre d’anéantissement'],['occupation','La France défaite et occupée'],['independances','Indépendances et nouveaux États'],['bipolaire','Un monde bipolaire au temps de la guerre froide'],['projet-ue','Le projet européen'],['apres89','Enjeux et conflits dans le monde après 1989'],['refonder','1944-1947 : refonder la République'],['ve-republique','La Ve République'],['femmes-hommes','Femmes et hommes des années 1950 aux années 1980']]],
    ['Géographie', [['aires-urbaines','Les aires urbaines'],['espaces-productifs','Les espaces productifs'],['faible-densite','Les espaces de faible densité'],['amenager','Aménager le territoire'],['ultramarins','Les territoires ultramarins'],['ue','L’Union européenne'],['france-monde','La France et l’Europe dans le monde']]]]},
  emc: { nom: 'EMC', de: 'd’EMC', c: 'emc', pic: 'emc', themes: [
    ['Enseignement moral et civique', [['regles','Les règles du jeu démocratique'],['opinion','L’opinion'],['engagement','L’engagement collectif']]]]},
  pc: { nom: 'Physique-chimie', de: 'de physique-chimie', c: 'pc', pic: 'pc', themes: [
    ['La matière', [['etats','États de la matière et masse volumique'],['melanges','Mélanges et solubilité'],['chimie','Transformations chimiques'],['ph','pH, ions et combustions'],['atome','Univers et structure de l’atome']]],
    ['Mouvement et énergie', [['mouvement','Mouvement et vitesse'],['forces','Forces, poids et masse'],['energie','Formes et conversions d’énergie'],['circuits','Circuits et lois de l’électricité'],['puissance','Puissance et énergie électriques']]],
    ['Signaux', [['lumiere','Lumière'],['son','Son']]]]},
  techno: { nom: 'Technologie', de: 'de technologie', c: 'te', pic: 'techno', themes: [
    ['Technologie', [['objets','Évolution et usages des objets'],['environnement','L’objet dans son environnement'],['chaines','Chaînes d’énergie et d’information, matériaux, données'],['depanner','Dépanner et réparer'],['programme','Comprendre et modifier un programme'],['realiser','Imaginer et réaliser une solution'],['tests','Valider par des tests'],['concevoir','Concevoir et tester un programme']]]]}
};
/* Axes du radar. Maths : les 6 compétences officielles. SVT : les 4 compétences évaluées selon le préambule des sujets de référence 2027.
   Français : les grandes parties de l'épreuve écrite. */
window.AXES = {
  maths: { ch:['Chercher','Repérer les infos utiles, essayer, tester.'], mo:['Modéliser','Traduire une situation en calcul, équation ou fonction.'], re:['Représenter','Lire et faire une figure, un graphique, un tableau.'], ra:['Raisonner','Utiliser une propriété pour démontrer.'], ca:['Calculer','Calculer juste, à la main et avec des lettres.'], co:['Communiquer','Expliquer avec les bons mots et des phrases claires.'] },
  fr: { tx:['Comprendre un texte','Trouver le sens et le prouver avec une citation.'], im:['Lire une image','Décrire, interpréter et relier au texte.'], gr:['Grammaire','Classes, fonctions, phrases complexes.'], or:['Orthographe','Accords, participes passés, conjugaison.'], vo:['Vocabulaire','Construction, sens et nuances des mots.'], ec:['Rédiger','Construire un texte complet et soigné.'] },
  svt: { co:['Connaissances','Savoir définir et utiliser les mots du cours.'], in:['Lire des documents','Sélectionner les informations utiles.'], ra:['Raisonner','Relier des faits pour expliquer.'], ex:['S’exprimer','Rédiger un texte clair et logique.'] }
};
window.CONTENU = {};
window.add = (id, d) => { CONTENU[id] = d; };
