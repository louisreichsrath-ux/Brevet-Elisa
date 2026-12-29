/* Sources citées dans l'application. */
(function () {
  const E = 'https://eduscol.education.gouv.fr/', D = E + 'sites/default/files/document/', P = D + 'programme-d-enseignement-du-cycle-4-67722.pdf';
  window.SOURCES = {
    progm:['Programme officiel de cycle 4, mathématiques', P + '#page=131'], progf:['Programme officiel de cycle 4, français', P + '#page=22'], progs:['Programme officiel de cycle 4, SVT', P + '#page=109'],
    progh:['Programme officiel de cycle 4, histoire-géographie', D + 'programme-d-enseignement-du-cycle-4-67722.pdf#page=79'], progp:['Programme officiel de cycle 4, physique-chimie', P + '#page=97'],
    proge:['Programme d’EMC, BO n° 24 du 13 juin 2024', 'https://www.education.gouv.fr/bo/2024/Hebdo24/MENE2413934A'], progt:['Programme de technologie de cycle 4, BO n° 9 du 29 février 2024', 'https://www.education.gouv.fr/bo/2024/Hebdo9/MENE2402802A'],
    insee:['Neuf personnes sur dix vivent dans l’aire d’attraction d’une ville, Insee', 'https://www.insee.fr/fr/statistiques/4806694'], ue:['Chiffres de l’Union européenne, site officiel', 'https://european-union.europa.eu/principles-countries-history/facts-and-figures-european-union_fr'],
    drom:['Départements et collectivités d’outre-mer, Insee', 'https://www.insee.fr/fr/metadonnees/definition/c2316'], mer:['Stratégie maritime de la France, Vie publique', 'https://www.vie-publique.fr/eclairage/286043-strategie-maritime-de-la-france-quelle-place-pour-les-outre-mer'],
    attm:['Attendus de fin de 3e, mathématiques', D + '18-maths-3e-attendus-eduscol1114748pdf-74688.pdf'], attf:['Attendus de fin de 3e, français', D + '17-francais-3e-attendus-eduscolpdf-74685.pdf'],
    sujmaths:['Sujet de mathématiques, brevet 2026, série générale : matériel autorisé en première page','https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-mathematiques-serie-generale-518657.pdf'],
    sujsci:['Sujet de sciences, brevet 2026, série générale : matériel autorisé en première page','https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-sciences-serie-generale-517070.pdf'],
    sujfr:['Sujet de rédaction, brevet 2026, série générale : matériel autorisé en première page','https://www.education.gouv.fr/sites/default/files/document/diplome-national-du-brevet-2026-francais-redaction-serie-generale-516983.pdf'],
    bo27:['Définition des épreuves du brevet à compter de 2027, BO spécial n° 4 du 17 septembre 2026, pages 15 à 21', 'https://www.education.gouv.fr/sites/default/files/document/bulletin-officiel-special-ndeg-4-du-17-septembre-2026-523116.pdf#page=17'],
    epreuves:['Les épreuves du DNB, Éduscol', E + '5607/les-epreuves-du-dnb'], sujets:['Sujets de référence 2027 du ministère, Éduscol', E + '5607/les-epreuves-du-dnb'], svtpre:['Préambule des sujets de référence de SVT 2027', E + '5607/les-epreuves-du-dnb'],
    dates:['Dates des examens 2027, Éduscol', E + '5697/dates-des-examens-2027'], attrib:['Modalités d’attribution du DNB, Éduscol', E + '5604/modalites-d-attribution-du-diplome-national-du-brevet'],
    csen:['Le Passeur, Conseil scientifique de l’éducation nationale', 'https://www.csen.education.gouv.fr/wp-content/uploads/2025/11/005ef64c-b66b-45c0-b842-e0581b701a1b-VERSIONPDF6.pdf'],
    grenoble:['Travail sur documents, académie de Grenoble', 'https://histoire-geographie-pedagogie.web.ac-grenoble.fr/sites/default/files/Media/document/5_%20travail%20sur%20documents.pdf'],
    ions:['Les tests caractéristiques des espèces chimiques, SchoolMouv', 'https://www.schoolmouv.fr/cours/les-tests-caracteristiques-des-especes-chimiques/fiche-de-cours'],
    grav:['Poids et gravitation, SchoolMouv', 'https://www.schoolmouv.fr/cours/gravitation-et-poids/fiche-de-cours'],
    smhg:['L’épreuve d’histoire-géographie-EMC, SchoolMouv', 'https://www.schoolmouv.fr/methodes-brevet/l-epreuve-d-histoire-geographie-emc-au-brevet/fiche-methode-brevet'],
    smfr:['L’épreuve de français, SchoolMouv', 'https://www.schoolmouv.fr/methodes-brevet/epreuve-de-francais-au-brevet/fiche-methode'],
    giec:['Résumé pour tous du rapport 2021, GIEC', 'https://www.ipcc.ch/report/ar6/wg1/downloads/outreach/IPCC_AR6_WGI_SummaryForAll_French.pdf']
  };
  window.SRC_MAT = { maths:['progm','attm'], fr:['progf','attf'], svt:['progs'], hg:['progh','smhg'], emc:['proge'], pc:['progp'], techno:['progt'] };
  window.SRC_CH = { ph:['ions'], forces:['grav'], climat:['giec'], 'aires-urbaines':['insee'], ue:['ue'], 'projet-ue':['ue'], ultramarins:['drom','mer'] };
})();
