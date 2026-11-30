'use strict';
// Retouches ciblées : les 500 identifiants et les données de progression restent inchangés.
(() => {
  const items = window.DEClic_EXERCISES.items;
  const phrase = items.find(item => item.id === 'C01-16');
  phrase.notions.find(notion => notion.title === 'Ce que vérifie l’atelier' || notion.title === "Ce que vérifie l'atelier").text =
    'Les cas automatiques comparent le résultat affiché. Ils ne vérifient pas si tu as utilisé Write : vérifie toi-même que ton code contient les trois instructions demandées (Write, Write, WriteLine).';

  const placement = {
    'C18-08': [
      'Tout en bas de Program.cs, écris la classe Animal avec les champs publics Nom (string) et Age (int).',
      'Tout en haut de Program.cs, avant la classe, crée le premier animal, remplis ses champs et affiche-le.',
      'Toujours au-dessus de la classe, crée puis affiche le deuxième animal.',
      'Exécute puis teste les cas prévus. Vérifie aussi que tu as bien créé deux objets distincts.'
    ],
    'C18-10': [
      'Tout en bas de Program.cs, écris la classe Compteur. À l’intérieur de ses accolades, ajoute le champ public int Valeur et la méthode public void Ajouter() qui augmente Valeur de 1.',
      'Tout en haut de Program.cs, avant la classe, crée un compteur et appelle Ajouter trois fois.',
      'Après ces trois appels, mais toujours avant la classe, affiche la valeur du compteur.',
      'Exécute puis teste les cas prévus. Vérifie aussi les trois appels à Ajouter.'
    ],
    'C18-13': [
      'Tout en bas de Program.cs, écris la classe Robot. À l’intérieur de ses accolades, place les champs publics Nom (string) et Energie (int, initialisé à 100).',
      'Dans la classe Robot, ajoute public void Avancer(int pas). Cette méthode retire 5 points d’énergie par pas.',
      'Dans la même classe, ajoute public void Rapport() pour afficher le nom et l’énergie du robot.',
      'Tout en haut de Program.cs, avant la classe Robot, crée Pignon. Appelle Avancer(4), Rapport(), Avancer(6), puis Rapport(), dans cet ordre.',
      'Exécute puis teste les cas prévus. Vérifie que les deux rapports lisent le même objet Robot.'
    ]
  };
  for (const [id, steps] of Object.entries(placement)) {
    const item = items.find(item => item.id === id);
    item.steps = steps.map(text => ({text, check: null}));
    item.notions.unshift({
      title: 'Deux zones dans Program.cs',
      text: 'Dans ce fichier, les instructions qui créent et utilisent les objets se placent en haut. Les classes se placent en dessous, à la fin. Tu peux écrire la classe en premier, mais laisse de la place au-dessus pour les instructions. Ne mets aucune instruction principale après une classe.',
      code: '// 1. Ici : créer les objets, appeler leurs méthodes, afficher.\n\n// 2. En dessous : déclarer les classes et ce qu’elles contiennent.'
    });
    item.starter = '// 1. INSTRUCTIONS PRINCIPALES : écris-les dans cette zone.\n// Créer les objets, appeler leurs méthodes, afficher les résultats.\n\n\n// 2. CLASSES : écris-les sous cette ligne.\n// Ne place plus d’instruction principale après les classes.\n';
    item.pitfalls.push('Placer une instruction principale sous une classe provoque CS8803. Remonte cette instruction au-dessus de la première classe ; garde les méthodes dans les accolades de leur classe.');
  }
})();
