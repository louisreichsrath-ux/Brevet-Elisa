/* Troisième vague de questions de français, à la suite des précédentes. Les questions écrites avec « un(…) » tirent une phrase au hasard dans une liste :
   la même question peut donc revenir avec un autre exemple. Citations : œuvres du domaine public. Les autres phrases sont inventées pour l'exercice. */
(function () {
  const plus = window.plus, un = a => a[Math.floor(Math.random() * a.length)];
  /* banque(question, choix, liste de [phrase, bonne réponse, explication]) : les fausses réponses viennent des autres choix. */
  const banque = (q, C, l) => () => { const [p, b, e] = un(l); return [q.replace('…', p), b, C.filter(c => c !== b), e]; };
  /* formes(liste de [question, bonne, [fausses], explication]) */
  const formes = l => () => un(l);
  plus('soi', [
    [1, 'tx', banque('« … » Dans quel genre lit-on le plus souvent cette phrase ?', ['Une autobiographie', 'Une biographie', 'Un journal intime', 'Un roman policier'], [
      ['Je suis né dans une petite ville du Nord, et j’y ai passé mes dix premières années.', 'Une autobiographie', 'L’auteur dit « je » et raconte sa vie depuis le début.'],
      ['Elle naît à Varsovie en 1867, puis part étudier à Paris.', 'Une biographie', 'Une autre personne raconte cette vie, à la troisième personne.'],
      ['Mardi 4 mars. Encore une journée de pluie. Je n’ai parlé à personne.', 'Un journal intime', 'La date et les faits du jour montrent une écriture au jour le jour.']])],
    [1, 'vo', 'Comment appelle-t-on le récit par une personne des grands événements historiques qu’elle a vécus ?', 'Des mémoires', 'Un conte merveilleux', 'Une fable', 'Une ode', 'Dans des mémoires, l’auteur parle de lui, mais surtout de son époque.'],
    [2, 'tx', 'Rousseau annonce : « Je forme une entreprise qui n’eut jamais d’exemple ». Que veut-il dire ?', 'Personne n’a fait cela avant lui', 'Il va créer une société de commerce', 'Il ne donnera aucun exemple', 'Il imite un livre très célèbre', 'Ici, « entreprise » veut dire « projet » et « exemple » veut dire « modèle ».'],
    [2, 'tx', 'Un auteur écrit : « Lecteur, ne me juge pas trop vite. » À quoi sert cette phrase ?', 'À créer un lien avec celui qui lit', 'À présenter un nouveau personnage', 'À décrire le lieu de l’action', 'À annoncer la fin du livre', 'L’auteur s’adresse directement au lecteur. Il cherche sa confiance ou son indulgence.'],
    [2, 'im', 'Dans un autoportrait, le peintre regarde le spectateur droit dans les yeux. Quel est l’effet ?', 'On se sent interrogé par lui', 'On ne voit plus son visage', 'On comprend qu’il dort', 'On oublie qu’il est peintre', 'Le regard direct crée un face-à-face entre le peintre et celui qui regarde.'],
    [2, 'tx', 'Pourquoi un auteur choisit-il de raconter un souvenir qui lui fait honte ?', 'Pour être sincère et mieux se comprendre', 'Pour prouver qu’il n’a pas de mémoire', 'Pour cacher la vérité au lecteur', 'Pour raconter la vie d’un autre', 'Avouer une faute montre la sincérité de l’auteur et l’aide à réfléchir sur lui-même.'],
    [3, 'tx', '« Je revois la cuisine, le poêle, les mains rouges de ma mère. » Pourquoi le présent « je revois » ?', 'Le souvenir revient au moment d’écrire', 'La scène se passe dans le futur', 'La mère entre dans la pièce', 'Le narrateur est encore un enfant', 'Le présent renvoie au temps de l’écriture. La scène, elle, appartient au passé.'],
    [3, 'ec', 'Quelle phrase mêle le souvenir et le regard de l’adulte ?', 'Je pleurais pour un jouet ; j’en souris aujourd’hui.', 'Je pleurais pour un jouet cassé, seul dans ma chambre.', 'Mon jouet était rouge, avec quatre roues en métal.', 'Demain, je rachèterai peut-être ce jouet rouge.', '« Je pleurais » raconte l’enfance. « J’en souris aujourd’hui » donne le regard de l’adulte.']]);
  plusE('soi', [
    ['tx', 'Comment appelle-t-on le récit de la vie d’une personne écrit par quelqu’un d’autre ?', ['biographie', 'une biographie', 'la biographie'], 'C’est une biographie. Dans une autobiographie, l’auteur raconte sa propre vie.', 'Enlève « auto » au mot « autobiographie ».'],
    ['tx', '« À huit ans, je croyais que la lune me suivait. Quelle drôle d’idée ! » Relève la phrase qui montre le regard de l’adulte, et explique ton choix.', null, 'C’est « Quelle drôle d’idée ! ». L’adulte juge avec amusement ce que croyait l’enfant.', 'L’enfant croit. Qui juge ?', ['La bonne phrase|J’ai relevé « Quelle drôle d’idée ! »', 'Le jugement|J’ai dit que l’adulte commente l’enfant', 'Le ton|J’ai parlé d’amusement ou de tendresse']],
    ['ec', 'Fais ton autoportrait en 5 lignes à partir de trois objets qui te représentent. N’écris ni ton nom ni ton adresse.', null, 'Exemple : « Mes baskets sont usées au talon : je marche vite, même quand je ne suis pas en retard. Dans ma poche, un vieux ticket de cinéma me rappelle un soir d’été. Mon carnet, lui, garde mes secrets et mes listes inutiles. »', 'Pour chaque objet, dis ce qu’il révèle de toi.', ['Trois objets|J’ai choisi trois objets précis', 'Un lien avec moi|J’ai dit ce que chaque objet montre de mon caractère', 'La première personne|J’ai écrit avec « je »']]]);
  plus('satire', [
    [1, 'vo', banque('« … » Quel est le procédé ?', ['Une hyperbole', 'Une ironie', 'Une comparaison', 'Une question'], [
      ['Il a mille ans de retard sur tout le monde.', 'Une hyperbole', '« Mille ans » est une exagération.'],
      ['Tu as encore cassé un verre ? Bravo, quel talent !', 'Une ironie', 'On fait semblant de féliciter pour critiquer.'],
      ['Ce ministre parle comme un moulin tourne.', 'Une comparaison', 'Le mot « comme » compare la parole du ministre à un moulin.'],
      ['J’ai attendu une éternité devant ce guichet.', 'Une hyperbole', '« Une éternité » est une exagération.']])],
    [1, 'tx', '« Tout flatteur / Vit aux dépens de celui qui l’écoute. » (La Fontaine) Qui est critiqué ici ?', 'Les flatteurs et ceux qui les croient', 'Les pauvres et ceux qui les aident', 'Les renards et les autres animaux', 'Les voleurs et leurs prisonniers', 'La morale vise celui qui flatte, mais aussi celui qui se laisse séduire par orgueil.'],
    [1, 'vo', 'Que veut dire « caricaturer » une personne ?', 'Exagérer ses défauts pour faire rire', 'La peindre de façon très fidèle', 'Raconter toute sa vie', 'La prendre comme modèle', 'La caricature grossit un trait physique ou un défaut pour amuser et critiquer.'],
    [2, 'tx', 'Un texte décrit un roi si occupé à choisir ses habits qu’il oublie la guerre. Que critique-t-il ?', 'La vanité d’un homme de pouvoir', 'La qualité des tissus du royaume', 'Le courage des soldats du roi', 'La beauté des anciens costumes', 'Le roi préfère son apparence à son devoir. La satire vise la vanité des puissants.'],
    [2, 'tx', '« À vaincre sans péril, on triomphe sans gloire. » (Corneille) Cette phrase est…', 'une maxime, qui donne une leçon', 'une insulte adressée au lecteur', 'une description d’un champ de bataille', 'une question sans réponse', 'La phrase est courte, au présent de vérité générale : elle énonce une leçon.'],
    [2, 'im', 'Un dessinateur donne à un homme riche un ventre énorme et à un pauvre un corps très maigre. Quel est le procédé ?', 'Un contraste qui dénonce une injustice', 'Une erreur de proportion involontaire', 'Un portrait réaliste de deux voisins', 'Une publicité pour un restaurant', 'L’opposition des deux corps rend l’inégalité visible d’un seul coup d’œil.'],
    [3, 'tx', 'Comment reconnaît-on l’ironie dans un texte écrit, sans entendre la voix ?', 'Les mots ne vont pas avec la situation', 'Le texte est écrit au passé simple', 'Les phrases sont toutes très courtes', 'Le narrateur dit toujours « je »', 'Le décalage entre ce qui est dit et la situation montre que l’auteur pense le contraire.'],
    [3, 'tx', 'Dans Candide, Voltaire écrit que rien n’était « si beau » que deux armées, puis il montre des villages en cendres. Que produit ce contraste ?', 'Il détruit l’image glorieuse de la guerre', 'Il prouve que la guerre est un beau jeu', 'Il montre que les villages étaient vides', 'Il donne envie de rejoindre l’armée', 'L’éloge du début devient absurde quand on voit les victimes. C’est de l’ironie.']]);
  plusE('satire', [
    ['vo', 'Comment appelle-t-on une exagération, comme « je meurs de faim » ?', ['hyperbole', 'une hyperbole', "l'hyperbole"], 'C’est une hyperbole.', 'Le mot commence par « hyper ».'],
    ['tx', '« Notre directeur est si généreux qu’il nous a offert un stylo pour dix ans de travail. » Explique ce que pense vraiment celui qui parle.', null, 'Il pense que le directeur est avare. Le mot « généreux » ne va pas avec un cadeau minuscule après dix ans de travail. Ce décalage montre l’ironie.', 'Compare le mot « généreux » et le cadeau.', ['Le vrai sens|J’ai dit que le directeur est jugé avare', 'L’indice|J’ai cité le stylo ou les dix ans', 'Le procédé|J’ai nommé l’ironie']],
    ['ec', 'Écris une petite fable de 6 lignes : un paon et un moineau se disputent. Termine par une morale.', null, 'Exemple : « Un paon se moquait d’un moineau tout gris. “Regarde mes plumes”, disait-il. Un renard arriva. Le moineau s’envola, et le paon, trop lourd, courut se cacher sous un buisson. Ce qui brille n’est pas toujours ce qui sauve. »', 'La morale critique un défaut humain : lequel ?', ['Deux personnages|Ils parlent ou agissent', 'Un défaut visé|On comprend quel défaut est critiqué', 'Une morale|Ma dernière phrase donne une leçon au présent']]]);
  plus('poesie', [
    [1, 'tx', banque('« … » Quelle est la figure de style ?', ['Une comparaison', 'Une métaphore', 'Une personnification', 'Une anaphore'], [
      ['Ses yeux brillaient comme deux lampes.', 'Une comparaison', 'Le mot « comme » relie les yeux et les lampes.'],
      ['Le vieux moulin se plaint et gémit dans la nuit.', 'Une personnification', 'Un moulin ne se plaint pas : on lui prête une attitude humaine.'],
      ['Ce garçon est un lion.', 'Une métaphore', 'On rapproche le garçon et le lion sans mot de comparaison.'],
      ['Partir, c’est oublier. Partir, c’est grandir. Partir, c’est revenir.', 'Une anaphore', 'Le mot « partir » est répété au début de chaque phrase.'],
      ['La mer, pareille à un drap froissé, ne bougeait plus.', 'Une comparaison', '« Pareille à » est un outil de comparaison.'],
      ['Le soleil caressait les toits endormis.', 'Une personnification', 'Le soleil « caresse » et les toits « dorment », comme des êtres humains.']])],
    [1, 'vo', banque('Comment appelle-t-on … ?', ['Un quatrain', 'Un tercet', 'Un distique', 'Un sonnet'], [
      ['une strophe de quatre vers', 'Un quatrain', '« Quatrain » contient l’idée de « quatre ».'],
      ['une strophe de trois vers', 'Un tercet', '« Tercet » contient l’idée de « trois ».'],
      ['un poème de quatorze vers, avec deux quatrains et deux tercets', 'Un sonnet', '4 + 4 + 3 + 3 = 14 vers.']])],
    [1, 'tx', banque('Des vers se terminent par : … Comment sont les rimes ?', ['Des rimes croisées', 'Des rimes plates', 'Des rimes embrassées', 'Aucune rime'], [
      ['maison, lune, saison, dune.', 'Des rimes croisées', 'Les rimes alternent : ABAB.'],
      ['maison, saison, lune, dune.', 'Des rimes plates', 'Les rimes se suivent deux par deux : AABB.'],
      ['maison, lune, dune, saison.', 'Des rimes embrassées', 'La rime A entoure la rime B : ABBA.']])],
    [2, 'tx', '« Les sanglots longs / Des violons / De l’automne » (Verlaine). Quel son est répété pour créer une impression de lenteur ?', 'Le son « on »', 'Le son « i »', 'Le son « t »', 'Le son « r »', 'Longs, violons : le son [ɔ̃] revient. Une répétition de voyelles s’appelle une assonance.'],
    [2, 'tx', '« C’est un trou de verdure où chante une rivière » (Rimbaud). Que fait le poète avec le verbe « chante » ?', 'Il prête un geste humain à la rivière', 'Il répète un mot au début de chaque vers', 'Il oppose deux idées contraires', 'Il exagère la taille de la rivière', 'C’est une personnification. La rivière chante comme une personne : le paysage paraît vivant et joyeux.'],
    [2, 'tx', '« Homme libre, toujours tu chériras la mer ! » (Baudelaire). À qui le poète s’adresse-t-il ?', 'À tout homme libre', 'À la mer', 'À un marin prisonnier', 'À lui seul', '« Homme libre » est une apostrophe : le poète interpelle celui à qui il parle.'],
    [3, 'tx', 'Combien de syllabes compte « Homme libre, toujours tu chériras la mer » ?', '12', '10', '11', '13', 'Hom/me/ li/bre,/ tou/jours/ tu/ ché/ri/ras/ la/ mer : 12. Les « e » se prononcent devant une consonne.'],
    [3, 'tx', 'Dans un poème, tous les verbes de mouvement disparaissent à la dernière strophe. Quel effet cela peut-il créer ?', 'Une impression de silence ou de mort', 'Une impression de course rapide', 'Une impression de fête joyeuse', 'Une impression de bruit et de foule', 'Sans mouvement, tout s’arrête. Il faut ensuite vérifier cette idée avec les mots du poème.']]);
  plusE('poesie', [
    ['vo', 'Comment appelle-t-on un vers de douze syllabes ?', ['alexandrin', 'un alexandrin', "l'alexandrin"], 'C’est un alexandrin.', 'Son nom ressemble à celui d’Alexandre.'],
    ['tx', 'Transforme cette comparaison en métaphore : « Ses cheveux sont comme une cascade. »', ['ses cheveux sont une cascade', 'ses cheveux sont une cascade.', 'une cascade de cheveux', 'la cascade de ses cheveux'], '« Ses cheveux sont une cascade », ou « la cascade de ses cheveux ». On enlève l’outil de comparaison.', 'Enlève le mot « comme ».'],
    ['tx', '« C’est un trou de verdure où chante une rivière » (Rimbaud). Quelle impression ce vers donne-t-il du lieu ? Justifie avec deux mots du vers.', null, 'Le lieu paraît vivant, frais et paisible. « Verdure » évoque la nature et la fraîcheur. « Chante » personnifie la rivière et donne une impression de joie.', 'Cherche une couleur et un verbe humain.', ['L’impression|J’ai donné un adjectif précis', 'Deux citations|J’ai cité « verdure » et « chante »', 'L’explication|J’ai expliqué l’effet de chaque mot']]]);
  plus('cite', [
    [1, 'tx', banque('« … » Quelle est la figure de style ?', ['Une anaphore', 'Une antithèse', 'Une apostrophe', 'Une gradation'], [
      ['J’accuse la peur, j’accuse le silence, j’accuse l’oubli.', 'Une anaphore', '« J’accuse » revient au début de chaque partie.'],
      ['Ils cherchaient la paix et trouvaient la guerre.', 'Une antithèse', '« Paix » et « guerre » s’opposent dans la même phrase.'],
      ['Ô liberté, reviens parmi nous !', 'Une apostrophe', 'Celui qui parle interpelle la liberté.'],
      ['On murmura, on protesta, on hurla.', 'Une gradation', 'Les verbes sont de plus en plus forts.'],
      ['Va, cours, vole !', 'Une gradation', 'Chaque verbe est plus rapide que le précédent.']])],
    [1, 'vo', 'Que veut dire « résister » dans un poème de l’Occupation ?', 'Refuser de se soumettre', 'Accepter la défaite', 'Partir en voyage', 'Rester à la mode', 'Résister, c’est s’opposer à l’occupant, par les armes ou par les mots.'],
    [1, 'vo', banque('Quel sentiment cherche surtout à provoquer un texte … ?', ['La pitié', 'La peur', 'Le rire', 'La colère'], [
      ['pathétique', 'La pitié', 'Le registre pathétique émeut le lecteur devant la souffrance.'],
      ['comique', 'Le rire', 'Le registre comique cherche à amuser.']])],
    [2, 'tx', 'Pourquoi des poètes ont-ils publié sous un faux nom pendant l’Occupation ?', 'Pour échapper à la police ennemie', 'Pour vendre davantage de livres', 'Pour imiter des auteurs anciens', 'Pour plaire à leurs professeurs', 'Écrire contre l’occupant était dangereux. Un pseudonyme protégeait l’auteur et ses proches.'],
    [2, 'tx', 'Zola titre sa lettre « J’accuse… ! ». Quel est l’effet de cette première personne ?', 'Il s’engage lui-même, en son nom', 'Il fait parler un personnage inventé', 'Il refuse de donner son avis', 'Il raconte un souvenir d’enfance', 'Avec « je », Zola prend un risque personnel. Il a d’ailleurs été jugé pour cette lettre.'],
    [2, 'tx', 'Dans un discours, un orateur dit sans cesse « nous ». Quel est l’effet recherché ?', 'Rassembler ceux qui l’écoutent', 'Montrer qu’il est seul contre tous', 'Mettre le public à distance', 'Cacher le sujet du discours', '« Nous » réunit l’orateur et son public dans un même groupe.'],
    [3, 'tx', 'Un poème de guerre décrit longuement un jardin en fleurs, puis une seule ligne annonce une mort. Pourquoi ce choix ?', 'Le contraste rend la mort plus brutale', 'Le poète préfère parler de jardinage', 'La mort est sans importance pour lui', 'Le poème est resté inachevé', 'La beauté paisible du début rend la violence de la fin plus frappante.'],
    [3, 'ec', 'Quelle phrase analyse le mieux un texte engagé ?', 'L’anaphore de « J’ai vu » transforme le poète en témoin.', 'Le poète a vu beaucoup de choses et il les dit.', 'Il y a une anaphore dans ce poème, au début des vers.', 'Ce poème est beau et il parle de la guerre.', 'Elle nomme le procédé, cite le texte et explique l’effet.']]);
  plusE('cite', [
    ['tx', 'Comment appelle-t-on la répétition d’un mot au début de plusieurs vers ou de plusieurs phrases ?', ['anaphore', 'une anaphore', "l'anaphore"], 'C’est une anaphore. Elle crée une insistance.', 'Le mot commence par « ana ».'],
    ['tx', '« Ils ont pris nos maisons, ils ont pris nos champs, ils ont pris nos noms. » Nomme le procédé et explique son effet.', null, 'C’est une anaphore : « ils ont pris nos » est répété trois fois. Elle insiste sur tout ce qui a été volé. Il y a aussi une gradation, car perdre son nom est plus grave que perdre sa maison.', 'Qu’est-ce qui est répété ? Qu’est-ce qui change ?', ['Le procédé|J’ai nommé l’anaphore', 'La citation|J’ai cité les mots répétés', 'L’effet|J’ai parlé d’insistance ou de colère']],
    ['ec', 'Écris un court discours de 6 lignes pour défendre une cause qui te tient à cœur. Utilise une anaphore.', null, 'Exemple : « Il est temps de partager nos livres. Il est temps d’ouvrir la bibliothèque le mercredi. Il est temps que chacun, même sans argent, puisse lire le soir. Nous ne demandons pas un palais : une salle, une lampe et une porte ouverte. »', 'Commence trois phrases par les mêmes mots.', ['Une cause claire|On comprend ce que je défends', 'Une anaphore|Trois phrases commencent de la même façon', 'Un destinataire|J’utilise « nous » ou « vous »']]]);
  plus('progres', [
    [1, 'vo', banque('Quel genre correspond à ce début : « … » ?', ['La science-fiction', 'Le conte merveilleux', 'Le récit policier', 'Le récit réaliste'], [
      ['Le vaisseau quitta Mars à l’aube, avec douze passagers endormis.', 'La science-fiction', 'Un voyage spatial avec une technique imaginaire appartient à la science-fiction.'],
      ['Il était une fois une fée qui vivait dans une noix.', 'Le conte merveilleux', '« Il était une fois » et la fée annoncent un conte.'],
      ['Le commissaire regarda le coffre vide, puis la fenêtre brisée.', 'Le récit policier', 'Un vol et un enquêteur annoncent une énigme.']])],
    [1, 'vo', banque('Que signifie … ?', ['Une machine qui imite l’être humain', 'Une société parfaite imaginaire', 'Un savant qui étudie les étoiles', 'Une copie génétique d’un être vivant'], [
      ['« un clone »', 'Une copie génétique d’un être vivant', 'Un clone a le même patrimoine génétique que l’original.'],
      ['« un androïde »', 'Une machine qui imite l’être humain', '« Andro » vient d’un mot grec qui veut dire « homme ».'],
      ['« un astronome »', 'Un savant qui étudie les étoiles', '« Astro » veut dire « astre ».']])],
    [2, 'tx', 'Dans Frankenstein, la créature apprend à parler et à lire, mais tout le monde la rejette. Que veut montrer Mary Shelley ?', 'Le rejet peut rendre malheureux et violent', 'Les monstres ne peuvent rien apprendre', 'La lecture est une activité dangereuse', 'Les savants sont tous très généreux', 'La créature devient violente parce qu’elle est abandonnée et jugée sur son apparence.'],
    [2, 'tx', 'Pourquoi un récit d’anticipation donne-t-il souvent une date précise, comme « en 2084 » ?', 'Pour rendre ce futur crédible et proche', 'Pour raconter un événement historique', 'Pour montrer que l’histoire est vraie', 'Pour éviter de décrire les lieux', 'Une date précise fait croire à un futur possible, et inquiète davantage le lecteur.'],
    [2, 'tx', 'Dans une ville imaginaire, chacun est noté par ses voisins à chaque sourire. Quel sujet actuel cette histoire critique-t-elle ?', 'La surveillance et les notes en ligne', 'Le prix trop élevé des transports en ville', 'La mauvaise qualité de la nourriture', 'Le manque de neige en hiver', 'La dystopie grossit un défaut du présent pour nous faire réfléchir.'],
    [2, 'tx', 'Jules Verne décrit le Nautilus avec beaucoup de chiffres et de termes techniques. Quel est l’effet ?', 'La machine imaginaire semble réelle', 'Le lecteur comprend que tout est faux', 'Le récit devient un conte de fées', 'Le capitaine paraît ignorant', 'Les détails scientifiques rendent l’invention vraisemblable.'],
    [3, 'tx', 'Un robot demande : « Pourquoi ai-je peur d’être éteint ? » Quelle question le récit pose-t-il ?', 'Qu’est-ce qui fait un être humain ?', 'Comment réparer une machine ?', 'Combien coûte un robot ?', 'Qui a inventé l’électricité ?', 'La peur de mourir est un sentiment humain. La frontière entre l’homme et la machine devient floue.'],
    [3, 'ec', 'Quelle phrase conclut le mieux un devoir sur « progrès et rêves scientifiques » ?', 'Le progrès est utile si l’homme reste responsable.', 'Le progrès est bien, mais parfois il est mal.', 'La science existe depuis longtemps dans le monde.', 'J’ai donné trois exemples et j’ai donc terminé.', 'Elle répond clairement et donne une condition, au lieu de rester vague.']]);
  plusE('progres', [
    ['vo', 'Quel est le contraire d’une utopie ?', ['dystopie', 'une dystopie', 'contre-utopie', 'une contre-utopie'], 'C’est une dystopie, ou contre-utopie.', 'Le mot commence par « dys ».'],
    ['tx', '« Le savant contemplait sa machine avec fierté. Derrière lui, sans bruit, elle avait tourné la tête. » Explique comment ce passage crée une inquiétude.', null, 'Le savant est fier et ne se méfie pas. Le lecteur, lui, sait que la machine a bougé seule. « Sans bruit » et « derrière lui » montrent qu’il est en danger sans le savoir.', 'Qui sait que la machine a bougé ?', ['Le contraste|J’ai opposé la fierté du savant et le mouvement de la machine', 'Une citation|J’ai cité « sans bruit » ou « derrière lui »', 'L’effet|J’ai dit que le lecteur en sait plus que le savant']],
    ['ec', 'Un objet de ta chambre devient intelligent. Raconte en 8 lignes ce qui change, d’abord en bien, puis en mal.', null, 'Exemple : « Au début, ma lampe devinait mes envies. Elle baissait la lumière quand j’avais sommeil. Puis elle décida que je me couchais trop tard. Un soir, elle s’éteignit au milieu de mon livre. “C’est pour ton bien”, dit-elle. Je tirai la prise. La lumière resta allumée. »', 'Le mot « puis » peut marquer le changement.', ['Un avantage|Le début montre une aide', 'Un basculement|On voit le moment où tout change', 'Une fin|Ma dernière phrase fait réfléchir ou frissonner']]]);
  plus('interpreter', [
    [1, 'tx', banque('« … » Que ressent le personnage ?', ['De la peur', 'De la joie', 'De la colère', 'De l’ennui'], [
      ['Ses dents claquaient, et il n’osait plus se retourner.', 'De la peur', 'Claquer des dents et ne plus oser bouger sont des signes de peur.'],
      ['Elle dansait dans le couloir en serrant la lettre contre elle.', 'De la joie', 'Danser et serrer la lettre contre soi montrent la joie.'],
      ['Il serra les poings, et sa voix monta d’un coup.', 'De la colère', 'Les poings serrés et la voix qui monte montrent la colère.'],
      ['Pour la dixième fois, elle compta les carreaux du plafond.', 'De l’ennui', 'Compter les carreaux encore et encore montre qu’elle s’ennuie.']])],
    [1, 'tx', banque('« … » Quel est le point de vue ?', ['Omniscient', 'Interne', 'Externe'].concat('Il n’y a pas de narrateur'), [
      ['Paul mentait, et Marie, sans le dire, l’avait compris. Aucun des deux ne savait qu’un drame approchait.', 'Omniscient', 'Le narrateur connaît les pensées des deux personnages et même l’avenir.'],
      ['Un homme entra. Il posa une valise, regarda sa montre et ressortit.', 'Externe', 'On voit seulement des gestes, comme avec une caméra.'],
      ['Elle entendit un pas. Était-ce lui ? Elle n’osait pas y croire.', 'Interne', 'On suit les perceptions et les pensées d’un seul personnage.']])],
    [1, 'vo', banque('Quel champ lexical trouve-t-on dans « … » ?', ['La nuit', 'La mer', 'La guerre', 'La justice'], [
      ['obscurité, étoiles, sombre, lune', 'La nuit', 'Tous ces mots se rattachent à la nuit.'],
      ['vague, écume, marée, voile', 'La mer', 'Tous ces mots se rattachent à la mer.'],
      ['juge, procès, coupable, verdict', 'La justice', 'Tous ces mots se rattachent à un tribunal.'],
      ['obus, tranchée, soldat, assaut', 'La guerre', 'Tous ces mots se rattachent au combat.']])],
    [2, 'tx', '« Il n’avait plus que deux sous. Il les donna au mendiant. » Quelle qualité est montrée sans être nommée ?', 'La générosité', 'L’intelligence', 'La patience', 'La ruse', 'Il donne tout ce qui lui reste. Le lecteur déduit sa générosité de son geste.'],
    [2, 'tx', 'Une question demande : « Quelle image le texte donne-t-il de la ville ? » Que faut-il faire ?', 'Donner une impression et la prouver', 'Recopier la description en entier', 'Dessiner un plan de la ville', 'Donner son avis sur les grandes villes', 'On répond avec un adjectif précis, puis on cite des mots du texte et on explique.'],
    [2, 'tx', '« Le train siffla. Une fois. Deux fois. Puis plus rien. » Quel est l’effet de ces phrases très courtes ?', 'Elles créent une attente', 'Elles rendent le texte joyeux', 'Elles donnent des explications', 'Elles décrivent un paysage', 'Le rythme haché imite les coups de sifflet et tient le lecteur en suspens.'],
    [3, 'tx', '« Elle n’avait pas de toilettes, pas de bijoux, rien. » (Maupassant) Que veut dire « toilettes » ici ?', 'De belles tenues', 'Une salle de bains', 'Des produits de beauté', 'Des amis élégants', 'Au XIXᵉ siècle, une « toilette » est une tenue élégante. Le mot « bijoux » aide à comprendre.'],
    [3, 'ec', 'Quelle réponse contient une réponse, une citation et une explication ?', 'Il a peur : il « tremble », donc son corps le trahit.', 'Il a peur, car on le voit bien dans tout le texte.', '« Il tremble » : c’est écrit à la ligne 4 du texte.', 'Le personnage tremble parce qu’il a sûrement froid.', 'Les trois étapes sont là : « il a peur », « tremble », « son corps le trahit ».']]);
  plusE('interpreter', [
    ['vo', 'Comment appelle-t-on ce qui est sous-entendu, sans être dit directement ?', ['implicite', "l'implicite", 'un implicite', 'sous-entendu', 'un sous-entendu'], 'C’est l’implicite. Le lecteur le devine grâce aux indices.', 'C’est le contraire d’« explicite ».'],
    ['tx', '« La lettre resta trois jours sur la table, fermée. Il passait devant en détournant les yeux. » Que ressent le personnage ? Rédige une réponse en trois étapes.', null, 'Le personnage a peur de ce que contient la lettre. Il la laisse « fermée » pendant « trois jours » et passe « en détournant les yeux ». Il évite une nouvelle qu’il devine mauvaise.', 'Réponse, citation, explication.', ['La réponse|J’ai nommé un sentiment', 'La citation|J’ai cité des mots entre guillemets', 'L’explication|J’ai dit pourquoi ces mots montrent ce sentiment']],
    ['tx', 'Réécris cette phrase pour montrer la fatigue sans utiliser ce mot : « Il était très fatigué en rentrant. »', null, 'Exemple : « Il laissa tomber son sac dans l’entrée, s’assit sur la première marche et ferma les yeux sans ôter son manteau. »', 'Que fait une personne épuisée ? Montre ses gestes.', ['Des gestes précis|J’ai montré au moins deux actions', 'Le mot absent|Je n’ai pas écrit « fatigué » ni « fatigue »', 'Le sens clair|Un lecteur devine la fatigue']]]);
  plus('image', [
    [1, 'im', banque('… Quel est ce cadrage ou cet angle ?', ['Un gros plan', 'Un plan d’ensemble', 'Une plongée', 'Une contre-plongée'], [
      ['On voit seulement les yeux d’une femme.', 'Un gros plan', 'Le gros plan montre un visage ou un détail.'],
      ['On voit toute la vallée, et des personnages minuscules.', 'Un plan d’ensemble', 'Le plan d’ensemble montre un vaste décor.'],
      ['La scène est vue d’en haut, depuis un balcon.', 'Une plongée', 'En plongée, le regard descend vers le sujet.'],
      ['Une statue est photographiée depuis le sol.', 'Une contre-plongée', 'En contre-plongée, le regard monte vers le sujet, qui paraît plus grand.']])],
    [1, 'im', banque('De quelle nature est cette œuvre : … ?', ['Une peinture', 'Une photographie', 'Une sculpture', 'Une affiche'], [
      ['une huile sur toile de 1830', 'Une peinture', '« Huile sur toile » désigne une technique de peinture.'],
      ['un buste en marbre', 'Une sculpture', 'Un buste est une sculpture en volume.'],
      ['une image collée dans la rue, avec un slogan', 'Une affiche', 'Une affiche associe souvent une image et un texte court.']])],
    [1, 'vo', 'Quelles couleurs appelle-t-on « couleurs chaudes » ?', 'Le rouge, l’orange et le jaune', 'Le bleu, le vert et le violet', 'Le noir, le blanc et le gris', 'Toutes les couleurs très claires', 'Les couleurs chaudes évoquent le feu et le soleil. Les couleurs froides évoquent l’eau et l’ombre.'],
    [2, 'im', 'Dans un tableau, tous les personnages regardent vers la gauche, hors du cadre. Que ressent le spectateur ?', 'La curiosité : que se passe-t-il là ?', 'L’ennui : il n’y a rien à voir', 'La certitude : tout est expliqué', 'La colère : le tableau est raté', 'Le hors-champ, ce qui n’est pas montré, pousse le spectateur à imaginer.'],
    [2, 'im', 'Une affiche montre un arbre dont les branches sont des mains. Quel est le procédé ?', 'Une métaphore visuelle', 'Une photographie réaliste', 'Un gros plan sur un visage', 'Une légende explicative', 'L’image fusionne deux éléments pour créer un sens : par exemple, la nature demande de l’aide.'],
    [2, 'im', 'Un tableau place une petite barque sous une immense vague. Que suggère cette composition ?', 'La fragilité des hommes face à la nature', 'La victoire facile des marins', 'Le calme d’une journée d’été', 'La richesse d’un port de commerce', 'La différence de taille montre que les hommes sont en danger.'],
    [3, 'im', 'Un texte dit que le héros est « fier et droit ». L’image le montre courbé, dans l’ombre. Comment décrire leur rapport ?', 'L’image contredit le texte', 'L’image répète le texte', 'L’image n’a pas de lien avec le texte', 'L’image est plus ancienne que le texte', 'L’attitude et la lumière donnent une autre idée du héros. Il faut citer les deux pour le montrer.'],
    [3, 'ec', 'Quelle phrase compare correctement un texte et une image ?', 'Le texte dit « seul », et l’image l’isole dans un coin.', 'Le texte est long, alors que l’image est très petite.', 'Le texte est intéressant, et l’image est jolie aussi.', 'L’image montre un homme, et il y a un homme.', 'Elle cite un mot du texte et décrit un détail précis de l’image.']]);
  plusE('image', [
    ['vo', 'Comment appelle-t-on une prise de vue faite d’en haut ?', ['plongée', 'une plongée', 'la plongée', 'plongee', 'en plongée'], 'C’est une plongée. Elle rend souvent le sujet petit ou fragile.', 'Pense à un plongeur qui regarde vers le bas.'],
    ['im', 'Une photographie en noir et blanc montre un enfant seul sur un très grand quai de gare, vu de loin. Décris l’effet de deux choix du photographe.', null, 'Le plan d’ensemble rend l’enfant minuscule et montre sa solitude. Le noir et blanc donne une impression de tristesse ou de souvenir ancien.', 'Pense au cadrage, puis aux couleurs.', ['Le cadrage|J’ai parlé de la distance ou de la taille de l’enfant', 'La couleur|J’ai parlé du noir et blanc', 'Les effets|J’ai donné un sentiment pour chaque choix']],
    ['im', 'Tu dois illustrer la phrase « La ville ne dort jamais ». Décris l’image que tu choisirais : cadrage, lumière, personnages.', null, 'Exemple : « Une vue en plongée d’un grand carrefour, la nuit. Les phares des voitures dessinent des lignes jaunes et rouges. Aux fenêtres, des lampes sont encore allumées. Les passants sont flous, comme s’ils ne s’arrêtaient jamais. »', 'Comment montrer le mouvement et la nuit ?', ['Le cadrage|J’ai choisi un angle ou un plan', 'La lumière|J’ai décrit les couleurs ou les lampes', 'Le lien avec la phrase|Mon image montre que la ville ne dort pas']]]);
  plus('classes', [
    [1, 'gr', banque('Quelle est la classe du mot en gras : « … » ?', ['Nom', 'Adjectif', 'Adverbe', 'Préposition'], [
      ['Il parle **lentement**.', 'Adverbe', '« Lentement » est invariable et modifie le verbe « parle ».'],
      ['Elle part **sans** son frère.', 'Préposition', '« Sans » est invariable et introduit un complément.'],
      ['Une **étrange** lumière brillait.', 'Adjectif', '« Étrange » qualifie le nom « lumière ».'],
      ['Sa **gentillesse** nous touche.', 'Nom', 'Le déterminant « sa » précède un nom.'],
      ['Nous marchons **vers** le port.', 'Préposition', '« Vers » introduit le complément « le port ».'],
      ['Ils viennent **souvent** ici.', 'Adverbe', '« Souvent » est invariable et précise le verbe.']])],
    [1, 'gr', banque('Quelle est la fonction du groupe en gras : « … » ?', ['Sujet', 'COD', 'COI', 'Attribut du sujet'], [
      ['Les enfants mangent **une tarte**.', 'COD', 'Ils mangent quoi ? Une tarte. On peut dire « ils la mangent ».'],
      ['Elle téléphone **à sa cousine**.', 'COI', '« Téléphoner à quelqu’un » : le complément est introduit par « à ».'],
      ['Ce chemin paraît **dangereux**.', 'Attribut du sujet', '« Paraître » est un verbe d’état : « dangereux » qualifie « ce chemin ».'],
      ['Au loin sonnait **une cloche**.', 'Sujet', 'C’est « une cloche » qui sonnait. Le sujet est placé après le verbe.'],
      ['Le jury a choisi **ton dessin**.', 'COD', 'Le jury a choisi quoi ? Ton dessin.'],
      ['Mon oncle est devenu **pompier**.', 'Attribut du sujet', '« Devenir » est un verbe d’état.'],
      ['Tu te souviens **de ce voyage**.', 'COI', '« Se souvenir de » : le complément est introduit par « de ».']])],
    [1, 'gr', banque('Quel complément circonstanciel trouve-t-on dans « … » ?', ['De lieu', 'De temps', 'De manière', 'De cause'], [
      ['Il dort **dans le jardin**.', 'De lieu', 'Il dort où ? Dans le jardin.'],
      ['Elle a répondu **avec douceur**.', 'De manière', 'Elle a répondu comment ? Avec douceur.'],
      ['Nous partirons **avant midi**.', 'De temps', 'Nous partirons quand ? Avant midi.'],
      ['Il tremblait **de froid**.', 'De cause', 'Il tremblait pourquoi ? À cause du froid.']])],
    [2, 'gr', banque('Dans « … », le mot « la », « le » ou « les » en gras est…', ['un déterminant', 'un pronom personnel', 'un adverbe', 'une préposition'], [
      ['Je **la** connais bien.', 'un pronom personnel', 'Il remplace un nom et se place devant le verbe.'],
      ['**La** porte grince.', 'un déterminant', 'Il introduit le nom « porte ».'],
      ['Tu **les** attends encore ?', 'un pronom personnel', 'Il remplace un nom pluriel et est COD du verbe.'],
      ['**Le** soir tombe.', 'un déterminant', 'Il introduit le nom « soir ».']])],
    [2, 'gr', banque('Quelle est la fonction de l’adjectif en gras : « … » ?', ['Épithète', 'Attribut du sujet', 'Épithète détachée', 'Complément du nom'], [
      ['Une **vieille** barque flottait.', 'Épithète', '« Vieille » est placé à côté du nom, sans verbe ni virgule.'],
      ['La mer était **calme**.', 'Attribut du sujet', '« Calme » est relié au sujet par « était ».'],
      ['**Furieuse**, Lina sortit.', 'Épithète détachée', 'Une virgule sépare « furieuse » du nom « Lina ».']])],
    [2, 'gr', 'Dans « Il a acheté un gâteau **au chocolat** », quelle est la fonction du groupe en gras ?', 'Complément du nom', 'Complément d’objet indirect', 'Complément circonstanciel', 'Attribut du sujet', '« Au chocolat » complète le nom « gâteau ». On ne peut pas le rattacher au verbe.'],
    [3, 'gr', 'Dans « **Que** veux-tu ? » et « Je crois **que** tu as raison », le mot « que » est…', 'un pronom, puis une conjonction', 'une conjonction, puis un pronom', 'deux fois un pronom relatif', 'deux fois une conjonction', 'Dans la question, « que » remplace la chose voulue. Dans la seconde phrase, il relie deux propositions.'],
    [3, 'gr', banque('« … » Quel est le sujet du verbe en gras ?', ['le vent', 'les feuilles', 'il', 'personne'], [
      ['Les feuilles que le vent **emporte** sont rousses.', 'le vent', 'C’est le vent qui emporte les feuilles.'],
      ['Les feuilles que le vent emporte **sont** rousses.', 'les feuilles', 'Ce sont les feuilles qui sont rousses.'],
      ['Dans la rue, quand vient le vent, **volent** les feuilles.', 'les feuilles', 'Le sujet est inversé : ce sont les feuilles qui volent.']])]]);
  plusE('classes', [
    ['gr', 'Dans « Mon voisin offre des fleurs à sa mère », quel groupe est COD ? Écris-le.', ['des fleurs', 'fleurs'], 'Il offre quoi ? « Des fleurs ». « À sa mère » est COI.', 'Pose la question « quoi ? » après le verbe.'],
    ['gr', 'Dans « Très tôt, le boulanger ouvre joyeusement sa boutique », relève l’adverbe qui se termine par « -ment ».', ['joyeusement'], '« Joyeusement » est un adverbe de manière, formé sur « joyeuse ».', 'Il dit comment le boulanger ouvre.'],
    ['gr', 'Analyse la phrase « Hier soir, ma sœur semblait inquiète. » : donne la fonction de chaque groupe.', null, '« Hier soir » : complément circonstanciel de temps. « Ma sœur » : sujet du verbe « semblait ». « Inquiète » : attribut du sujet « ma sœur ».', 'Quel type de verbe est « sembler » ?', ['Le temps|J’ai trouvé le complément circonstanciel de temps', 'Le sujet|J’ai trouvé « ma sœur »', 'L’attribut|J’ai dit que « inquiète » est attribut du sujet']]]);
  plus('phrase', [
    [1, 'gr', banque('Combien de propositions y a-t-il dans « … » ?', ['Une', 'Deux', 'Trois', 'Quatre'], [
      ['Le chat noir de la voisine dort sur le mur.', 'Une', 'Un seul verbe conjugué : « dort ».'],
      ['Il ferma la porte et descendit l’escalier.', 'Deux', 'Deux verbes conjugués : « ferma », « descendit ».'],
      ['Quand je lis, j’oublie l’heure et je souris.', 'Trois', 'Trois verbes conjugués : « lis », « oublie », « souris ».'],
      ['Je sais que tu dis la vérité.', 'Deux', 'Deux verbes conjugués : « sais », « dis ».']])],
    [1, 'gr', banque('Comment les propositions sont-elles reliées dans « … » ?', ['Par coordination', 'Par juxtaposition', 'Par subordination', 'Elles ne sont pas reliées'], [
      ['Il neige, les écoles ferment.', 'Par juxtaposition', 'Une virgule sépare les deux propositions, sans mot de liaison.'],
      ['Il neige, donc les écoles ferment.', 'Par coordination', '« Donc » est une conjonction de coordination.'],
      ['Les écoles ferment parce qu’il neige.', 'Par subordination', '« Parce que » est une conjonction de subordination.'],
      ['Je l’appelle, mais elle ne répond pas.', 'Par coordination', '« Mais » est une conjonction de coordination.']])],
    [1, 'gr', banque('Quel est le type de la phrase « … » ?', ['Déclarative', 'Interrogative', 'Injonctive', 'Aucun de ces types'], [
      ['Range tes affaires.', 'Injonctive', 'Elle donne un ordre, avec l’impératif.'],
      ['Où as-tu rangé tes affaires ?', 'Interrogative', 'Elle pose une question.'],
      ['Tes affaires sont rangées.', 'Déclarative', 'Elle donne une information.'],
      ['Ne pas marcher sur la pelouse.', 'Injonctive', 'L’infinitif peut aussi donner un ordre.']])],
    [2, 'gr', banque('« … » Qu’exprime la subordonnée ?', ['Le temps', 'La cause', 'Le but', 'La conséquence'], [
      ['Il se tait parce qu’il est timide.', 'La cause', '« Parce que » introduit une cause.'],
      ['Dès que la cloche sonna, ils sortirent.', 'Le temps', '« Dès que » situe l’action dans le temps.'],
      ['Elle parle bas afin que le bébé dorme.', 'Le but', '« Afin que » introduit un but, avec le subjonctif.'],
      ['Il a tant couru qu’il est épuisé.', 'La conséquence', '« Tant… que » introduit une conséquence.'],
      ['Puisque tu insistes, je viendrai.', 'La cause', '« Puisque » introduit une cause déjà connue.'],
      ['Je lisais pendant qu’il dormait.', 'Le temps', '« Pendant que » exprime deux actions en même temps.']])],
    [2, 'gr', banque('Quel pronom relatif complète « … » ?', ['qui', 'que', 'dont', 'où'], [
      ['Le film … nous avons vu était drôle.'.replace('…', '___'), 'que', '« Que » est COD du verbe « avons vu ».'],
      ['La fille ___ chante est ma cousine.', 'qui', '« Qui » est sujet du verbe « chante ».'],
      ['Voilà le livre ___ j’ai besoin.', 'dont', 'On dit « avoir besoin de » : il faut « dont ».'],
      ['Le jour ___ tu es né, il neigeait.', 'où', '« Où » peut remplacer un complément de temps.']])],
    [2, 'gr', 'Quelle phrase contient une subordonnée relative ?', 'J’aime la robe que tu portes.', 'Je crois que tu portes une robe.', 'Je veux que tu portes ta robe.', 'Je sais que cette robe te plaît.', '« Que tu portes » complète le nom « robe ». Dans les autres phrases, la subordonnée complète un verbe.'],
    [3, 'gr', 'Quelle est la fonction de « que » dans « La chanson que tu écoutes est ancienne » ?', 'COD de « écoutes »', 'Sujet de « écoutes »', 'Sujet de « est »', 'Attribut de « chanson »', 'Tu écoutes quoi ? « Que », qui remplace « la chanson ».'],
    [3, 'gr', 'Transforme « Malgré la pluie, il sort » avec une subordonnée de concession.', 'Bien qu’il pleuve, il sort.', 'Parce qu’il pleut, il sort.', 'Quand il pleut, il sort.', 'S’il pleut, il sort.', '« Bien que » exprime la concession et se construit avec le subjonctif : « pleuve ».']]);
  plusE('phrase', [
    ['gr', 'Dans « Le chien que j’ai recueilli s’appelle Oscar », quel est l’antécédent de « que » ?', ['le chien', 'chien'], '« Que » remplace « le chien ».', 'Quel nom le pronom remplace-t-il ?'],
    ['gr', 'Combien de verbes conjugués y a-t-il dans « Elle attend que la pluie cesse pour sortir » ?', ['2', 'deux'], '« Attend » et « cesse » sont conjugués. « Sortir » est à l’infinitif.', 'Un infinitif n’est pas conjugué.'],
    ['gr', 'Réunis en une seule phrase, avec un pronom relatif : « J’ai lu un roman. Ce roman raconte un voyage. »', null, '« J’ai lu un roman qui raconte un voyage. »', '« Ce roman » est sujet du second verbe : quel pronom relatif est sujet ?', ['Le pronom|J’ai utilisé « qui »', 'La répétition|J’ai supprimé « ce roman »', 'La phrase|Il n’y a qu’une majuscule et qu’un point']]]);
  plus('paroles', [
    [1, 'gr', banque('« … » Quel est le type de discours ?', ['Direct', 'Indirect', 'Indirect libre', 'Il n’y a pas de paroles rapportées'], [
      ['Elle s’écria : « Quel orage ! »', 'Direct', 'Les paroles exactes sont entre guillemets.'],
      ['Elle s’écria que l’orage était violent.', 'Indirect', 'Les paroles sont dans une subordonnée introduite par « que ».'],
      ['Il regardait la mer. Partirait-il enfin ? Oui, demain, c’était sûr.', 'Indirect libre', 'On entend la pensée du personnage sans verbe de parole ni guillemets.'],
      ['Il demande si le train est parti.', 'Indirect', 'La question est dans une subordonnée introduite par « si ».']])],
    [1, 'gr', formes([
      ['Il dit : « J’ai froid. » Au discours indirect, au présent :', 'Il dit qu’il a froid.', ['Il dit que j’ai froid.', 'Il dit qu’il avait froid.', 'Il dit s’il a froid.'], '« Je » devient « il ». Le verbe « dit » est au présent, donc le temps ne change pas.'],
      ['Elle dit : « Je pars. » Au discours indirect, au présent :', 'Elle dit qu’elle part.', ['Elle dit que je pars.', 'Elle dit qu’elle partait.', 'Elle dit de partir.'], '« Je » devient « elle ». Le verbe « dit » est au présent, donc le temps ne change pas.']])],
    [1, 'gr', banque('Dans un récit au passé, que devient « … » au discours indirect ?', ['ce jour-là', 'le lendemain', 'la veille', 'là'], [
      ['aujourd’hui', 'ce jour-là', '« Aujourd’hui » devient « ce jour-là ».'], ['demain', 'le lendemain', '« Demain » devient « le lendemain ».'], ['hier', 'la veille', '« Hier » devient « la veille ».'], ['ici', 'là', '« Ici » devient « là ».']])],
    [2, 'gr', formes([
      ['Il affirma : « Je sais nager. » Au discours indirect :', 'Il affirma qu’il savait nager.', ['Il affirma qu’il sait nager.', 'Il affirma que je savais nager.', 'Il affirma qu’il saura nager.'], 'Après un verbe au passé, le présent devient l’imparfait.'],
      ['Elle promit : « Je t’écrirai. » Au discours indirect :', 'Elle promit qu’elle lui écrirait.', ['Elle promit qu’elle lui écrira.', 'Elle promit que je t’écrirai.', 'Elle promit qu’elle lui écrivait.'], 'Après un verbe au passé, le futur devient le conditionnel.'],
      ['Il avoua : « J’ai menti. » Au discours indirect :', 'Il avoua qu’il avait menti.', ['Il avoua qu’il a menti.', 'Il avoua que j’avais menti.', 'Il avoua qu’il mentirait.'], 'Après un verbe au passé, le passé composé devient le plus-que-parfait.']])],
    [2, 'or', formes([
      ['Quelle phrase est bien ponctuée ?', '« Viens », dit-elle.', ['« Viens, dit-elle ».', 'Viens, « dit-elle ».', '« Viens » Dit-elle.'], 'Les guillemets se ferment après les paroles. L’incise suit, avec une minuscule.'],
      ['Quelle phrase est bien ponctuée ?', 'Il demanda : « Qui est là ? »', ['Il demanda « Qui est là » ?', 'Il demanda, « Qui est là ? »', 'Il demanda : « Qui est là » ?'], 'Deux points, guillemets, majuscule. Le point d’interrogation est à l’intérieur.']])],
    [2, 'gr', formes([
      ['« Quand partez-vous ? » nous demanda-t-il. Au discours indirect :', 'Il nous demanda quand nous partions.', ['Il nous demanda quand partions-nous.', 'Il nous demanda quand vous partez.', 'Il nous demanda si quand nous partions.'], 'L’inversion disparaît et « vous » devient « nous ».'],
      ['« As-tu faim ? » me demanda-t-elle. Au discours indirect :', 'Elle me demanda si j’avais faim.', ['Elle me demanda si tu avais faim.', 'Elle me demanda que j’avais faim.', 'Elle me demanda si j’ai faim.'], 'Une question à laquelle on répond par oui ou non est introduite par « si ».']])],
    [3, 'gr', 'Quel verbe introducteur montre le mieux une parole dite à contrecœur ?', 'marmonna', 'annonça', 'proclama', 'expliqua', '« Marmonner », c’est parler entre ses dents. Le choix du verbe donne le ton.'],
    [3, 'gr', '« Il avait raison, il en était certain. On verrait bien ! » À qui appartient l’exclamation « On verrait bien ! » ?', 'Au personnage, dans ses pensées', 'Au lecteur, qui donne son avis', 'À l’auteur, qui parle de sa vie', 'À un autre personnage, qui répond', 'C’est du discours indirect libre : la pensée du personnage se glisse dans le récit.']]);
  plusE('paroles', [
    ['gr', 'Complète au discours indirect : Elle a dit : « Je suis prête. » Elle a dit qu’elle … prête. (un seul mot)', ['était', 'etait'], 'Après « a dit », le présent « suis » devient l’imparfait « était ».', 'Le verbe principal est au passé. Quel temps remplace le présent ?'],
    ['gr', 'Complète : « Viendras-tu demain ? » demanda-t-il. Il demanda si je viendrais le … (un seul mot)', ['lendemain'], '« Demain » devient « le lendemain » dans un récit au passé.', 'Quel mot remplace « demain » dans un récit au passé ?'],
    ['gr', 'Mets au discours direct : Le gardien nous ordonna de sortir et ajouta qu’il fermait la grille.', null, 'Le gardien nous ordonna : « Sortez ! » Puis il ajouta : « Je ferme la grille. »', 'Un ordre se met à l’impératif. Qui dit « je » ?', ['L’impératif|J’ai écrit « Sortez »', 'La personne|J’ai écrit « je ferme »', 'La ponctuation|J’ai mis deux points et des guillemets']]]);
  plus('passif', [
    [1, 'gr', banque('« … » La phrase est-elle à la voix active ou passive ?', ['Active, au présent', 'Passive, au présent', 'Active, au passé composé', 'Passive, au passé composé'], [
      ['Le mur est peint par un artiste.', 'Passive, au présent', '« Est peint » : être au présent + participe passé. Le mur subit l’action.'],
      ['Un artiste peint le mur.', 'Active, au présent', 'L’artiste fait l’action.'],
      ['Le mur a été peint par un artiste.', 'Passive, au passé composé', '« A été peint » : être au passé composé + participe passé.'],
      ['Un artiste a peint le mur.', 'Active, au passé composé', 'L’artiste fait l’action, au passé composé.'],
      ['Ma tante est partie tôt.', 'Active, au passé composé', '« Partir » se conjugue avec « être », mais ma tante fait l’action.']])],
    [1, 'gr', formes([
      ['Mets au passif : « Le vent pousse la barque. »', 'La barque est poussée par le vent.', ['La barque a été poussée par le vent.', 'La barque pousse le vent.', 'Le vent est poussé par la barque.'], 'Le COD devient sujet, et « être » se met au présent comme le verbe de départ.'],
      ['Mets au passif : « Le maire inaugurera le stade. »', 'Le stade sera inauguré par le maire.', ['Le stade est inauguré par le maire.', 'Le stade serait inauguré par le maire.', 'Le maire sera inauguré par le stade.'], 'Le verbe est au futur, donc « être » se met au futur.'],
      ['Mets au passif : « Un orage détruisit la récolte. »', 'La récolte fut détruite par un orage.', ['La récolte était détruite par un orage.', 'La récolte fut détruit par un orage.', 'La récolte a détruit un orage.'], '« Être » se met au passé simple, et « détruite » s’accorde avec « récolte ».']])],
    [1, 'gr', banque('Quel est le complément d’agent dans « … » ?', ['par les abeilles', 'au printemps', 'les fleurs', 'dans le jardin'], [
      ['Au printemps, les fleurs sont butinées par les abeilles dans le jardin.', 'par les abeilles', 'Il indique qui fait l’action. « Au printemps » et « dans le jardin » sont circonstanciels.']])],
    [2, 'gr', formes([
      ['Mets à l’actif : « Le bijou a été trouvé par un enfant. »', 'Un enfant a trouvé le bijou.', ['Un enfant trouve le bijou.', 'Un enfant avait trouvé le bijou.', 'Le bijou a trouvé un enfant.'], 'Le complément d’agent devient sujet. On garde le passé composé.'],
      ['Mets à l’actif : « La salle sera décorée par les élèves. »', 'Les élèves décoreront la salle.', ['Les élèves décorent la salle.', 'Les élèves décoreraient la salle.', 'La salle décorera les élèves.'], 'Le complément d’agent devient sujet. On garde le futur.']])],
    [2, 'or', banque('Complète : « … »', ['élu', 'élue', 'élus', 'élues'], [
      ['Deux déléguées ont été ___ hier.', 'élues', 'Avec « être », le participe s’accorde avec le sujet « deux déléguées ».'],
      ['Mon frère a été ___ délégué.', 'élu', 'Le sujet « mon frère » est masculin singulier.'],
      ['Ces deux garçons ont été ___ ensemble.', 'élus', 'Le sujet est masculin pluriel.'],
      ['Une présidente a été ___ au premier tour.', 'élue', 'Le sujet est féminin singulier.']])],
    [2, 'gr', 'Pourquoi ne peut-on pas mettre « Il parle à son voisin » au passif ?', 'Le verbe n’a pas de COD', 'Le verbe est au présent', 'Le sujet est un pronom', 'La phrase est trop courte', 'Au passif, c’est le COD qui devient sujet. Ici, « à son voisin » est un COI.'],
    [3, 'gr', '« La montagne était couverte de neige. » Quel mot introduit ici le complément d’agent ?', 'de', 'par', 'la', 'était', 'Après certains verbes, comme « couvrir » ou « aimer », le complément d’agent est introduit par « de ».'],
    [3, 'tx', 'Pour mettre la victime en valeur, quel titre un journal choisira-t-il ?', 'Une cycliste renversée par une voiture', 'Une voiture renverse quelqu’un en ville', 'Accident de voiture au centre-ville', 'Le conducteur a roulé trop vite', 'Le passif place la victime en tête de phrase : c’est elle qu’on voit d’abord.']]);
  plusE('passif', [
    ['or', 'Complète au passif : « La porte a été … par le gardien. » (verbe ouvrir)', ['ouverte'], 'Avec « être », le participe s’accorde avec « la porte » : ouverte.', 'Le participe passé s’accorde avec le sujet.'],
    ['gr', 'Dans « Cette chanson est connue de tous », relève le complément d’agent.', ['de tous'], '« De tous » : ce sont tous les gens qui connaissent la chanson.', 'Qui fait l’action de connaître ?'],
    ['gr', 'Mets à la voix passive : « Les bénévoles nettoieront la plage. » Explique ce qui change.', null, '« La plage sera nettoyée par les bénévoles. » Le COD devient sujet, le sujet devient complément d’agent, « être » est au futur, et le participe s’accorde avec « la plage ».', 'Garde le même temps pour « être ».', ['Le temps|J’ai écrit « sera »', 'L’accord|J’ai écrit « nettoyée »', 'Le complément d’agent|J’ai écrit « par les bénévoles »', 'L’explication|J’ai dit ce que devient chaque groupe']]]);
  plus('vocab', [
    [1, 'vo', banque('Quel est le sens du préfixe dans « … » ?', ['Le contraire', 'Avant', 'De nouveau', 'Entre'], [
      ['impossible', 'Le contraire', '« Im- » donne le contraire de « possible ».'], ['préhistoire', 'Avant', '« Pré- » veut dire « avant ».'], ['refaire', 'De nouveau', '« Re- » indique que l’on fait encore une fois.'], ['international', 'Entre', '« Inter- » veut dire « entre » : entre les nations.'], ['malheureux', 'Le contraire', '« Mal- » donne ici le contraire de « heureux ».'], ['prénom', 'Avant', 'Le prénom se place avant le nom.']])],
    [1, 'vo', formes([
      ['Quel mot est un synonyme de « joyeux » ?', 'gai', ['morose', 'calme', 'joufflu'], '« Gai » et « joyeux » ont un sens très proche.'],
      ['Quel mot est un synonyme de « effrayant » ?', 'terrifiant', ['effréné', 'rassurant', 'bruyant'], '« Terrifiant » est même un peu plus fort que « effrayant ».'],
      ['Quel mot est un synonyme de « bâtir » ?', 'construire', ['battre', 'démolir', 'habiter'], '« Bâtir » et « construire » ont le même sens.'],
      ['Quel mot est un synonyme de « fatigué » ?', 'las', ['vif', 'triste', 'fade'], '« Las », au féminin « lasse », veut dire fatigué.']])],
    [1, 'vo', formes([
      ['Quel est l’antonyme de « généreux » ?', 'avare', ['riche', 'aimable', 'génial'], 'Une personne avare ne veut rien donner.'],
      ['Quel est l’antonyme de « modeste » ?', 'prétentieux', ['timide', 'pauvre', 'discret'], 'Une personne prétentieuse se croit supérieure.'],
      ['Quel est l’antonyme de « accepter » ?', 'refuser', ['recevoir', 'accueillir', 'demander'], 'Refuser, c’est dire non.'],
      ['Quel est l’antonyme de « rare » ?', 'fréquent', ['précieux', 'étrange', 'unique'], 'Ce qui est fréquent arrive souvent.']])],
    [2, 'vo', formes([
      ['Quel mot n’est pas de la famille de « dent » ?', 'accident', ['dentiste', 'édenté', 'dentifrice'], '« Accident » se termine par « -dent », mais son sens n’a pas de lien.'],
      ['Quel mot n’est pas de la famille de « mer » ?', 'merveille', ['marin', 'maritime', 'marée'], '« Merveille » n’a pas de lien avec la mer.'],
      ['Quel mot n’est pas de la famille de « chant » ?', 'champêtre', ['chanteur', 'chanson', 'chantonner'], '« Champêtre » vient de « champ ».']])],
    [2, 'vo', banque('« … » Quelle différence le mot en gras apporte-t-il ?', ['Il est péjoratif', 'Il est mélioratif', 'Il est neutre', 'Il est technique'], [
      ['Un **chauffard** m’a dépassé.', 'Il est péjoratif', 'Le suffixe « -ard » est dévalorisant. Le mot neutre est « conducteur ».'],
      ['Il habite un **taudis**.', 'Il est péjoratif', 'Un taudis est un logement misérable.'],
      ['Elle porte une robe **somptueuse**.', 'Il est mélioratif', '« Somptueuse » valorise la robe.'],
      ['Il conduit une **voiture**.', 'Il est neutre', '« Voiture » ne porte pas de jugement.']])],
    [2, 'vo', formes([
      ['Que veut dire « -vore » dans « carnivore » ?', 'Qui mange', ['Qui aime', 'Qui tue', 'Qui court'], 'Carnivore : qui mange de la viande. Herbivore : qui mange de l’herbe.'],
      ['Que veut dire « -logie » dans « géologie » ?', 'La science de', ['La peur de', 'La maladie de', 'La forme de'], 'La géologie est la science de la Terre.'],
      ['Que veut dire « poly- » dans « polygone » ?', 'Plusieurs', ['Petit', 'Égal', 'Ancien'], 'Un polygone a plusieurs angles.'],
      ['Que veut dire « chrono- » dans « chronomètre » ?', 'Le temps', ['La vitesse', 'La couleur', 'La distance'], 'Un chronomètre mesure le temps.']])],
    [3, 'vo', banque('Dans « … », quel est le sens du verbe « prendre » ?', ['Attraper', 'Voler', 'Utiliser', 'Devenir solide'], [
      ['Le béton a pris en une nuit.', 'Devenir solide', 'Le béton durcit : on dit qu’il « prend ».'],
      ['On m’a pris mon téléphone dans le bus.', 'Voler', 'Le contexte montre qu’il s’agit d’un vol.'],
      ['Je prends le train tous les jours.', 'Utiliser', 'Prendre le train, c’est l’utiliser pour se déplacer.'],
      ['Le gardien a pris le ballon au vol.', 'Attraper', 'Le gardien saisit le ballon.']])],
    [3, 'vo', formes([
      ['Quel mot est le plus fort ?', 'terrorisé', ['inquiet', 'craintif', 'apeuré'], 'Du moins fort au plus fort : inquiet, craintif, apeuré, terrorisé.'],
      ['Quel mot est le plus fort ?', 'furieux', ['agacé', 'contrarié', 'fâché'], 'Du moins fort au plus fort : contrarié, agacé, fâché, furieux.'],
      ['Quel mot est le plus fort ?', 'glacial', ['frais', 'froid', 'tiède'], 'Du plus doux au plus froid : tiède, frais, froid, glacial.']])]]);
  plusE('vocab', [
    ['vo', 'Forme un nom à partir de l’adjectif « beau ».', ['beauté', 'la beauté', 'beaute'], 'Beau, belle : beauté. Le suffixe « -té » forme un nom.', 'Le nom se termine par « -té ».'],
    ['vo', 'Quel verbe, avec un préfixe, est le contraire de « coller » ?', ['décoller', 'decoller'], '« Dé- » indique l’action contraire.', 'Cherche un préfixe qui veut dire « défaire ».'],
    ['vo', 'Dans « Il est tombé dans les pommes » et « Il a cueilli des pommes », explique la différence d’emploi du mot « pommes ».', null, 'Dans la première phrase, l’expression est figurée : « tomber dans les pommes » veut dire s’évanouir. Dans la seconde, « pommes » a son sens propre : le fruit.', 'Dans une seule phrase, on parle vraiment de fruits.', ['Le sens figuré|J’ai expliqué l’expression', 'Le sens propre|J’ai parlé du fruit', 'Le vocabulaire|J’ai écrit « figuré » et « propre »']]]);
  plus('accords', [
    [1, 'or', banque('« … » Quelle forme convient ?', ['parle', 'parles', 'parlent', 'parlez'], [
      ['Tu ___ trop vite.', 'parles', 'Avec « tu », le verbe prend un « s ».'], ['Les voisins ___ fort.', 'parlent', 'Le sujet est pluriel : -ent.'], ['Le chef des ouvriers ___ peu.', 'parle', 'Le sujet est « le chef », au singulier.'], ['Vous ___ bien anglais.', 'parlez', 'Avec « vous » : -ez.'], ['Chacun ___ à son tour.', 'parle', '« Chacun » est singulier.'], ['Ma sœur et mon frère ___ peu.', 'parlent', 'Deux sujets au singulier valent un pluriel.']])],
    [1, 'or', banque('Complète : « … »', ['a', 'à', 'as', 'ah'], [
      ['Elle ___ fini son repas.', 'a', 'On peut dire « elle avait fini » : c’est le verbe avoir, sans accent.'], ['Il va ___ la piscine.', 'à', 'On ne peut pas dire « il va avait » : c’est la préposition, avec un accent.'], ['Tu ___ raison.', 'as', 'Verbe avoir avec « tu » : « as ».'], ['Une machine ___ laver.', 'à', 'C’est la préposition « à ».']])],
    [1, 'or', banque('Complète : « … »', ['ces', 'ses', 'c’est', 's’est'], [
      ['Il a oublié ___ propres clés.', 'ses', 'Ce sont les clés à lui : possessif.'], ['Regarde ___ nuages, là-bas !', 'ces', 'On montre les nuages : démonstratif.'], ['Elle ___ trompée.', 's’est', 'Verbe « se tromper » : je me suis trompée, elle s’est trompée.'], ['Attention, ___ chaud !', 'c’est', 'On peut dire « cela est chaud ».']])],
    [2, 'or', banque('Complète : « … »', ['leur', 'leurs', 'l’heure', 'leurre'], [
      ['Je ___ ai tout dit.', 'leur', 'Devant un verbe, « leur » est un pronom invariable.'], ['Ils ont rangé ___ vélos.', 'leurs', 'Plusieurs vélos : le déterminant prend un « s ».'], ['Ils aiment ___ maison.', 'leur', 'Une seule maison : pas de « s ».'], ['Il est ___ de partir.', 'l’heure', 'Il s’agit du moment : l’heure.']])],
    [2, 'or', formes([
      ['Quel groupe est bien accordé ?', 'des yeux verts', ['des yeux vert', 'des yeux vertes', 'des œils verts'], '« Verts » s’accorde avec « yeux », masculin pluriel.'],
      ['Quel groupe est bien accordé ?', 'des chaussettes orange', ['des chaussettes oranges', 'des chaussette oranges', 'des chaussettes orangent'], '« Orange » est un nom de fruit utilisé comme couleur : il reste invariable.'],
      ['Quel groupe est bien accordé ?', 'une robe bleu foncé', ['une robe bleue foncée', 'une robe bleue foncé', 'une robe bleu foncée'], 'Un adjectif de couleur composé de deux mots reste invariable.'],
      ['Quel groupe est bien accordé ?', 'des histoires nouvelles', ['des histoires nouveaux', 'des histoires nouvelle', 'des histoires nouveau'], 'Féminin pluriel de « nouveau » : nouvelles.']])],
    [2, 'or', banque('« … » Quelle forme convient ?', ['tout', 'tous', 'toute', 'toutes'], [
      ['Il a plu ___ la nuit.', 'toute', '« La nuit » est féminin singulier.'], ['Elles sont ___ venues.', 'toutes', 'Le pronom remplace « elles » : féminin pluriel.'], ['Il a mangé ___ le gâteau.', 'tout', '« Le gâteau » est masculin singulier.'], ['Je vois mes cousins ___ les ans.', 'tous', '« Les ans » est masculin pluriel.']])],
    [3, 'or', formes([
      ['« La plupart des spectateurs … »', 'applaudissent', ['applaudit', 'applaudissait', 'applaudis'], 'Après « la plupart des », l’accord se fait au pluriel.'],
      ['« C’est nous qui … le café. »', 'préparons', ['prépare', 'préparent', 'préparez'], '« Qui » remplace « nous » : préparons.'],
      ['« Ni le froid ni la pluie ne l’… »', 'arrêtent', ['arrêtes', 'arrêtons', 'arrêtez'], 'Deux sujets reliés par « ni… ni » : le pluriel est la forme habituelle.'],
      ['« Peu de gens … cette plage. »', 'connaissent', ['connaît', 'connais', 'connaissait'], 'Après « peu de » suivi d’un pluriel, le verbe est au pluriel.']])],
    [3, 'or', formes([
      ['Quelle phrase est sans erreur ?', 'Les fleurs que ma mère arrose sont fanées.', ['Les fleurs que ma mère arrosent sont fanées.', 'Les fleurs que ma mère arrose sont fané.', 'Les fleurs que ma mère arrose est fanées.'], '« Ma mère » arrose. Ce sont « les fleurs » qui sont fanées.'],
      ['Quelle phrase est sans erreur ?', 'Je les vois jouer dans la cour.', ['Je les voient jouer dans la cour.', 'Je les vois joués dans la cour.', 'Je les vois jouent dans la cour.'], 'Le sujet est « je ». Après « voir », le second verbe est à l’infinitif.'],
      ['Quelle phrase est sans erreur ?', 'On aperçoit au loin des voiles blanches.', ['On aperçoivent au loin des voiles blanches.', 'On aperçoit au loin des voiles blanc.', 'On aperçoit au loin des voile blanches.'], '« On » est toujours singulier. « Blanches » s’accorde avec « voiles ».']])]]);
  plusE('accords', [
    ['or', 'Mets au pluriel : « un cheval blanc ».', ['des chevaux blancs', 'chevaux blancs', 'les chevaux blancs'], 'Cheval, chevaux. L’adjectif prend un « s » : des chevaux blancs.', 'Attention au nom : il change de terminaison.'],
    ['or', 'Écris le verbe au présent : « Le frère de mes amis … (chanter) sous la fenêtre. »', ['chante'], 'Le sujet est « le frère de mes amis ». Son mot principal, « frère », est au singulier.', 'Quel est le mot principal du sujet ?'],
    ['or', 'Réécris en remplaçant « la vieille dame » par « les vieux messieurs » : « La vieille dame, seule et pensive, regarde ses mains fatiguées. »', null, '« Les vieux messieurs, seuls et pensifs, regardent leurs mains fatiguées. »', 'En plus du sujet, quatre mots changent : deux adjectifs, un verbe et un déterminant.', ['Les adjectifs|J’ai écrit « seuls et pensifs »', 'Le verbe|J’ai écrit « regardent »', 'Le déterminant|J’ai écrit « leurs »', 'Ce qui ne change pas|J’ai laissé « mains fatiguées »']]]);
  plus('participe', [
    [1, 'or', banque('Complète : « … »', ['venu', 'venue', 'venus', 'venues'], [
      ['Mes tantes sont ___.', 'venues', 'Avec « être », accord avec « mes tantes ».'], ['Le facteur est ___.', 'venu', 'Le sujet est masculin singulier.'], ['Lucie est ___ seule.', 'venue', 'Le sujet est féminin singulier.'], ['Paul et Léa sont ___.', 'venus', 'Un masculin et un féminin ensemble : masculin pluriel.']])],
    [1, 'or', banque('Complète : « … »', ['mangé', 'manger', 'mangez', 'mangée'], [
      ['Il a ___ une pomme.', 'mangé', 'Avec « avoir », le COD est après le verbe : pas d’accord.'], ['Il veut ___ une pomme.', 'manger', 'On peut dire « il veut vendre » : infinitif.'], ['Vous ___ trop vite.', 'mangez', 'Avec « vous », au présent : -ez.'], ['La pomme est ___ par un ver.', 'mangée', 'Avec « être », accord avec « la pomme ».'], ['Il est l’heure de ___.', 'manger', 'Après « de », on met l’infinitif.']])],
    [1, 'or', formes([
      ['Quel est le participe passé de « peindre » ?', 'peint', ['peindu', 'peins', 'peigné'], 'Peindre : peint, peinte.'],
      ['Quel est le participe passé de « mettre » ?', 'mis', ['mit', 'mettu', 'met'], 'Au féminin, on entend le « s » : mise. Donc « mis ».'],
      ['Quel est le participe passé de « écrire » ?', 'écrit', ['écris', 'écrivu', 'écri'], 'Au féminin, on entend le « t » : écrite. Donc « écrit ».'],
      ['Quel est le participe passé de « vivre » ?', 'vécu', ['vivu', 'vi', 'vit'], 'Vivre : vécu.']])],
    [2, 'or', banque('Complète : « … »', ['cassé', 'cassée', 'cassés', 'cassées'], [
      ['La tasse que tu as ___ était ancienne.', 'cassée', 'Le COD « que », pour « la tasse », est avant le verbe.'], ['Tu as ___ deux tasses.', 'cassé', 'Le COD « deux tasses » est après le verbe : pas d’accord.'], ['Ces verres, qui les a ___ ?', 'cassés', 'Le COD « les », pour « ces verres », est avant le verbe.'], ['Les branches ont été ___ par le vent.', 'cassées', 'Avec « être », accord avec « les branches ».']])],
    [2, 'or', formes([
      ['Quelle phrase est correcte ?', 'Elle s’est lavée.', ['Elle s’est lavé.', 'Elle s’est lavés.', 'Elle s’est laver.'], 'Elle a lavé qui ? « Se », c’est-à-dire elle-même. Le COD est avant : accord.'],
      ['Quelle phrase est correcte ?', 'Elle s’est lavé les mains.', ['Elle s’est lavée les mains.', 'Elle s’est lavées les mains.', 'Elle s’est lavés les mains.'], 'Elle a lavé quoi ? « Les mains ». Le COD est après : pas d’accord.'],
      ['Quelle phrase est correcte ?', 'Ils se sont parlé longtemps.', ['Ils se sont parlés longtemps.', 'Ils se sont parler longtemps.', 'Ils se sont parlaient longtemps.'], 'On parle « à » quelqu’un : « se » est COI. Pas d’accord.']])],
    [2, 'or', formes([
      ['« … par le bruit, la jument recula. »', 'Effrayée', ['Effrayé', 'Effrayer', 'Effrayées'], 'Le participe employé seul s’accorde avec « la jument ».'],
      ['« … de neige, les toits brillaient. »', 'Couverts', ['Couvert', 'Couvertes', 'Couvrir'], 'Le participe s’accorde avec « les toits », masculin pluriel.'],
      ['« … depuis l’aube, les randonneuses étaient lasses. »', 'Parties', ['Partis', 'Partie', 'Partir'], 'Le participe s’accorde avec « les randonneuses ».']])],
    [3, 'or', formes([
      ['« Quels livres as-tu … ? »', 'empruntés', ['emprunté', 'empruntées', 'emprunter'], 'Le COD « quels livres » est placé avant le verbe.'],
      ['« Combien de lettres a-t-il … ? »', 'reçues', ['reçu', 'reçus', 'reçut'], 'Le COD « combien de lettres » est placé avant : féminin pluriel.'],
      ['« La peine qu’elle a … est immense. »', 'éprouvée', ['éprouvé', 'éprouver', 'éprouvées'], 'Le COD « que », pour « la peine », est placé avant.']])],
    [3, 'or', 'Pourquoi « offert » ne s’accorde-t-il pas dans « Les amis à qui j’ai offert un livre » ?', 'Le COD « un livre » est après le verbe', 'Le sujet « je » est au singulier', 'Le nom « amis » est au masculin', 'Le verbe est conjugué avec « être »', '« À qui » est un COI. Seul le COD placé avant le verbe provoque l’accord avec « avoir ».']]);
  plusE('participe', [
    ['or', 'Accorde le participe : « Les pommes que j’ai (cueillir) sont mûres. »', ['cueillies'], 'Le COD « que », pour « les pommes », est avant le verbe : féminin pluriel.', 'Où est le COD ? Que remplace-t-il ?'],
    ['or', 'Complète par « -é » ou « -er », en écrivant le mot entier : « Il faut ferm… la fenêtre que tu as laissée ouverte. »', ['fermer'], 'Après « il faut », on met l’infinitif : « il faut vendre », donc « fermer ».', 'Remplace par « vendre » ou « vendu ».'],
    ['or', 'Accorde les participes, puis justifie : « Les clés que j’avais (perdre) ont été (retrouver) par ma voisine. »', null, '« Les clés que j’avais perdues ont été retrouvées par ma voisine. » « Perdues » : avec « avoir », accord avec le COD « que » placé avant. « Retrouvées » : avec « être », accord avec le sujet « les clés ».', 'Un participe avec « avoir », un autre avec « être ».', ['Perdues|J’ai mis -es', 'Retrouvées|J’ai mis -ées', 'La règle avec avoir|J’ai parlé du COD placé avant', 'La règle avec être|J’ai parlé du sujet']]]);
  plus('conjugaison', [
    [1, 'or', banque('Quel est le temps de « … » ?', ['Présent', 'Imparfait', 'Passé simple', 'Futur simple'], [
      ['nous dansions', 'Imparfait', 'Terminaison -ions.'], ['ils chantèrent', 'Passé simple', 'Terminaison -èrent.'], ['tu liras', 'Futur simple', 'Infinitif « lir- » + -as.'], ['vous dites', 'Présent', '« Dire » au présent : vous dites.'], ['il dormait', 'Imparfait', 'Terminaison -ait.'], ['elle courut', 'Passé simple', 'Terminaison -ut.'], ['ils seront', 'Futur simple', 'Verbe être au futur.']])],
    [1, 'or', formes([
      ['Verbe « aller » au présent, « ils… » :', 'vont', ['vons', 'allent', 'vonts'], 'Aller au présent : je vais, tu vas, il va, nous allons, vous allez, ils vont.'],
      ['Verbe « faire » au présent, « vous… » :', 'faites', ['faisez', 'faîtes', 'faitent'], '« Vous faites » et « vous dites » n’ont pas la terminaison -ez.'],
      ['Verbe « pouvoir » au présent, « je… » :', 'peux', ['peut', 'peus', 'pouve'], 'Pouvoir : je peux, tu peux, il peut.'],
      ['Verbe « peindre » au présent, « il… » :', 'peint', ['peind', 'peins', 'peinds'], 'Les verbes en -indre perdent le « d » : il peint.'],
      ['Verbe « jeter » au présent, « je… » :', 'jette', ['jète', 'jete', 'jettes'], 'Devant un « e » muet, on double le « t ».']])],
    [1, 'or', formes([
      ['Verbe « avoir » au futur, « nous… » :', 'aurons', ['avrons', 'aurions', 'auront'], 'Avoir au futur : aur- + -ons.'],
      ['Verbe « faire » au futur, « tu… » :', 'feras', ['fairas', 'ferras', 'ferais'], 'Faire au futur : fer- + -as.'],
      ['Verbe « pouvoir » au futur, « il… » :', 'pourra', ['poura', 'pouvra', 'pourrait'], 'Pouvoir au futur prend deux « r ».'],
      ['Verbe « crier » au futur, « elle… » :', 'criera', ['crira', 'crierat', 'crièra'], 'On garde le « e » de l’infinitif, même s’il ne s’entend pas.']])],
    [2, 'or', formes([
      ['Verbe « naître » au passé simple, « il… » :', 'naquit', ['naissa', 'naîtra', 'nâquit'], 'Naître au passé simple : il naquit.'],
      ['Verbe « tenir » au passé simple, « elle… » :', 'tint', ['tena', 'tenit', 'tînt'], 'Tenir se conjugue comme venir : il vint, elle tint.'],
      ['Verbe « lancer » au passé simple, « il… » :', 'lança', ['lanca', 'lançat', 'lancea'], 'Il faut une cédille devant « a » pour garder le son [s].'],
      ['Verbe « voir » au passé simple, « ils… » :', 'virent', ['voyèrent', 'vurent', 'vîrent'], 'Voir au passé simple : je vis, ils virent.'],
      ['Verbe « plonger » au passé simple, « elle… » :', 'plongea', ['plonga', 'plongeat', 'plongeait'], 'Il faut un « e » devant « a » pour garder le son [j].']])],
    [2, 'or', formes([
      ['« Bien qu’il … tard, elle travaille. » (être)', 'soit', ['est', 'sera', 'soie'], 'Après « bien que », on met le subjonctif : qu’il soit.'],
      ['« Il faut que vous … la vérité. » (savoir)', 'sachiez', ['savez', 'saviez', 'saurez'], 'Subjonctif de savoir : que vous sachiez.'],
      ['« Je veux que tu … tes devoirs. » (faire)', 'fasses', ['fais', 'feras', 'faisses'], 'Subjonctif de faire : que tu fasses.'],
      ['« Pourvu qu’il … à l’heure ! » (être)', 'soit', ['est', 'serait', 'soient'], 'Après « pourvu que », on met le subjonctif.']])],
    [2, 'or', banque('Quel est le mode du verbe en gras : « … » ?', ['Indicatif', 'Subjonctif', 'Conditionnel', 'Impératif'], [
      ['**Prends** ton manteau.', 'Impératif', 'C’est un ordre, sans sujet exprimé.'], ['Je doute qu’il **vienne**.', 'Subjonctif', 'Après « douter que », on met le subjonctif.'], ['J’**aimerais** un verre d’eau.', 'Conditionnel', 'Terminaison -rais : demande polie.'], ['Il **neige** depuis hier.', 'Indicatif', 'Le fait est présenté comme réel.']])],
    [3, 'or', formes([
      ['« Si nous … plus tôt, nous aurions vu le début. » (arriver)', 'étions arrivés', ['serions arrivés', 'arrivions', 'sommes arrivés'], 'Après « si », jamais de conditionnel. Avec un conditionnel passé, on met le plus-que-parfait.'],
      ['« Si tu … davantage, tu réussirais. » (travailler)', 'travaillais', ['travaillerais', 'travailles', 'travailleras'], 'Avec un conditionnel présent, on met l’imparfait après « si ».'],
      ['« S’il … beau, nous sortirons. » (faire)', 'fait', ['fera', 'ferait', 'faisait'], 'Avec un futur, on met le présent après « si ».']])],
    [3, 'or', banque('Quel est le temps composé de « … » ?', ['Passé composé', 'Plus-que-parfait', 'Futur antérieur', 'Conditionnel passé'], [
      ['j’avais compris', 'Plus-que-parfait', 'Avoir à l’imparfait + participe passé.'], ['tu auras fini', 'Futur antérieur', 'Avoir au futur + participe passé.'], ['elle serait partie', 'Conditionnel passé', 'Être au conditionnel + participe passé.'], ['nous avons ri', 'Passé composé', 'Avoir au présent + participe passé.']])]]);
  plusE('conjugaison', [
    ['or', 'Conjugue « prendre » au futur, 1ʳᵉ personne du pluriel : nous…', ['prendrons', 'nous prendrons'], 'Prendr- + -ons : nous prendrons.', 'Le radical du futur ressemble à l’infinitif.'],
    ['or', 'Conjugue « savoir » au passé simple, 3ᵉ personne du singulier : il…', ['sut', 'il sut'], 'Savoir au passé simple : je sus, il sut, ils surent.', 'Le radical est très court et contient la voyelle « u ».'],
    ['or', 'Récris au passé, avec l’imparfait et le passé simple : « Le vent souffle. Soudain, une tuile tombe et se brise. »', null, '« Le vent soufflait. Soudain, une tuile tomba et se brisa. » L’imparfait pose le décor. Le passé simple raconte les actions soudaines.', 'Quel verbe décrit le décor ?', ['L’imparfait|J’ai écrit « soufflait »', 'Le passé simple|J’ai écrit « tomba » et « se brisa »', 'Le choix|Je sais expliquer pourquoi']]]);
  plus('valeurs', [
    [1, 'gr', banque('« … » Quelle est la valeur du présent ?', ['Vérité générale', 'Habitude', 'Énonciation', 'Narration'], [
      ['La Lune tourne autour de la Terre.', 'Vérité générale', 'C’est toujours vrai.'], ['Tous les lundis, je vais au judo.', 'Habitude', '« Tous les lundis » indique une répétition.'], ['Attends, je mets mes chaussures.', 'Énonciation', 'L’action a lieu au moment où l’on parle.'], ['Napoléon arrive en 1815 à Waterloo. La bataille commence.', 'Narration', 'Le présent raconte des faits passés pour les rendre vivants.'], ['Qui vole un œuf vole un bœuf.', 'Vérité générale', 'C’est un proverbe, valable à tout moment.']])],
    [1, 'gr', banque('« … » Quelle est la valeur de l’imparfait ?', ['Description', 'Habitude', 'Action en cours', 'Hypothèse'], [
      ['La maison avait des volets bleus et un toit d’ardoise.', 'Description', 'L’imparfait plante le décor.'], ['Chaque soir, mon grand-père fermait le portail.', 'Habitude', '« Chaque soir » indique une répétition.'], ['Je traversais la rue quand le vélo surgit.', 'Action en cours', 'L’action était en train de se faire.'], ['Si j’étais riche, je voyagerais.', 'Hypothèse', 'Après « si », l’imparfait exprime une supposition.']])],
    [1, 'gr', banque('« … » Quelle est la valeur du conditionnel ?', ['La politesse', 'Une information non vérifiée', 'Une hypothèse', 'Un futur dans le passé'], [
      ['Je voudrais un renseignement.', 'La politesse', '« Je voudrais » est plus doux que « je veux ».'], ['Selon un témoin, le voleur serait très grand.', 'Une information non vérifiée', 'Le journaliste ne garantit pas l’information.'], ['Si tu m’aidais, nous finirions vite.', 'Une hypothèse', 'L’action dépend d’une condition.'], ['Elle pensait qu’il gagnerait.', 'Un futur dans le passé', '« Pensait » est au passé. La victoire est plus tard.']])],
    [2, 'gr', 'Dans « Il entra, posa son chapeau et s’assit », à quoi sert le passé simple ?', 'À raconter des actions qui se suivent', 'À décrire un décor qui dure', 'À exprimer une habitude ancienne', 'À donner un ordre au personnage', 'Chaque passé simple fait avancer le récit d’une étape.'],
    [2, 'gr', banque('« … » Qu’exprime l’impératif ?', ['Un ordre', 'Un conseil', 'Une prière', 'Une interdiction'], [
      ['Sors d’ici tout de suite !', 'Un ordre', 'Le ton est autoritaire.'], ['Ne touche pas à ce fil !', 'Une interdiction', 'La phrase est négative : elle interdit.'], ['Pardonne-moi, je t’en supplie.', 'Une prière', '« Je t’en supplie » montre une demande.'], ['Repose-toi un peu, ça te fera du bien.', 'Un conseil', 'La phrase veut aider l’autre.']])],
    [2, 'gr', '« Quand tu auras fini, tu fermeras la porte. » Pourquoi le futur antérieur « auras fini » ?', 'L’action se termine avant l’autre', 'L’action se passe dans le passé', 'L’action n’aura jamais lieu', 'L’action se répète chaque jour', 'D’abord finir, ensuite fermer : le futur antérieur marque ce qui est accompli avant.'],
    [3, 'gr', '« Je cherche un appartement qui ait un balcon. » Pourquoi le subjonctif « ait » ?', 'On ne sait pas si un tel lieu existe', 'On décrit un appartement déjà acheté', 'On donne un ordre au vendeur', 'On raconte un souvenir précis', 'Le subjonctif présente l’appartement comme souhaité. Avec « qui a un balcon », il existerait déjà.'],
    [3, 'gr', 'Un auteur raconte une fuite au passé, puis écrit : « Il court, il tombe, il se relève. » Quel est l’effet de ce présent ?', 'La scène semble se passer sous nos yeux', 'La scène devient une vérité générale', 'La scène paraît lointaine et effacée', 'La scène est annoncée pour plus tard', 'Le présent de narration rend le passage plus vif et plus proche du lecteur.']]);
  plusE('valeurs', [
    ['gr', 'Quel temps utilise-t-on surtout pour décrire le décor dans un récit au passé ?', ['imparfait', "l'imparfait", "à l'imparfait"], 'L’imparfait décrit. Le passé simple raconte les actions.', 'Pense aux terminaisons -ait, -aient.'],
    ['gr', '« Si j’avais des ailes, je volerais. » À quel mode est « volerais » ?', ['conditionnel', 'le conditionnel', 'au conditionnel', 'conditionnel présent'], 'C’est le conditionnel présent. L’action dépend d’une condition imaginaire.', 'Son nom vient de « condition ».'],
    ['gr', 'Compare « Il aurait volé la voiture » et « Il a volé la voiture » dans un journal. Quelle différence de sens vois-tu ?', null, 'Avec « a volé », le journal affirme que l’homme est coupable. Avec « aurait volé », il présente l’information comme non confirmée. Le conditionnel est une précaution.', 'Laquelle des deux phrases est une certitude ?', ['L’indicatif|J’ai dit que c’est une affirmation', 'Le conditionnel|J’ai dit que l’information n’est pas confirmée', 'La raison|J’ai expliqué pourquoi un journal fait attention']]]);
  plus('imagination', [
    [1, 'ec', banque('Le sujet demande : « … » Quelle forme dois-tu écrire ?', ['Un récit', 'Une lettre', 'Un dialogue de théâtre', 'Une page de journal intime'], [
      ['Racontez la suite de cette aventure.', 'Un récit', '« Racontez » demande un récit.'], ['Vous écrivez à votre ami pour lui annoncer la nouvelle.', 'Une lettre', '« Écrivez à » demande une lettre, avec un destinataire.'], ['Le soir même, le personnage note ses pensées dans son carnet.', 'Une page de journal intime', 'Il écrit pour lui-même, au jour le jour.']])],
    [1, 'ec', formes([
      ['Quel mot remplace le mieux « il dit » pour une parole à voix basse ?', 'chuchota-t-il', ['hurla-t-il', 'rit-il', 'déclara-t-il'], 'Chuchoter, c’est parler tout bas.'],
      ['Quel mot remplace le mieux « il marcha » pour une marche très lente ?', 'il se traîna', ['il fila', 'il bondit', 'il défila'], '« Se traîner » exprime la lenteur et la fatigue.'],
      ['Quel mot remplace le mieux « une chose » dans « une chose brillait au fond du puits » ?', 'une lueur', ['un truc', 'un machin', 'une affaire'], 'Un mot précis crée une image. « Truc » et « machin » sont familiers.']])],
    [1, 'ec', 'À quoi sert le brouillon le jour de l’épreuve ?', 'À noter les idées et le plan', 'À écrire tout le texte deux fois', 'À faire des dessins pour se détendre', 'À remplacer la copie finale', 'On n’a pas le temps de tout recopier. Un plan et quelques phrases clés suffisent.'],
    [2, 'ec', formes([
      ['Quelle phrase fait appel à l’ouïe ?', 'Le parquet craquait sous ses pas.', ['Une odeur de cire flottait partout.', 'La rampe était glacée et lisse.', 'Une lumière jaune tombait du plafond.'], '« Craquait » donne un bruit à entendre.'],
      ['Quelle phrase fait appel au toucher ?', 'La laine rugueuse lui piquait le cou.', ['Le vent sifflait dans la cheminée.', 'Une fumée grise montait du toit.', 'La soupe sentait le thym et l’ail.'], '« Rugueuse » et « piquait » se sentent sur la peau.']])],
    [2, 'ec', 'Dans quel ordre raconter un événement surprenant pour créer un effet ?', 'Un calme, puis un signe, puis le choc', 'Le choc, puis toutes les explications', 'La morale, puis le début de l’histoire', 'Le décor seul, sans aucun événement', 'Un moment calme et un petit signe étrange préparent le lecteur. La surprise est plus forte.'],
    [2, 'ec', 'Le sujet impose de respecter « les caractéristiques des personnages ». Un personnage est avare dans le texte. Que fais-tu ?', 'Je le montre avare dans ma suite', 'Je le rends soudain très généreux', 'Je change son nom et son âge', 'Je le fais disparaître dès le début', 'La suite doit rester cohérente avec le texte. Un changement serait possible seulement s’il est expliqué.'],
    [3, 'ec', 'Quelle fin est la plus réussie pour un récit sur une lettre perdue ?', 'Il glissa la lettre dans le feu, sans l’ouvrir.', 'Et voilà, c’est la fin de mon histoire.', 'Puis il se réveilla : ce n’était qu’un rêve.', 'Après, il se passa encore beaucoup de choses.', 'Elle termine sur un geste fort et laisse le lecteur réfléchir. Le rêve est une fin trop facile.'],
    [3, 'ec', 'Quelle phrase évite le mieux les répétitions ?', 'Léa prit son manteau, l’enfila et sortit.', 'Léa prit son manteau, mit son manteau et sortit.', 'Léa prit son manteau et Léa mit ce manteau.', 'Léa prit un manteau, et Léa sortit avec le manteau.', 'Le pronom « l’ » remplace « son manteau », et le sujet n’est pas répété.']]);
  plusE('imagination', [
    ['ec', 'Remplace « il y a » par un verbe précis : « Sur la colline, il y a un château. » Écris la phrase.', null, 'Exemples : « Sur la colline se dresse un château. » ou « Un château domine la colline. »', 'Que fait un château au sommet d’une colline ?', ['Un verbe précis|J’ai utilisé un verbe comme « se dresse » ou « domine »', 'Le sens|Ma phrase parle toujours du château et de la colline', 'La phrase|Elle commence par une majuscule et finit par un point']],
    ['ec', 'Écris un dialogue de 6 répliques entre deux personnages qui ne se font pas confiance. Ajoute deux gestes.', null, 'Exemple : « — Vous êtes seul ? demanda-t-il sans lâcher la poignée. — Vous voyez quelqu’un d’autre ? — On ne sait jamais. — Alors, vous ouvrez ? Il recula d’un pas. — Montrez-moi d’abord vos mains. »', 'Un geste peut montrer la méfiance mieux qu’une explication.', ['Six répliques|Chaque réplique commence par un tiret', 'La méfiance|On la devine sans que je la nomme', 'Deux gestes|J’ai ajouté des mouvements ou des regards', 'La ponctuation|J’ai mis les points d’interrogation et les incises']],
    ['ec', 'Décris en 6 lignes un lieu abandonné, avec trois sens différents (vue, ouïe, odorat ou toucher).', null, 'Exemple : « La lumière passait à travers les vitres brisées et dessinait des carrés sur le sol. Quelque part, une goutte tombait, toujours au même rythme. L’air sentait la rouille et la terre mouillée. Sous mes doigts, la peinture s’effritait comme du pain sec. »', 'Que voit-on ? Qu’entend-on ? Que sent-on ?', ['Trois sens|J’ai utilisé au moins trois sens', 'Des mots précis|J’ai évité « il y a » et « chose »', 'Une atmosphère|Mon lieu donne une impression claire']]]);
  plus('reflexion', [
    [1, 'ec', banque('Que marque le connecteur « … » ?', ['Une cause', 'Une conséquence', 'Une opposition', 'Un exemple'], [
      ['en effet', 'Une cause', '« En effet » explique ou justifie ce qui précède.'], ['pourtant', 'Une opposition', '« Pourtant » oppose deux idées.'], ['par exemple', 'Un exemple', '« Par exemple » illustre une idée.'], ['c’est pourquoi', 'Une conséquence', '« C’est pourquoi » annonce un résultat.'], ['en revanche', 'Une opposition', '« En revanche » oppose deux idées.']])],
    [1, 'ec', formes([
      ['« Le téléphone est utile. » Quel exemple illustre cette idée ?', 'Un randonneur blessé a pu appeler les secours.', ['Le téléphone est un objet que beaucoup possèdent.', 'Certains téléphones coûtent très cher.', 'Il faut donc avoir un téléphone utile.'], 'Un exemple raconte un cas précis qui prouve l’idée.'],
      ['« La lecture développe l’imagination. » Quel exemple illustre cette idée ?', 'En lisant Vingt mille lieues sous les mers, on imagine les fonds marins.', ['La lecture est très importante dans la vie de tous les jours.', 'Certaines personnes n’aiment pas lire, et c’est leur droit.', 'Les livres se trouvent dans les bibliothèques et les librairies.'], 'L’exemple cite une œuvre précise et montre l’effet sur le lecteur.']])],
    [1, 'ec', 'Combien d’idées faut-il développer dans un paragraphe ?', 'Une seule', 'Au moins trois', 'Toutes celles du devoir', 'Aucune, juste des exemples', 'Un paragraphe égale une idée. On change de paragraphe quand on change d’idée.'],
    [2, 'ec', formes([
      ['Quelle phrase introduit une concession ?', 'Certes, voyager coûte cher, mais on y apprend beaucoup.', ['Voyager coûte cher, donc il ne faut jamais partir.', 'Voyager est agréable, et c’est aussi très amusant.', 'Voyager, c’est partir de chez soi pour aller ailleurs.'], '« Certes… mais… » accepte une objection, puis donne une idée plus forte.'],
      ['Quelle phrase nuance le mieux une idée ?', 'Les écrans isolent parfois, surtout quand on en abuse.', ['Les écrans isolent toujours tout le monde, sans exception.', 'Les écrans n’ont jamais isolé personne dans le monde.', 'Les écrans sont des écrans, avec des images dessus.'], '« Parfois » et « surtout quand » évitent une affirmation trop générale.']])],
    [2, 'ec', 'Le sujet est : « La solitude est-elle toujours une souffrance ? » Quel plan convient ?', 'Elle fait souffrir, mais elle peut aussi aider', 'La solitude, puis la vie dans les grandes villes', 'Mes vacances seul, puis mes vacances en famille', 'Les causes du bruit, puis ses conséquences', 'Le mot « toujours » invite à voir deux côtés de la question.'],
    [2, 'ec', formes([
      ['Quelle phrase n’a pas sa place dans une copie ?', 'Franchement, c’est trop nul comme idée.', ['Cette idée me paraît discutable.', 'On peut ne pas partager cet avis.', 'Cet argument présente une limite.'], 'Le registre familier est à éviter. Il faut critiquer avec des mots courants ou soutenus.'],
      ['Quelle phrase n’a pas sa place dans une copie ?', 'Les gens, ils en ont marre de ça.', ['Beaucoup de personnes en souffrent.', 'Cette situation lasse les habitants.', 'Certains citoyens s’en plaignent.'], '« En avoir marre » est familier, et « les gens, ils » répète le sujet.']])],
    [3, 'ec', 'Pour « Faut-il obéir à toutes les lois ? », quel exemple littéraire ou historique convient le mieux ?', 'Les résistants, qui ont désobéi à l’occupant', 'Un élève qui a oublié son cahier', 'Un chat qui n’obéit jamais à la voix de son maître', 'Une recette que l’on ne suit pas', 'L’exemple est connu, précis, et montre qu’on peut désobéir à un ordre injuste.'],
    [3, 'ec', 'Quel est le défaut de cet argument : « Mon voisin a fumé toute sa vie et il va bien, donc fumer n’est pas dangereux » ?', 'Un seul cas ne prouve pas une règle', 'Il utilise un connecteur logique', 'Il parle d’une personne réelle', 'Il est écrit au présent de l’indicatif', 'C’est une généralisation. Il faut des études sur beaucoup de personnes pour conclure.']]);
  plusE('reflexion', [
    ['ec', 'Complète avec un connecteur de cause en deux mots : « Il a réussi … … il s’était bien entraîné. »', ['parce que', "parce qu'", 'parce qu’'], '« Parce qu’il s’était bien entraîné » : « parce que » introduit la cause.', 'Le premier mot est « parce ».'],
    ['ec', '« Faut-il aider quelqu’un que l’on ne connaît pas ? » Écris un paragraphe : une idée, une explication, un exemple.', null, 'Exemple : « Aider un inconnu rend la vie de tous plus sûre. En effet, chacun peut un jour se retrouver en difficulté, loin de ses proches. Ainsi, pendant la Seconde Guerre mondiale, des familles ont caché des enfants juifs qu’elles ne connaissaient pas, et leur ont sauvé la vie. »', 'Commence par l’idée. Puis « En effet… ». Puis « Ainsi… ».', ['L’idée|Ma première phrase répond à la question', 'L’explication|J’ai utilisé un connecteur comme « en effet »', 'L’exemple|Il est précis : une œuvre, un fait ou une situation', 'La langue|Je n’ai pas utilisé de mot familier']],
    ['ec', 'Rédige une conclusion de 3 lignes pour le sujet : « Le rire peut-il être utile ? »', null, 'Exemple : « Le rire n’est donc pas seulement un amusement. Il rapproche les gens et permet de critiquer une injustice sans violence, comme dans les fables de La Fontaine. À condition de ne pas blesser, il est même une force. »', 'Réponds clairement, rappelle une idée, puis ouvre ou nuance.', ['La réponse|Elle est claire dès la première phrase', 'Un rappel|J’ai repris une idée du devoir', 'Aucun nouvel argument long|Ma conclusion reste courte']]]);
})();
