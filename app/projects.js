'use strict';
// Deux projets en plus du catalogue : ils n’ajoutent ni ne renumérotent les 500 exercices.
(() => {
  const restaurantMenu = '1. Burger : 6,50 €\n2. Frites : 2,50 €\n3. Jus : 1,80 €\n0. Payer et quitter\n';
  const restaurantTurn = (choice, message) => restaurantMenu + 'Ton choix : ' + choice + '\n' + (message ? message + '\n' : '');
  const bill = (count, total) => '--- Addition ---\nArticles : ' + count + '\nTotal : ' + total + ' €\nMerci, à bientôt !';
  const libraryMenu = '1. Catalogue\n2. Ajouter un livre\n3. Rechercher un livre\n4. Modifier un livre\n5. Emprunter\n6. Réserver\n7. Rendre un livre\n0. Quitter\n';
  const libraryTurn = (choice, dialogue) => libraryMenu + 'Ton choix : ' + choice + '\n' + (dialogue ? dialogue + '\n' : '');
  const closeLibrary = libraryTurn('0', '') + 'Bibliothèque fermée.';
  const restaurant = {
    id: 'P-RESTO', title: 'Le snack des étoiles', kind: 'build', theme: 'restaurant', after: 'C10',
    subtitle: 'Un client, plusieurs commandes, une vraie addition.',
    prerequisites: ['C02', 'C03', 'C06', 'C09', 'C10'],
    story: 'Le snack du cinéma prépare sa première soirée. Ta borne doit prendre plusieurs commandes, garder le total et laisser le client payer quand il le souhaite.',
    goal: 'Construis un menu qui revient après chaque choix. 1 ajoute un burger à 6,50 €, 2 des frites à 2,50 €, 3 un jus à 1,80 €. 0 arrête la commande et affiche le nombre d’articles et le total. Un autre choix affiche « Choix inconnu. » sans changer la commande.',
    notions: [
      {title: 'Ce que tu connais déjà', text: 'Une variable conserve une valeur. += ajoute au total. switch traite un choix. while recommence tant que sa condition est vraie.', code: ''},
      {title: 'L’addition doit rester en mémoire', text: 'Déclare total et articles AVANT la boucle. À l’intérieur, modifie-les sans les remettre à zéro. Ici, decimal convient aux prix en euros.', code: 'decimal total = 0m;\nint articles = 0;'},
      {title: 'Essayer plusieurs réponses ici', text: 'Cette console lit des réponses préparées à l’avance. Dans Entrées du programme, mets une réponse par ligne, par exemple 1, puis 3, puis 0. Termine toujours par 0. Dans Visual Studio, tu pourras taper chaque réponse quand le programme la demande.', code: ''}
    ],
    stages: [
      {title: 'Préparer la commande', task: 'Dans Program.cs, crée decimal total = 0m;, int articles = 0; et bool ouvert = true;. Pour ce premier essai seulement, affiche total et articles. Ils doivent valoir 0.', where: 'Tout en haut de Program.cs.', result: 'Deux valeurs initiales : 0 article, 0 euro. Retire ensuite ces affichages d’essai.', hints: ['Le m indique un nombre decimal dans le code.', 'Les trois variables seront placées avant while.']},
      {title: 'Afficher le menu une première fois', task: 'Écris quatre Console.WriteLine pour les choix 1, 2, 3 et 0. Termine par Console.Write("Ton choix : "); puis lis string choix = Console.ReadLine() ?? "0";. Le ?? utilise 0 si les entrées préparées sont épuisées.', where: 'Sous les variables, encore sans boucle.', result: restaurantMenu + 'Ton choix : 0', hints: ['Dans Entrées du programme, écris 0 pour cet essai.', 'Les prix sont du texte dans le menu ; les calculs utiliseront les variables.']},
      {title: 'Traiter un choix', task: 'Ajoute switch (choix). Pour "1", ajoute 6.50m à total et 1 à articles, puis affiche « Burger ajouté. ». Fais pareil pour les frites (2.50m) et le jus (1.80m). Pour "0", mets ouvert à false. Dans default, affiche « Choix inconnu. ». Termine chaque case par break.', where: 'Après la lecture du choix.', result: 'Avec 1, le message est Burger ajouté. Le total vaut 6,50 et articles vaut 1.', hints: ['choix est un string : écris case "1": avec des guillemets.', 'Pour ajouter un article : total += 6.50m; articles++;']},
      {title: 'Faire revenir le menu', task: 'Entoure le menu, la lecture et le switch avec while (ouvert) { ... }. Garde les trois variables avant la boucle. Essaie les entrées 1, puis 3, puis 0, chacune sur sa ligne.', where: 'La boucle contient le menu ET le switch, pas les variables initiales.', result: 'Le menu apparaît trois fois. Le client ajoute un burger puis un jus ; 0 quitte la boucle.', hints: ['Si total est remis à zéro dans la boucle, les commandes précédentes sont perdues.', 'Les accolades de switch restent à l’intérieur des accolades de while.']},
      {title: 'Imprimer l’addition et tester', task: 'Après l’accolade qui ferme while, affiche --- Addition ---, puis Articles : suivi du compteur, Total : suivi du total et €, puis Merci, à bientôt !. Utilise {total:0.00} dans une chaîne interpolée pour toujours afficher deux décimales. Teste ensuite les trois cas prévus.', where: 'Tout en bas de Program.cs, APRÈS la boucle.', result: 'Avec 1, 3, 0 : Articles : 2 et Total : 8,30 €. Avec seulement 0 : Articles : 0 et Total : 0,00 €.', hints: ['Le format 0.00 impose deux décimales à l’affichage ; il ne modifie pas le total.', 'La vérification complète ne réussira qu’une fois les cinq étapes terminées.']}
    ],
    starter: '// Le snack des étoiles\n// 1. Prépare total, articles et ouvert ici.\n\n\n// 2. La boucle while contiendra le menu, la saisie et le switch.\n\n\n// 3. L’addition sera affichée APRÈS la boucle.\n',
    input: '1\n3\n0',
    tests: [
      {name: 'Burger, jus, burger, puis payer', input: '1\n3\n1\n0', output: restaurantTurn('1', 'Burger ajouté.') + restaurantTurn('3', 'Jus ajouté.') + restaurantTurn('1', 'Burger ajouté.') + restaurantTurn('0', '') + bill(3, '14,80')},
      {name: 'Choix inconnu puis commande complète', input: '9\n1\n2\n3\n0', output: restaurantTurn('9', 'Choix inconnu.') + restaurantTurn('1', 'Burger ajouté.') + restaurantTurn('2', 'Frites ajoutées.') + restaurantTurn('3', 'Jus ajouté.') + restaurantTurn('0', '') + bill(3, '10,80')},
      {name: 'Quitter sans achat', input: '0', output: restaurantTurn('0', '') + bill(0, '0,00')}
    ],
    solution: `// Ces valeurs sont préparées UNE fois, avant la boucle.
decimal total = 0m;
int articles = 0;
bool ouvert = true;

// Le menu revient tant que le client n’a pas choisi 0.
while (ouvert)
{
    Console.WriteLine("1. Burger : 6,50 €");
    Console.WriteLine("2. Frites : 2,50 €");
    Console.WriteLine("3. Jus : 1,80 €");
    Console.WriteLine("0. Payer et quitter");
    Console.Write("Ton choix : ");
    // Si les entrées préparées sont épuisées, on quitte proprement.
    string choix = Console.ReadLine() ?? "0";

    switch (choix)
    {
        case "1":
            total += 6.50m;
            articles++;
            Console.WriteLine("Burger ajouté.");
            break;
        case "2":
            total += 2.50m;
            articles++;
            Console.WriteLine("Frites ajoutées.");
            break;
        case "3":
            total += 1.80m;
            articles++;
            Console.WriteLine("Jus ajouté.");
            break;
        case "0":
            // Au prochain test du while, ouvert vaut false.
            ouvert = false;
            break;
        default:
            // Une faute de frappe ne change ni total ni articles.
            Console.WriteLine("Choix inconnu.");
            break;
    }
}

// Cette partie n’est exécutée qu’une fois, après la commande.
Console.WriteLine("--- Addition ---");
Console.WriteLine($"Articles : {articles}");
// Le moteur utilise le français : 14.80 s’affichera 14,80.
Console.WriteLine($"Total : {total:0.00} €");
Console.WriteLine("Merci, à bientôt !");`,
    explanation: '**1. Les variables avant la boucle** conservent le total et le nombre d’articles entre deux commandes.\n\n**2. Le switch dans while** traite une commande à chaque tour. break quitte le switch, pas le while.\n\n**3. ouvert = false** permet au prochain test du while d’arrêter la répétition.\n\n**4. L’addition après la boucle** n’est affichée qu’à la fin. Le suffixe m concerne le type decimal ; :0.00 concerne seulement la présentation du prix.',
    pitfalls: ['Remettre total à zéro dans la boucle efface la commande.', 'Sans le choix 0, les réponses préparées finissent par manquer. Le modèle quitte alors proprement grâce à ?? "0".', 'Le programme complet doit traiter chaque choix, pas seulement afficher une addition fixée à la main.'],
    review: ['Le menu revient après un achat ou une erreur.', 'Les achats s’additionnent au lieu de remplacer le total.', '0 quitte réellement la boucle et affiche une seule addition.'],
    defi: 'Ajoute une quatrième boisson puis ses tests. Ensuite, propose une réduction de 10 % si le total atteint 20 €. Ne change pas les prix des trois produits déjà testés.'
  };
  const library = {
    id: 'P-BIBLIO', title: 'La bibliothèque du quartier', kind: 'build', theme: 'library', after: 'C20',
    subtitle: 'Des livres qui gardent leur état entre deux actions.',
    prerequisites: ['C10', 'C13', 'C14', 'C15', 'C18', 'C19', 'C20'],
    story: 'Le coin lecture ouvre ses portes. Tu construis une petite application de bibliothèque : elle garde un catalogue, retrouve un livre grâce à son ISBN et suit les prêts et les réservations.',
    goal: 'Construis un catalogue de livres avec un menu : afficher, ajouter, rechercher par ISBN, modifier le titre et l’auteur, emprunter, réserver, rendre, quitter. Une réservation est possible uniquement pour un livre disponible ; seul son réservataire peut alors l’emprunter. Les données restent en mémoire pendant l’exécution, pas après la fermeture.',
    notions: [
      {title: 'Une classe pour les données, une classe pour la gestion', text: 'Livre décrit un livre. Bibliotheque possède une List<Livre> et des méthodes pour agir sur les livres. Le code principal affiche le menu et appelle ces méthodes.', code: ''},
      {title: 'Un livre, un numéro unique', text: 'Pour ce projet, l’ISBN est un texte qui identifie le livre. On utilise les numéros courts 123 et 456 pour les essais. Une méthode Rechercher parcourt la liste avec foreach et renvoie le Livre trouvé, ou null si aucun livre ne correspond.', code: 'Livre? livre = bibliotheque.Rechercher("123");'},
      {title: 'Où placer le code ?', text: 'Tout en haut de Program.cs : le menu et ses instructions. Tout en bas : les classes Livre et Bibliotheque. Les méthodes de Bibliotheque restent entre les accolades de cette classe. Tout tient dans Program.cs pour les essais intégrés ; plus tard, tu pourras séparer les deux classes dans Livre.cs et Bibliotheque.cs dans Visual Studio.', code: ''},
      {title: 'Le choix de réservation de ce projet', text: 'On réserve ici un livre encore disponible pour le mettre de côté. Une réservation bloque le prêt à une autre personne. Emprunter efface cette réservation et rend le livre indisponible. Rendre le livre le rend disponible. Ce sont les règles de cette petite bibliothèque, pas celles de toutes les bibliothèques.', code: ''}
    ],
    stages: [
      {title: 'Décrire un livre', task: 'En bas de Program.cs, crée la classe Livre. Ajoute les propriétés publiques Isbn, Titre et Auteur (string), EstDisponible (bool, true au départ), ReservationPar (string vide). Ajoute le constructeur Livre(string isbn, string titre, string auteur) qui remplit les trois premières propriétés.', where: 'Sous toutes les instructions principales, dans la zone CLASSES.', result: 'Tu peux créer new Livre("123", "Matilda", "Roald Dahl"). Il est disponible et non réservé.', hints: ['Les chaînes vides s’écrivent "". EstDisponible commence à true.', 'Le constructeur porte le nom Livre et n’a pas de type de retour.']},
      {title: 'Créer le catalogue et retrouver un livre', task: 'Sous Livre, crée Bibliotheque. Elle contient un champ privé List<Livre> livres, une méthode Ajouter(Livre livre, bool annoncer = true) et une méthode Livre? Rechercher(string isbn). Ajouter affiche Livre ajouté. seulement si annoncer vaut true. Refuse un ISBN déjà présent avec « Ajout refusé : ISBN déjà présent. » et les textes vides avec « Ajout refusé : texte vide. ». Rechercher utilise foreach et retourne null après la boucle si rien n’est trouvé.', where: 'Dans les accolades de Bibliotheque.', result: 'Ajoute Matilda (123, Roald Dahl) et Le Hobbit (456, J. R. R. Tolkien) depuis le code principal avec Ajouter(new Livre(...), false) : false masque ces deux confirmations de départ. Rechercher("123") retrouve Matilda ; Rechercher("999") donne null.', hints: ['Déclare la liste une seule fois dans la classe, pas dans la méthode.', 'Le contrôle de doublon peut appeler Rechercher(livre.Isbn) avant livres.Add(livre).', 'annoncer = true est un paramètre facultatif : Ajouter(livre) utilise true ; Ajouter(livre, false) utilise false.']},
      {title: 'Afficher l’état des livres', task: 'Dans Livre, ajoute string Decrire() : elle renvoie « ISBN | Titre | Auteur | disponible », ou « emprunté », ou « réservé par Prénom ». Dans Bibliotheque, ajoute AfficherCatalogue() qui affiche chaque Decrire(), et AfficherLivre(string isbn) qui affiche la description ou « Livre introuvable. ».', where: 'Decrire est dans Livre. Les deux méthodes d’affichage sont dans Bibliotheque.', result: 'Pour Matilda au départ : 123 | Matilda | Roald Dahl | disponible. Un catalogue vide affiche Catalogue vide.', hints: ['Commence avec string etat = "disponible";. Teste ensuite !EstDisponible, puis ReservationPar != "".', 'Pour un livre absent, ne lis pas ses propriétés : vérifie null avant.']},
      {title: 'Relier le menu aux méthodes', task: 'En haut de Program.cs, crée une Bibliotheque et les deux livres de départ. Dans while (ouvert), affiche les 8 choix annoncés. Lis le choix avec ReadLine. 1 appelle AfficherCatalogue ; 3 demande l’ISBN et appelle AfficherLivre ; 0 met ouvert à false ; default affiche Choix inconnu. Ajoute les autres choix au fur et à mesure des étapes suivantes.', where: 'Tout en haut de Program.cs, AVANT les deux classes.', result: 'Avec les entrées 1 puis 0, tu vois les deux livres et le menu revient avant de fermer.', hints: ['Les numéros sont 1 Catalogue, 2 Ajouter, 3 Rechercher, 4 Modifier, 5 Emprunter, 6 Réserver, 7 Rendre, 0 Quitter.', 'Dans cette application, prépare toutes les réponses avant Exécuter, une par ligne.']},
      {title: 'Ajouter et modifier depuis le menu', task: 'Le choix 2 demande ISBN, Titre et Auteur, puis crée un Livre et appelle Ajouter. Le choix 4 demande ISBN, Nouveau titre et Nouvel auteur, puis appelle Modifier. Cette méthode retrouve le livre, refuse un titre ou un auteur vide, modifie les propriétés et affiche Livre modifié. Ne change pas l’ISBN.', where: 'Les questions sont dans le switch ; les règles sont dans les méthodes de Bibliotheque.', result: 'Après ajout de Coraline (789), le catalogue contient trois livres. Après modification, la recherche de 789 montre le nouveau titre.', hints: ['Un ajout réussi affiche Livre ajouté.', 'Pour un ISBN absent, affiche Livre introuvable. ; pour un texte vide, affiche Modification refusée : texte vide.']},
      {title: 'Réserver, emprunter et rendre', task: 'Ajoute Reserver(string isbn, string prenom), Emprunter(string isbn, string prenom) et Rendre(string isbn). Reserver refuse un livre absent, emprunté, déjà réservé ou un prénom vide. Emprunter refuse un livre emprunté ou réservé par quelqu’un d’autre ; sinon EstDisponible devient false et ReservationPar redevient vide. Rendre remet EstDisponible à true. Relie les choix 5, 6 et 7 à ces méthodes.', where: 'Règles dans Bibliotheque, questions ISBN et Prénom dans le switch.', result: 'Inès réserve 123. Noé ne peut pas l’emprunter ; Inès le peut. Après Rendre, le livre est à nouveau disponible.', hints: ['Vérifie d’abord si le livre vaut null et quitte la méthode avec return si nécessaire.', 'Pour comparer la personne : livre.ReservationPar != "" && livre.ReservationPar != prenom.', 'La correction fournit les messages exacts. Les règles comptent aussi : un texte de confirmation seul ne suffit pas.']},
      {title: 'Jouer une vraie séance de prêt', task: 'Prépare une suite complète de réponses dans Entrées du programme, termine par 0 et exécute. Ouvre ensuite Que dois-je obtenir ? pour lire les quatre scénarios, puis teste le projet complet. Relis enfin les règles de réservation et l’absence de sauvegarde sur disque.', where: 'Entrées du programme et bouton Tester le projet complet.', result: 'Les quatre scénarios couvrent catalogue, ajout/modification/recherche, réservation/prêt/retour, doublon et livre absent.', hints: ['Les données sont recréées à chaque Exécuter. Pour tester une modification puis une recherche, fais les deux dans le même essai.', 'Ne remplace pas la recherche par l’affichage de Matilda : les tests emploient aussi 789 et 999.']}
    ],
    starter: '// 1. INSTRUCTIONS PRINCIPALES : crée la bibliothèque et son menu ici.\n// Les livres initiaux seront Matilda / 123 / Roald Dahl\n// et Le Hobbit / 456 / J. R. R. Tolkien.\n\n\n// 2. CLASSES : écris Livre puis Bibliotheque sous cette ligne.\n// Aucune instruction principale après les classes.\n',
    input: '1\n0',
    tests: [
      {name: 'Afficher les deux livres de départ', input: '1\n0', output: libraryTurn('1', '123 | Matilda | Roald Dahl | disponible\n456 | Le Hobbit | J. R. R. Tolkien | disponible') + closeLibrary},
      {name: 'Ajouter, modifier puis retrouver un livre', input: '2\n789\nCoraline\nNeil Gaiman\n4\n789\nCoraline illustrée\nNeil Gaiman\n3\n789\n0', output: libraryTurn('2', 'ISBN : 789\nTitre : Coraline\nAuteur : Neil Gaiman\nLivre ajouté.') + libraryTurn('4', 'ISBN : 789\nNouveau titre : Coraline illustrée\nNouvel auteur : Neil Gaiman\nLivre modifié.') + libraryTurn('3', 'ISBN : 789\n789 | Coraline illustrée | Neil Gaiman | disponible') + closeLibrary},
      {name: 'Réserver, protéger le prêt puis rendre', input: '6\n123\nInès\n5\n123\nNoé\n5\n123\nInès\n7\n123\n3\n123\n0', output: libraryTurn('6', 'ISBN : 123\nPrénom : Inès\nRéservation enregistrée pour Inès.') + libraryTurn('5', 'ISBN : 123\nPrénom : Noé\nEmprunt refusé : réservé par Inès.') + libraryTurn('5', 'ISBN : 123\nPrénom : Inès\nEmprunt accepté : Matilda.') + libraryTurn('7', 'ISBN : 123\nLivre rendu.') + libraryTurn('3', 'ISBN : 123\n123 | Matilda | Roald Dahl | disponible') + closeLibrary},
      {name: 'Refuser un doublon et retrouver un livre absent', input: '2\n123\nAutre livre\nAutre auteur\n3\n999\n0', output: libraryTurn('2', 'ISBN : 123\nTitre : Autre livre\nAuteur : Autre auteur\nAjout refusé : ISBN déjà présent.') + libraryTurn('3', 'ISBN : 999\nLivre introuvable.') + closeLibrary}
    ],
    solution: `// PROGRAMME PRINCIPAL : il se place AVANT les classes.
Bibliotheque bibliotheque = new Bibliotheque();
// Ces deux livres sont créés à chaque nouveau lancement.
bibliotheque.Ajouter(new Livre("123", "Matilda", "Roald Dahl"), false);
bibliotheque.Ajouter(new Livre("456", "Le Hobbit", "J. R. R. Tolkien"), false);
bool ouvert = true;
while (ouvert)
{
    Console.WriteLine("1. Catalogue");
    Console.WriteLine("2. Ajouter un livre");
    Console.WriteLine("3. Rechercher un livre");
    Console.WriteLine("4. Modifier un livre");
    Console.WriteLine("5. Emprunter");
    Console.WriteLine("6. Réserver");
    Console.WriteLine("7. Rendre un livre");
    Console.WriteLine("0. Quitter");
    Console.Write("Ton choix : ");
    // Une fin d’entrées préparées est traitée comme le choix 0.
    string choix = Console.ReadLine() ?? "0";
    switch (choix)
    {
        case "1":
            bibliotheque.AfficherCatalogue();
            break;
        case "2":
        {
            Console.Write("ISBN : ");
            string isbn = Console.ReadLine() ?? "";
            Console.Write("Titre : ");
            string titre = Console.ReadLine() ?? "";
            Console.Write("Auteur : ");
            string auteur = Console.ReadLine() ?? "";
            bibliotheque.Ajouter(new Livre(isbn, titre, auteur));
            break;
        }
        case "3":
            Console.Write("ISBN : ");
            bibliotheque.AfficherLivre(Console.ReadLine() ?? "");
            break;
        case "4":
        {
            Console.Write("ISBN : ");
            string isbn = Console.ReadLine() ?? "";
            Console.Write("Nouveau titre : ");
            string titre = Console.ReadLine() ?? "";
            Console.Write("Nouvel auteur : ");
            string auteur = Console.ReadLine() ?? "";
            bibliotheque.Modifier(isbn, titre, auteur);
            break;
        }
        // Emprunter et réserver posent les mêmes questions ; on les regroupe.
        case "5":
        case "6":
        {
            Console.Write("ISBN : ");
            string isbn = Console.ReadLine() ?? "";
            Console.Write("Prénom : ");
            string prenom = Console.ReadLine() ?? "";
            if (choix == "5") bibliotheque.Emprunter(isbn, prenom);
            else bibliotheque.Reserver(isbn, prenom);
            break;
        }
        case "7":
            Console.Write("ISBN : ");
            bibliotheque.Rendre(Console.ReadLine() ?? "");
            break;
        case "0":
            ouvert = false;
            break;
        default:
            Console.WriteLine("Choix inconnu.");
            break;
    }
}
Console.WriteLine("Bibliothèque fermée.");

// LES CLASSES : elles restent sous toutes les instructions ci-dessus.
public class Livre
{
    public string Isbn { get; }
    public string Titre { get; set; }
    public string Auteur { get; set; }
    public bool EstDisponible { get; set; } = true;
    public string ReservationPar { get; set; } = "";

    public Livre(string isbn, string titre, string auteur)
    {
        Isbn = isbn;
        Titre = titre;
        Auteur = auteur;
    }

    public string Decrire()
    {
        string etat = "disponible";
        if (!EstDisponible) etat = "emprunté";
        else if (ReservationPar != "") etat = "réservé par " + ReservationPar;
        return $"{Isbn} | {Titre} | {Auteur} | {etat}";
    }
}

public class Bibliotheque
{
    // Une seule liste pour toute la durée de vie de cette bibliothèque.
    private List<Livre> livres = new List<Livre>();

    // Le paramètre facultatif évite les messages pour les deux livres initiaux.
    public void Ajouter(Livre livre, bool annoncer = true)
    {
        if (livre.Isbn == "" || livre.Titre == "" || livre.Auteur == "")
        {
            Console.WriteLine("Ajout refusé : texte vide.");
            return;
        }
        if (Rechercher(livre.Isbn) != null)
        {
            Console.WriteLine("Ajout refusé : ISBN déjà présent.");
            return;
        }
        livres.Add(livre);
        if (annoncer) Console.WriteLine("Livre ajouté.");
    }

    public Livre? Rechercher(string isbn)
    {
        foreach (Livre livre in livres)
        {
            if (livre.Isbn == isbn) return livre;
        }
        // Rien ne correspond après avoir parcouru toute la liste.
        return null;
    }

    public void AfficherCatalogue()
    {
        if (livres.Count == 0) Console.WriteLine("Catalogue vide.");
        foreach (Livre livre in livres) Console.WriteLine(livre.Decrire());
    }

    public void AfficherLivre(string isbn)
    {
        Livre? livre = Rechercher(isbn);
        if (livre == null) Console.WriteLine("Livre introuvable.");
        else Console.WriteLine(livre.Decrire());
    }

    public void Modifier(string isbn, string titre, string auteur)
    {
        Livre? livre = Rechercher(isbn);
        if (livre == null) { Console.WriteLine("Livre introuvable."); return; }
        if (titre == "" || auteur == "")
        {
            Console.WriteLine("Modification refusée : texte vide.");
            return;
        }
        livre.Titre = titre;
        livre.Auteur = auteur;
        Console.WriteLine("Livre modifié.");
    }

    public void Reserver(string isbn, string prenom)
    {
        Livre? livre = Rechercher(isbn);
        if (livre == null) { Console.WriteLine("Livre introuvable."); return; }
        if (prenom == "") { Console.WriteLine("Prénom manquant."); return; }
        if (!livre.EstDisponible)
        {
            Console.WriteLine("Réservation refusée : livre emprunté.");
            return;
        }
        if (livre.ReservationPar != "")
        {
            Console.WriteLine("Réservation refusée : livre déjà réservé.");
            return;
        }
        livre.ReservationPar = prenom;
        Console.WriteLine($"Réservation enregistrée pour {prenom}.");
    }

    public void Emprunter(string isbn, string prenom)
    {
        Livre? livre = Rechercher(isbn);
        if (livre == null) { Console.WriteLine("Livre introuvable."); return; }
        if (prenom == "") { Console.WriteLine("Prénom manquant."); return; }
        if (!livre.EstDisponible)
        {
            Console.WriteLine("Emprunt refusé : livre déjà emprunté.");
            return;
        }
        if (livre.ReservationPar != "" && livre.ReservationPar != prenom)
        {
            Console.WriteLine($"Emprunt refusé : réservé par {livre.ReservationPar}.");
            return;
        }
        // On modifie le même objet que celui conservé dans la liste.
        livre.EstDisponible = false;
        livre.ReservationPar = "";
        Console.WriteLine($"Emprunt accepté : {livre.Titre}.");
    }

    public void Rendre(string isbn)
    {
        Livre? livre = Rechercher(isbn);
        if (livre == null) { Console.WriteLine("Livre introuvable."); return; }
        if (livre.EstDisponible)
        {
            Console.WriteLine("Retour refusé : livre déjà disponible.");
            return;
        }
        livre.EstDisponible = true;
        Console.WriteLine("Livre rendu.");
    }
}`,
    explanation: '**1. Program.cs pose les questions.** Le switch délègue chaque action à Bibliotheque. Les accolades propres à certains case permettent d’y déclarer des variables de même nom sans les mélanger.\n\n**2. Livre garde l’état d’un livre.** Son constructeur reçoit les trois textes ; EstDisponible et ReservationPar ont une valeur de départ. Decrire construit le texte du catalogue sans le modifier.\n\n**3. Bibliotheque garde une seule liste.** Rechercher renvoie l’objet de cette liste, pas une copie. Modifier, Reserver et Emprunter agissent donc sur le livre conservé dans le catalogue.\n\n**4. Chaque méthode vérifie les règles avant de modifier.** Un return arrête cette méthode en cas de refus. On ne continue pas avec un livre absent.\n\n**5. Le paramètre annoncer = true est facultatif.** Ajouter(livre) affiche une confirmation ; Ajouter(livre, false) crée les livres initiaux sans message.\n\n**6. Les données restent en mémoire.** Fermer ou relancer le programme recrée les deux livres de départ. La sauvegarde dans un fichier sera un prolongement après les chapitres 32 et 33.',
    pitfalls: ['Ne crée pas une nouvelle List<Livre> à chaque action : elle serait vide au tour suivant.', 'Ne place pas le menu sous les classes dans Program.cs.', 'Réserver n’est pas emprunter : la réservation garde le livre disponible, mais réservé à une personne.', 'Ces ISBN simplifiés servent au projet ; ce n’est pas une validation du format réel d’un ISBN.'],
    review: ['Le catalogue garde les modifications pendant un même lancement.', 'Un ISBN ne peut pas apparaître deux fois.', 'Une réservation empêche une autre personne d’emprunter.', 'L’emprunt, le retour et la recherche utilisent les objets de la liste.'],
    defi: 'Après les chapitres 32 et 33, ajoute une sauvegarde JSON et son chargement. Autre piste : rechercher un titre partiel sans tenir compte des majuscules. Garde les tests de base pour ne pas casser les prêts déjà fonctionnels.'
  };
  for (const project of [restaurant, library]) {
    project.choices = [];
    project.steps = project.stages.map(stage => ({text: stage.task, check: null}));
    project.correct = -1;
  }
  window.DEClic_PROJECTS = [restaurant, library];
})();
