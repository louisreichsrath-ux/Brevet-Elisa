/* Questions de français posées dans de courts extraits, ajoutées en version 2.3. L'ordre ne doit pas changer.
   Textes du domaine public, comparés mot à mot avec une édition en ligne en décembre 2026 :
   Zola, Germinal (1885) et Au Bonheur des Dames (1883) ; Maupassant, La Parure (1884) ; Vallès, L'Enfant (1879) ; Rousseau, Les Confessions (livre I) ;
   Verne, Vingt mille lieues sous les mers (1870) ; La Fontaine, « Les Animaux malades de la peste » ; Verlaine, Romances sans paroles (1874). */
(function () {
  const plus = window.plus;
  const T = {
    germinal: '« Dans la plaine rase, sous la nuit sans étoiles, d’une obscurité et d’une épaisseur d’encre, un homme suivait seul la grande route de Marchiennes à Montsou » (Zola, Germinal).',
    froid: '« L’homme était parti de Marchiennes vers deux heures. Il marchait d’un pas allongé, grelottant sous le coton aminci de sa veste et de son pantalon de velours. » (Zola, Germinal).',
    parure: '« C’était une de ces jolies et charmantes filles, nées, comme par une erreur du destin, dans une famille d’employés. » (Maupassant, La Parure).',
    rien: '« Elle n’avait pas de toilettes, pas de bijoux, rien. » (Maupassant, La Parure).',
    lait: '« Ai-je été nourri par ma mère ? Est-ce une paysanne qui m’a donné son lait ? Je n’en sais rien. » (Vallès, L’Enfant).',
    caresse: '« je ne me rappelle pas une caresse du temps où j’étais tout petit » (Vallès, L’Enfant).',
    fouet: '« Ma mère dit qu’il ne faut pas gâter les enfants, et elle me fouette tous les matins » (Vallès, L’Enfant).',
    denise: '« Denise était venue à pied de la gare Saint-Lazare, où un train de Cherbourg l’avait débarquée avec ses deux frères, après une nuit passée sur la dure banquette d’un wagon de troisième classe. » (Zola, Au Bonheur des Dames).',
    pepe: '« Elle tenait par la main Pépé, et Jean la suivait, tous les trois brisés du voyage » (Zola, Au Bonheur des Dames).',
    rousseau: '« Je forme une entreprise qui n’eut jamais d’exemple et dont l’exécution n’aura point d’imitateur. » (Rousseau, Les Confessions).',
    verne: '« L’année 1866 fut marquée par un événement bizarre, un phénomène inexpliqué et inexplicable que personne n’a sans doute oublié. » (Jules Verne, Vingt mille lieues sous les mers).',
    peste: '« Ils ne mouraient pas tous, mais tous étaient frappés » (La Fontaine, « Les Animaux malades de la peste »).',
    cour: '« Selon que vous serez puissant ou misérable, / Les jugements de cour vous rendront blanc ou noir. » (La Fontaine, « Les Animaux malades de la peste »).',
    pluie: '« Il pleure dans mon cœur / Comme il pleut sur la ville » (Verlaine, Romances sans paroles).'
  };
  plus('soi', [
    [2, 'tx', T.rousseau + ' Dans ce début, Rousseau annonce qu’il va raconter sa propre vie. Quel est le genre du livre ?', 'Une autobiographie', 'Une fable', 'Un roman policier', 'Une pièce de théâtre', 'L’auteur, le narrateur et le personnage principal sont la même personne.'],
    [3, 'tx', T.caresse + ' Que suggère cette phrase sur l’enfance du narrateur ?', 'Il a manqué de tendresse', 'Il a une très bonne mémoire', 'Il était très gâté', 'Il ne connaît pas sa mère', 'La négation porte sur le mot « caresse ». L’absence de ce souvenir dit un manque d’affection.']]);
  plus('satire', [
    [2, 'tx', T.cour + ' Que signifie ici « blanc ou noir » ?', 'Innocent ou coupable', 'Jeune ou vieux', 'Riche ou pauvre', 'Très joyeux ou très triste', 'Le sens est figuré. « Puissant ou misérable » désigne la position sociale, « blanc ou noir » le jugement rendu.'],
    [3, 'tx', T.peste + ' Pourquoi La Fontaine met-il en scène des animaux ?', 'Pour critiquer les humains de façon détournée', 'Pour écrire un documentaire', 'Pour décrire une vraie maladie des lions', 'Pour éviter toute morale', 'Les animaux représentent des types humains : les puissants, les flatteurs, les faibles. C’est le principe de la fable.']]);
  plus('poesie', [
    [2, 'vo', T.pluie + ' Quelle figure de style le mot « comme » introduit-il ?', 'Une comparaison', 'Une personnification', 'Une hyperbole', 'Une antithèse', 'Le poète rapproche les larmes et la pluie avec un outil de comparaison.'],
    [3, 'tx', T.pluie + ' Quel est l’effet du rapprochement entre « pleure » et « pleut » ?', 'La pluie devient le reflet de la tristesse', 'La pluie rend le poète joyeux', 'La ville fait disparaître la tristesse', 'Le poème donne la météo', 'Les deux mots se ressemblent par le son et par la place dans le vers. Le paysage exprime un état d’âme.']]);
  plus('cite', [
    [2, 'tx', T.cour + ' Quelle injustice ces vers dénoncent-ils ?', 'La justice traite mieux les puissants', 'Les pauvres refusent d’être jugés', 'La justice n’existe que pour les animaux', 'Les juges travaillent trop lentement', 'Le verdict dépend du rang social, et non des faits.'],
    [3, 'tx', T.froid + ' Comment Zola fait-il sentir la pauvreté de cet homme ?', 'Par ses vêtements trop minces pour le froid', 'Par le prix de sa veste', 'Par un discours politique sur les salaires', 'Par la richesse de Marchiennes', '« Grelottant » et « coton aminci » montrent la misère sans la nommer. Le lecteur la déduit.']]);
  plus('progres', [
    [2, 'tx', T.verne + ' Quel est l’effet de la date précise ?', 'Elle fait croire à un événement réel', 'Elle prouve que l’histoire est vraie', 'Elle situe le récit dans le futur', 'Elle annonce une fable', 'C’est un effet de réel. L’histoire reste une fiction.'],
    [3, 'tx', T.verne + ' Que veut provoquer Jules Verne chez le lecteur ?', 'La curiosité', 'L’ennui', 'La colère', 'La pitié pour les héros', '« Bizarre », « inexpliqué », « inexplicable » créent un mystère. La science l’éclairera peu à peu dans le roman.']]);
  plus('interpreter', [
    [2, 'tx', T.denise + ' Quel détail montre que Denise a peu d’argent ?', 'Le wagon de troisième classe', 'La gare Saint-Lazare', 'Le train de Cherbourg', 'Ses deux frères venus avec elle', 'C’est la classe la moins chère. « Dure banquette » renforce l’idée d’inconfort.'],
    [3, 'tx', T.rien + ' Quel est l’effet de cette suite de négations ?', 'Elle insiste sur le manque ressenti par le personnage', 'Elle montre que le personnage est généreux avec les autres', 'Elle crée un effet comique', 'Elle accélère un combat', 'Le rythme se resserre jusqu’à « rien ». On entre dans les pensées de l’héroïne, qui exagère peut-être son malheur.']]);
  plus('image', [
    [2, 'im', T.germinal + ' Pour montrer la solitude de cet homme dans un film, quel cadrage choisir ?', 'Un plan d’ensemble avec une petite silhouette', 'Un gros plan sur ses chaussures', 'Un gros plan sur les boutons de sa veste', 'Un plan sur une foule', 'Le vaste paysage autour d’un personnage minuscule souligne son isolement.'],
    [3, 'im', T.pepe + ' Pour montrer la fatigue des personnages dans une image, quel choix est le plus efficace ?', 'Un plan rapproché sur les visages et les épaules baissées', 'Un plan très large où l’on voit surtout la gare et la rue', 'Des couleurs vives et des sourires', 'Un cadrage qui coupe les têtes', 'Le plan rapproché fait lire l’expression. Il traduit le mot « brisés ».']]);
  plus('classes', [
    [2, 'gr', T.germinal + ' Quelle est la fonction de « la grande route de Marchiennes à Montsou » ?', 'COD du verbe « suivait »', 'Sujet du verbe « suivait »', 'Complément circonstanciel de temps', 'Attribut du sujet', 'L’homme suivait quoi ? On peut dire « il la suivait ». Le sujet est « un homme ».'],
    [3, 'gr', T.lait + ' Dans « qui m’a donné son lait », quelle est la fonction de « m’ » ?', 'Complément d’objet indirect', 'Complément d’objet direct', 'Sujet', 'Complément d’agent', 'Une paysanne a donné son lait à qui ? À moi. Le COD est « son lait ».']]);
  plus('phrase', [
    [2, 'gr', T.peste + ' Comment les deux propositions sont-elles reliées ?', 'Par coordination', 'Par juxtaposition', 'Par une subordonnée relative', 'Elles ne sont pas reliées', '« Mais » est une conjonction de coordination. Il marque ici une opposition.'],
    [3, 'gr', T.denise + ' Quelle est la nature de la proposition qui commence par « où un train de Cherbourg » ?', 'Subordonnée relative', 'Subordonnée conjonctive', 'Proposition indépendante', 'Proposition principale', 'Elle complète le nom « gare Saint-Lazare », son antécédent. « Où » est un pronom relatif.']]);
  plus('paroles', [
    [2, 'gr', T.fouet + ' Comment les paroles de la mère sont-elles rapportées ?', 'Au discours indirect', 'Au discours direct', 'Au discours indirect libre', 'Elles ne sont pas rapportées', 'Il y a un verbe de parole, « dit », puis une subordonnée avec « que ». Il n’y a pas de guillemets dans le récit.'],
    [3, 'gr', T.fouet + ' Transforme les paroles de la mère au discours direct.', 'Ma mère dit : « Il ne faut pas gâter les enfants. »', 'Ma mère dit que : « Il ne faut pas gâter les enfants. »', 'Ma mère dit s’il ne faut pas gâter les enfants.', 'Ma mère a dit qu’il ne fallait pas gâter les enfants.', 'On supprime « que », on ajoute les deux points et les guillemets.']]);
  plus('passif', [
    [2, 'gr', T.lait + ' Dans « Ai-je été nourri par ma mère ? », quelle est la fonction de « par ma mère » ?', 'Complément d’agent', 'Complément d’objet direct', 'Sujet', 'Complément circonstanciel de lieu', 'Le verbe est à la voix passive. C’est la mère qui ferait l’action de nourrir.'],
    [3, 'gr', T.denise + ' Mets « un train de Cherbourg l’avait débarquée » à la voix passive.', 'Elle avait été débarquée par un train de Cherbourg', 'Elle était débarquée par un train de Cherbourg', 'Elle a débarqué d’un train de Cherbourg', 'Elle fut débarquée par un train de Cherbourg', 'On garde le même temps : « avait débarqué » est au plus-que-parfait, donc « avait été débarquée ».']]);
  plus('vocab', [
    [2, 'vo', T.verne + ' Quelle différence y a-t-il entre « inexpliqué » et « inexplicable » ?', 'Pas encore expliqué, impossible à expliquer', 'Bien expliqué, mal expliqué', 'Impossible à expliquer, facile à expliquer', 'Il n’y en a aucune', 'Le préfixe in- marque la négation dans les deux mots. Le suffixe -able exprime une possibilité.'],
    [3, 'vo', T.germinal + ' Dans « d’une épaisseur d’encre », quelle figure de style reconnais-tu ?', 'Une métaphore', 'Une comparaison', 'Une antithèse', 'Une anaphore', 'La nuit est assimilée à de l’encre, sans outil comme « comme ». Elle paraît noire et presque solide.']]);
  plus('accords', [
    [2, 'or', T.parure + ' Pourquoi « nées » s’écrit-il avec -es à la fin ?', 'Il s’accorde avec « filles »', 'Il s’accorde avec « erreur »', 'Il s’accorde avec « famille »', 'Il s’accorde avec « employés »', 'Ce sont les filles qui sont nées dans cette famille : féminin pluriel.'],
    [3, 'or', T.pepe + ' Pourquoi « brisés » est-il au masculin pluriel ?', 'Il qualifie « tous les trois » : Denise et ses frères', 'Il s’accorde avec « voyage », qui est masculin pluriel', 'Il s’accorde seulement avec Denise', 'Il s’accorde avec « la main »', 'Dans un groupe qui réunit des filles et des garçons, l’accord se fait au masculin pluriel.']]);
  plus('participe', [
    [2, 'or', T.froid + ' Remplace « L’homme » par « La femme » dans la première phrase. Quelle forme est correcte ?', 'La femme était partie', 'La femme était parti', 'La femme était partit', 'La femme était parties', 'Avec l’auxiliaire être, le participe passé s’accorde avec le sujet, ici au féminin singulier.'],
    [3, 'or', T.denise + ' Pourquoi « débarquée » prend-il un -e dans « l’avait débarquée » ?', 'Le COD « l’ », Denise, est placé avant le verbe', 'Le sujet « un train de Cherbourg » est au féminin', 'On accorde toujours avec avoir', 'C’est un infinitif', 'Avec avoir, le participe s’accorde avec le COD seulement s’il est placé avant.']]);
  plus('conjugaison', [
    [2, 'gr', T.froid + ' À quel temps est « était parti » ?', 'Au plus-que-parfait', 'À l’imparfait', 'Au passé composé', 'Au passé antérieur', 'Auxiliaire être à l’imparfait et participe passé : c’est le plus-que-parfait.'],
    [3, 'gr', T.rousseau + ' À quels temps sont « eut » et « aura » ?', 'Passé simple et futur simple', 'Imparfait et futur simple', 'Passé simple et conditionnel présent', 'Subjonctif et présent', 'Rousseau oppose le passé, « n’eut jamais », et l’avenir, « n’aura point ». Au subjonctif imparfait, on écrirait « eût ».']]);
  plus('valeurs', [
    [2, 'gr', T.germinal + ' Pourquoi « suivait » est-il à l’imparfait ?', 'Il montre une action en cours, dans le décor du récit', 'Il annonce un fait futur', 'Il montre une action brève et soudaine, qui interrompt le récit', 'Il exprime un ordre', 'L’imparfait installe la scène. Une action soudaine serait au passé simple.'],
    [3, 'gr', T.fouet + ' Quelle est la valeur du présent dans « elle me fouette tous les matins » ?', 'L’habitude', 'La vérité générale', 'Le futur proche', 'L’ordre', '« Tous les matins » indique une répétition. « Il ne faut pas gâter les enfants » est présenté, lui, comme une vérité générale.']]);
  /* Trois phrases écrites pour l'application. */
  plus('classes', [[2, 'gr', '« Le soir venu, il referma le carnet qu’il tenait depuis l’enfance. » Quelle est la fonction de « le carnet qu’il tenait depuis l’enfance » ?', 'COD du verbe « referma »', 'Sujet du verbe « referma »', 'Complément circonstanciel de temps', 'Attribut du sujet', 'On peut dire « il le referma ». La relative « qu’il tenait depuis l’enfance » fait partie du groupe, elle complète « carnet ».']]);
  plus('valeurs', [[3, 'gr', '« Chaque matin, elle ouvrait les volets ; ce jour-là, un cri la figea. » Pourquoi passe-t-on de l’imparfait au passé simple ?', 'D’une habitude à un événement soudain', 'D’un événement soudain à une habitude', 'Du passé au futur', 'D’un ordre à un conseil', 'L’imparfait installe la répétition, « chaque matin ». Le passé simple marque la rupture, « ce jour-là ».']]);
  plus('vocab', [[3, 'vo', 'Dans « Ce silence était éloquent », que veut dire « éloquent » ?', 'Il en disait long sans aucun mot', 'Il était interrompu par des cris', 'Il était interminable', 'Il était interdit', 'Au sens propre, une personne éloquente parle bien. Au sens figuré, le silence « parle » à sa place.']]);
  plus('imagination', [
    [2, 'ec', T.germinal + ' Tu dois écrire la suite. Quelle phrase respecte le texte ?', 'Soudain, il aperçut une lueur au loin et pressa le pas.', 'Je sortis mon téléphone portable pour appeler un taxi.', 'Le soleil de midi brûlait la plage.', 'Ils arrivent en ville et mangent une glace.', 'On garde la troisième personne, les temps du passé, l’époque, le lieu et la nuit.'],
    [3, 'ec', T.fouet + ' On te demande de raconter la scène du point de vue de la mère. Que dois-tu changer ?', 'La personne qui dit « je » et les pensées exprimées', 'Le lieu, l’époque et les faits principaux de la scène', 'Tous les faits', 'Le nombre d’enfants', 'Les faits restent les mêmes. Le regard, les raisons et les sentiments changent.']]);
  plus('reflexion', [
    [2, 'ec', T.cour + ' Pour quel sujet de réflexion ces vers sont-ils un bon exemple ?', 'La littérature peut-elle dénoncer des injustices ?', 'Les animaux peuvent-ils parler dans la vraie vie ?', 'Les animaux savent-ils parler ?', 'Le sport rend-il heureux ?', 'Cite l’auteur et l’œuvre, puis explique en quoi l’exemple soutient ton idée.'],
    [3, 'ec', T.froid + ' Tu utilises cet extrait dans une rédaction. Quelle phrase l’exploite le mieux ?', 'En montrant un homme « grelottant » dans un vêtement usé, Zola rend la misère visible.', 'Zola a écrit beaucoup de livres.', 'J’aime bien ce texte de Zola, parce que je le trouve très beau et très bien écrit.', 'Dans ce texte, il y a un homme.', 'Une bonne utilisation cite un mot précis, nomme l’auteur et explique l’idée.']]);
})();
