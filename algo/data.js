/* Algo S3 : cours de P. Rannou et poly d'exercices (ESIR, 2026-2027). */
window.DATA = H => {
const { Ch, Nn, Li, Tx, Co, java, esc } = H;
const GEN = {};
const ex = (title, q, items, corr) => ({ title, q, items, corr });
const YN = (lab, b) => Ch(lab, [['o', 'Oui'], ['n', 'Non']], b ? 'o' : 'n');
// exercice de code tiré du poly : liste [énoncé, solution] par niveau
const code = (title, levels) => (d, g) => { const [q, s] = g.pick(levels[d]); return ex(title, `<p>${q}</p>`, [Co('Ton code Java', s)], '<p>Compare avec la solution : cas de base, bornes des boucles, type de retour.</p>' + java(s)); };

/* ---- bases ---- */
GEN.boucles = (d, g) => {
  const n = g.int(4, 7) + d, step = d + 1;
  let r = 0, c = []; for (let i = 0; i < n; i += step) { r += i; c.push(i); }
  return ex('Tracer une boucle', java(`int res = 0;\nfor (int i = 0; i < ${n}; i += ${step}) {\n    res += i;\n}`), [Nn('Valeur finale de res', r)], `<p>i prend les valeurs ${c.join(', ')} : la somme vaut ${r}.</p>`);
};
GEN.types = (d, g) => {
  const a = g.int(11, 40), b = g.int(3, 7), q = Math.floor(a / b);
  if (d === 0) return ex('Division entière', java(`int a = ${a}, b = ${b};\nSystem.out.println(a / b);\nSystem.out.println(a % b);`), [Nn('Première ligne affichée', q), Nn('Deuxième ligne', a % b)], '<p>Entre deux int, / est la division entière et % le reste.</p>');
  if (d === 1) return ex('Concaténation', java(`System.out.println("x" + ${a} + ${b});\nSystem.out.println(${a} + ${b} + "x");`), [Tx('Première ligne', `x${a}${b}`), Tx('Deuxième ligne', `${a + b}x`)], '<p>Évaluation de gauche à droite : dès qu\'une String intervient, + concatène.</p>');
  return ex('Conversion', java(`double u = ${a} / ${b};\ndouble v = (double) ${a} / ${b};`), [Nn('Valeur de u', q), Nn('Valeur de v (2 décimales)', Math.round(100 * a / b) / 100)], '<p>u : division entière faite avant la conversion. v : a est converti avant de diviser.</p>');
};
GEN.fonc = code('Fonctions de base (TD, exercice 1)', [
  [['Écris une fonction somme(n) qui retourne 1 + 2 + … + n.', 'static int somme(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; i++) s += i;\n    return s;\n}'],
   ['Écris tableMultiplication(n) qui affiche « i x n = … » pour i de 0 à 10.', 'static void tableMultiplication(int n) {\n    for (int i = 0; i <= 10; i++)\n        System.out.println(i + " x " + n + " = " + i * n);\n}']],
  [['Écris afficheDiviseurs(n) : les diviseurs de n par ordre croissant.', 'static void afficheDiviseurs(int n) {\n    for (int i = 1; i <= n; i++)\n        if (n % i == 0) System.out.println(i);\n}'],
   ['Écris fibonacci(n) (F0 = 0, F1 = 1).', 'static int fibonacci(int n) {\n    int a = 0, b = 1;\n    for (int i = 0; i < n; i++) {\n        int c = a + b; a = b; b = c;\n    }\n    return a;\n}']],
  [['v0 = 1, v(n+1) = (3v(n) + 12)/(v(n) + 2) tend vers 4. Écris premierIndice(eps) : le premier n tel que v(n) soit dans [4 − eps, 4 + eps].', 'static int premierIndice(double eps) {\n    double v = 1; int n = 0;\n    while (Math.abs(v - 4) > eps) {\n        v = (3 * v + 12) / (v + 2);\n        n++;\n    }\n    return n;\n}']]]);

/* ---- objets et collections ---- */
GEN.objets = (d, g) => {
  const n = g.int(2, 4), start = d ? g.int(1, 5) * 10 : 0;
  return ex('static et instances', java(`public class Livre {\n    private int id;\n    private static int compteur = ${start};\n    public Livre() { this.id = compteur; compteur++; }\n}\n// ...\n${Array.from({ length: n }, (_, i) => `Livre l${i + 1} = new Livre();`).join('\n')}`),
    [Nn(`id de l${n}`, start + n - 1), Nn('valeur de compteur à la fin', start + n)].concat(d === 2 ? [Ch('compteur est partagé par', [['c', 'tous les objets de la classe'], ['o', 'un seul objet']], 'c')] : []), '<p>Un attribut static est unique pour la classe : chaque constructeur lit puis incrémente la même variable.</p>');
};
GEN.classes = code('Classes (TD, exercices 2 et 6)', [
  [['Définis la classe Point : x et y privés (double), constructeur, getX, getY, afficher « Point(x,y) ».', 'public class Point {\n    private double x, y;\n    public Point(double x, double y) { this.x = x; this.y = y; }\n    public double getX() { return x; }\n    public double getY() { return y; }\n    public void afficher() { System.out.println("Point(" + x + "," + y + ")"); }\n}']],
  [['La classe Point existant, définis Segment (ext1, ext2) avec un constructeur et longueur().', 'public class Segment {\n    private Point ext1, ext2;\n    public Segment(Point a, Point b) { ext1 = a; ext2 = b; }\n    public double longueur() {\n        double dx = ext1.getX() - ext2.getX(), dy = ext1.getY() - ext2.getY();\n        return Math.sqrt(dx * dx + dy * dy);\n    }\n}']],
  [['Dans Membre (Livre[] livresEmpruntes, int nbLivresEmpruntes), écris rendreLivre(l) : les livres restent au début du tableau.', 'public void rendreLivre(Livre l) {\n    for (int i = 0; i < nbLivresEmpruntes; i++) {\n        if (livresEmpruntes[i] == l) {\n            livresEmpruntes[i] = livresEmpruntes[nbLivresEmpruntes - 1];\n            livresEmpruntes[nbLivresEmpruntes - 1] = null;\n            nbLivresEmpruntes--;\n            return;\n        }\n    }\n}']]]);
GEN.collections = (d, g) => {
  const v = g.shuffle([2, 3, 5, 7, 8, 9]).slice(0, 4), x = g.int(10, 20), i = g.int(0, 2);
  const l = v.slice(); l.push(x); l.splice(i, 1); const j = g.int(0, 3);
  return ex('ArrayList', java(`ArrayList<Integer> l = new ArrayList<>();\n${v.map(a => `l.add(${a});`).join(' ')}\nl.add(${x});\nl.remove(${i});`),
    [Nn(`l.get(${j})`, l[j]), Nn('l.size()', 4)].concat(d ? [Ch('Complexité de remove(0) pour n éléments', [['1', 'O(1)'], ['n', 'O(n)']], 'n')] : []), `<p>remove(${i}) retire l'élément d'indice ${i} et décale les suivants : [${l.join(', ')}].</p>`);
};
GEN.tableaux = code('Tableaux (TD, exercices 3 à 5)', [
  [['produitTab(t) : produit des éléments d\'un tableau d\'int.', 'static int produitTab(int[] t) {\n    int p = 1;\n    for (int x : t) p *= x;\n    return p;\n}'], ['indiceMaximum(t) pour un tableau de double non vide.', 'static int indiceMaximum(double[] t) {\n    int k = 0;\n    for (int i = 1; i < t.length; i++)\n        if (t[i] > t[k]) k = i;\n    return k;\n}']],
  [['miroir(t) : le tableau retourné.', 'static int[] miroir(int[] t) {\n    int[] r = new int[t.length];\n    for (int i = 0; i < t.length; i++) r[i] = t[t.length - 1 - i];\n    return r;\n}'], ['afficheTab(t) : affiche [7, 8, 2] (et [] si vide).', 'static void afficheTab(int[] t) {\n    System.out.print("[");\n    for (int i = 0; i < t.length; i++) {\n        if (i > 0) System.out.print(", ");\n        System.out.print(t[i]);\n    }\n    System.out.println("]");\n}']],
  [['estSymetrique(m) pour une matrice int[][].', 'static boolean estSymetrique(int[][] m) {\n    if (m.length != m[0].length) return false;\n    for (int i = 0; i < m.length; i++)\n        for (int j = 0; j < i; j++)\n            if (m[i][j] != m[j][i]) return false;\n    return true;\n}']]]);

/* ---- arbres ---- */
const bst = vals => { let r = null; const ins = (n, v) => !n ? { v, g: null, d: null } : (v < n.v ? (n.g = ins(n.g, v)) : (n.d = ins(n.d, v)), n); vals.forEach(v => r = ins(r, v)); return r; };
const draw = r => { const L = []; const go = (n, p, tag) => { if (!n) return; L.push(p + tag + n.v); go(n.g, p + '    ', 'G: '); go(n.d, p + '    ', 'D: '); }; go(r, '', ''); return java(L.join('\n')); };
const h = n => n ? 1 + Math.max(h(n.g), h(n.d)) : -1;
const size = n => n ? 1 + size(n.g) + size(n.d) : 0;
const leaves = n => !n ? 0 : !n.g && !n.d ? 1 : leaves(n.g) + leaves(n.d);
const walk = (n, o, a = []) => { if (!n) return a; if (o === 'pre') a.push(n.v); walk(n.g, o, a); if (o === 'in') a.push(n.v); walk(n.d, o, a); if (o === 'post') a.push(n.v); return a; };
const rand = (g, n) => g.shuffle(Array.from({ length: 40 }, (_, i) => i + 1)).slice(0, n);
GEN.mesures = (d, g) => { const t = bst(rand(g, 5 + d * 2)); return ex('Taille, hauteur, feuilles', '<p>G = fils gauche, D = fils droit.</p>' + draw(t), [Nn('Taille', size(t)), Nn('Hauteur', h(t)), Nn('Nombre de feuilles', leaves(t))], '<p>La hauteur est la profondeur maximale (racine à 0). Une feuille n\'a aucun fils.</p>'); };
GEN.parcours = (d, g) => { const t = bst(rand(g, 5 + d)), os = [['pre', 'préfixe'], ['in', 'infixe'], ['post', 'suffixe']]; const sel = d === 0 ? [g.pick(os)] : os; return ex('Parcours', draw(t), sel.map(([o, n]) => Li('Parcours ' + n, walk(t, o))), '<p>Préfixe : racine avant les sous-arbres. Infixe : au milieu. Suffixe : après.</p>' + sel.map(([o, n]) => `<p>${n} : ${walk(t, o).join(', ')}</p>`).join('')); };
GEN.methodes = code('Méthodes sur les arbres (TD, exercices 7 à 9)', [
  [['Dans Noeud, écris hauteur().', 'public int hauteur() {\n    int g = filsGauche == null ? -1 : filsGauche.hauteur();\n    int d = filsDroit == null ? -1 : filsDroit.hauteur();\n    return 1 + Math.max(g, d);\n}'], ['Dans Noeud, écris nbFeuilles().', 'public int nbFeuilles() {\n    if (filsGauche == null && filsDroit == null) return 1;\n    int r = 0;\n    if (filsGauche != null) r += filsGauche.nbFeuilles();\n    if (filsDroit != null) r += filsDroit.nbFeuilles();\n    return r;\n}']],
  [['Dans Noeud, écris nbPairs() : nombre d\'étiquettes paires.', 'public int nbPairs() {\n    int r = valeur % 2 == 0 ? 1 : 0;\n    if (filsGauche != null) r += filsGauche.nbPairs();\n    if (filsDroit != null) r += filsDroit.nbPairs();\n    return r;\n}']],
  [['Dans Noeud, écris nbNoeudsProf(n) : nombre de nœuds à la profondeur n.', 'public int nbNoeudsProf(int n) {\n    if (n == 0) return 1;\n    int r = 0;\n    if (filsGauche != null) r += filsGauche.nbNoeudsProf(n - 1);\n    if (filsDroit != null) r += filsDroit.nbNoeudsProf(n - 1);\n    return r;\n}']]]);

/* ---- gloutons ---- */
GEN.stations = (d, g) => {
  const s = [0]; while (s.length < 7 + 2 * d) s.push(s[s.length - 1] + g.int(2, 5) * 50);
  const end = s[s.length - 1] + 100, stops = []; let pos = 0;
  while (end - pos > 300) { pos = Math.max(...s.filter(x => x > pos && x - pos <= 300)); stops.push(pos); }
  return ex('Glouton : les stations (TD, exercice 12)', `<p>Autonomie 300 km, départ à 0 avec la batterie pleine. Stations : ${s.join(', ')}. Arrivée au km ${end}. Quels arrêts fait l'algorithme glouton ?</p>`, [Li('Distances des arrêts après le départ', stops)], `<p>À chaque fois on va à la station la plus lointaine à 300 km ou moins : ${stops.join(', ')}.</p>`);
};
GEN.boites = (d, g) => {
  const cap = 8, v = Array.from({ length: 5 + d }, () => g.int(1, 7));
  const used = [], r = v.map(x => { let k = used.findIndex(u => u + x <= cap); if (k < 0) { k = used.length; used.push(0); } used[k] += x; return k; });
  return ex('Glouton : les boîtes (TD, exercice 13)', `<p>Boîtes de capacité 8, volumes [${v.join(', ')}]. range1 place chaque objet dans la première boîte (indice le plus petit) où il rentre. Les boîtes sont numérotées à partir de 0.</p>`, [Li('Tableau rangement', r), Nn('Nombre de boîtes', used.length)], `<p>rangement = [${r.join(', ')}]. Cette heuristique n'est pas toujours optimale.</p>`);
};

/* ---- diviser pour régner ---- */
GEN.dicho = (d, g) => {
  const t = rand(g, 8 << (d > 1 ? 1 : 0)).sort((a, b) => a - b), x = g.pick(t), calls = [];
  let m = 0, n = t.length; for (;;) { calls.push([m, n]); if (m === n - 1) break; const mid = Math.floor((m + n) / 2); if (x < t[mid]) n = mid; else m = mid; }
  return ex('Recherche dichotomique', `<p>tab = [${t.join(', ')}], on cherche ${x} avec dicho_aux(tab, x, m, n) du cours (n exclu).</p>`, [Nn('Nombre d\'appels à dicho_aux', calls.length), Nn('Valeur de m au dernier appel', m)], `<p>Appels (m, n) : ${calls.map(c => `(${c})`).join(' → ')}. Complexité O(log n).</p>`);
};
GEN.fusion = (d, g) => {
  const l = rand(g, 6 + d), a = l.filter((_, i) => i % 2 === 0), b = l.filter((_, i) => i % 2 === 1), s = a => a.slice().sort((x, y) => x - y);
  return ex('Tri fusion', `<p>l = [${l.join(', ')}]. scinde met l'élément i dans la liste i % 2.</p>`, [Li('Première liste après scinde', a), Li('Deuxième liste', b), Li('Résultat de la fusion des deux listes triées', s(l))].concat(d ? [Ch('Complexité du tri fusion', [['a', 'O(n²)'], ['b', 'O(n log n)'], ['c', 'O(n)']], 'b')] : []), `<p>[${a}] et [${b}] sont triées en [${s(a)}] et [${s(b)}] puis fusionnées. C(n) ≤ 2C(n/2) + n.</p>`);
};
GEN.expo = (d, g) => {
  const n = g.int(5, 12) * (d + 1), ns = []; for (let k = n; k > 0; k = Math.floor(k / 2)) ns.push(k); ns.push(0);
  return ex('Exponentiation rapide', `<p>On appelle expo_rap(x, ${n}) (version du cours).</p>`, [Nn('Nombre total d\'appels (celui avec n = 0 compris)', ns.length), Ch('Complexité en multiplications', [['a', 'O(n)'], ['b', 'O(log n)'], ['c', 'O(n log n)']], 'b')], `<p>Valeurs de n : ${ns.join(' → ')}.</p>`);
};

/* ---- programmation dynamique ---- */
const edit = (x, y) => { const D = Array.from({ length: x.length + 1 }, (_, i) => [i]); for (let j = 0; j <= y.length; j++) D[0][j] = j; for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); return D[x.length][y.length]; };
GEN.edition = (d, g) => { const [x, y] = g.pick([[['chat', 'chien'], ['rue', 'roue'], ['lune', 'dune']], [['Rennes', 'Reine'], ['niche', 'chien'], ['arbre', 'abri']], [['cuicui', 'coucou'], ['algorithme', 'logarithme'], ['dimanche', 'demain']]][d]); return ex('Distance d\'édition (TD, exercice 17)', `<p>Insertion, suppression, substitution coûtent 1.</p>`, [Nn(`d(${x}, ${y})`, edit(x, y))], '<p>D[i][0] = i, D[0][j] = j, D[i][j] = min(D[i−1][j] + 1, D[i][j−1] + 1, D[i−1][j−1] + (0 si mêmes lettres, 1 sinon)). Complexité O(|x|·|y|).</p>'); };
GEN.monnaie = (d, g) => {
  const c = [[4, 3, 1], [6, 4, 1], [10, 7, 1]][d], x = g.int(c[0] + 2, c[0] * 2 + 6);
  const V = [0]; for (let s = 1; s <= x; s++) V[s] = 1 + Math.min(...c.filter(p => p <= s).map(p => V[s - p]));
  let r = x, gl = 0; c.forEach(p => { gl += Math.floor(r / p); r %= p; });
  return ex('Rendu de monnaie (TD, exercice 18)', `<p>Pièces [${c.join(', ')}], montant ${x}.</p>`, [Nn('Nombre de pièces avec le glouton', gl), Nn('Nombre minimal valOpt', V[x])], `<p>valOpt(0) = 0 et valOpt(x) = 1 + min valOpt(x − c_k) sur les c_k ≤ x. Table de 0 à ${x} : ${V.join(', ')}.</p>`);
};
GEN.pyramide = (d, g) => {
  const p = Array.from({ length: 3 + d }, (_, i) => Array.from({ length: i + 1 }, () => g.int(1, 9)));
  let b = p[p.length - 1].slice(); for (let i = p.length - 2; i >= 0; i--) b = p[i].map((v, j) => v + Math.max(b[j], b[j + 1]));
  return ex('Pyramide de nombres (TD, exercice 19)', `<p>Du sommet vers le bas, à chaque niveau on garde l'indice j ou j + 1.</p>${java(p.map(r => '[' + r.join(', ') + ']').join('\n'))}`, [Nn('Score maximal', b[0])], '<p>On remonte depuis le bas : score(i, j) = p[i][j] + max(score(i+1, j), score(i+1, j+1)). Complexité O(n²) pour n niveaux.</p>');
};

/* ---- structures abstraites ---- */
GEN.pile = (d, g) => {
  const vals = rand(g, 5 + d), P = [], F = [], op = [], outP = [], outF = [];
  vals.forEach((v, i) => { P.push(v); F.push(v); op.push(`ajouter(${v})`); if (i % 2 === 1 || (d && i === vals.length - 1)) { outP.push(P.pop()); outF.push(F.shift()); op.push('retirer()'); } });
  return ex('Pile et file', `<p>On exécute : ${op.join(', ')}.</p>`, [Li('Valeurs retirées si c\'est une pile', outP), Li('Valeurs retirées si c\'est une file', outF)], '<p>Pile : dernier entré, premier sorti. File : premier entré, premier sorti.</p>');
};
GEN.abr = (d, g) => {
  const v = rand(g, 6 + d), t = bst(v), x = g.pick(v.slice(1)), path = []; for (let n = t; n; n = x < n.v ? n.g : n.d) { path.push(n.v); if (n.v === x) break; }
  return ex('Arbre binaire de recherche : insertion', `<p>On insère dans un ABR vide, dans l'ordre : ${v.join(', ')}.</p>`, [Nn('Hauteur de l\'arbre', h(t)), Li(`Étiquettes visitées pour chercher ${x}`, path)].concat(d ? [Li('Parcours préfixe', walk(t, 'pre'))] : []), draw(t));
};
GEN.suppr = (d, g) => {
  const v = rand(g, 8 + d), t = bst(v);
  const del = (n, x) => { if (!n) return null; if (x < n.v) n.g = del(n.g, x); else if (x > n.v) n.d = del(n.d, x); else { if (!n.g) return n.d; let m = n.g; while (m.d) m = m.d; n.g = del(n.g, m.v); n.v = m.v; } return n; };
  const x = d === 0 ? g.pick(v) : v[0], before = draw(t), after = del(t, x);
  return ex('ABR : suppression', `<p>Supprime ${x} avec la méthode du cours (maximum du sous-arbre gauche).</p>${before}`, [Li('Parcours préfixe de l\'arbre obtenu', walk(after, 'pre'))], '<p>Sans fils gauche, on remonte le fils droit. Sinon le plus grand nœud du sous-arbre gauche prend sa place.</p>' + draw(after));
};

const CH = ['Bases de Java', 'Objets et collections', 'Arbres', 'Algorithmes gloutons', 'Diviser pour régner', 'Programmation dynamique', 'Piles, files, ABR'];
const SK = [['types', 0, 'Types, division, chaînes'], ['boucles', 0, 'Tracer une boucle'], ['fonc', 0, 'Écrire une fonction'], ['objets', 1, 'static et instances'], ['classes', 1, 'Écrire une classe'], ['collections', 1, 'ArrayList'], ['tableaux', 1, 'Écrire sur les tableaux'],
  ['mesures', 2, 'Taille, hauteur, feuilles'], ['parcours', 2, 'Parcours d\'arbres'], ['methodes', 2, 'Méthodes récursives'], ['stations', 3, 'Glouton exact'], ['boites', 3, 'Glouton approché'], ['dicho', 4, 'Dichotomie'], ['fusion', 4, 'Tri fusion'], ['expo', 4, 'Exponentiation rapide'],
  ['edition', 5, 'Distance d\'édition'], ['monnaie', 5, 'Rendu de monnaie'], ['pyramide', 5, 'Chemin dans une pyramide'], ['pile', 6, 'Pile et file'], ['abr', 6, 'ABR : recherche et insertion'], ['suppr', 6, 'ABR : suppression']].map(([id, ch, name]) => ({ id, ch, name }));

const FICHES = [
  ['Bases de Java', '<p>Types explicites et fixes : int, double, char, boolean, String. Un ; après chaque instruction.</p>' + java('int[] t = new int[5];\nfor (int i = 0; i < t.length; i++) { ... }\nwhile (cond) { ... }\nif (a) { ... } else if (b) { ... } else { ... }\nstatic int f(int x) { return 2 * x; }') + '<p>int / int donne un int. i n\'existe pas après un for.</p>'],
  ['Objets et collections', '<p>Classe = modèle, objet = instance (new). Constructeur : même nom que la classe, sans type de retour. private : visible seulement dans la classe. static : partagé par la classe.</p>' + java('ArrayList<Integer> l = new ArrayList<>();\nl.add(3); l.get(0); l.size(); l.remove(0);\nHashMap<String,Integer> m = new HashMap<>();\nm.put("a", 1); m.get("a"); m.containsKey("a");\nfor (String k : m.keySet()) { ... }') + '<p>get et size en O(1), remove en O(n).</p>'],
  ['Arbres', '<p>Taille = nombre de nœuds. Hauteur = profondeur maximale ; arbre vide : −1. Binaire strict : tout nœud interne a 2 fils.</p><p>Induction : montrer P(∅), puis P(g) et P(d) ⇒ P((g, e, d)).</p><p>v(a) = n(a) + 1 et n(a) ≥ 2f(a) − 1.</p>'],
  ['Algorithmes gloutons', '<p>On construit la solution étape par étape en prenant le meilleur choix local, sans revenir en arrière. Rapide, mais pas toujours optimal.</p>'],
  ['Diviser pour régner', '<p>Diviser, régner (récursion), combiner. Sous-solutions utilisées une seule fois.</p><p>Dichotomie O(log n), exponentiation rapide O(log n), tri fusion O(n log n).</p>'],
  ['Programmation dynamique', '<p>1. Équation récursive. 2. Table (une case par sous-problème). 3. Remplissage dans un ordre compatible. Utile quand les mêmes sous-problèmes reviennent.</p><p>Ordonnancement pondéré : res[i] = max(res[p[i]] + poids[i], res[i−1]).</p>'],
  ['Piles, files, ABR', '<p>Pile : empiler, depiler, sommet. File : enfiler, defiler.</p><p>ABR : gauche &lt; racine &lt; droite. Recherche, insertion et suppression en O(hauteur). Des insertions triées donnent un arbre dégénéré.</p>']];

const PLAN = [['Exercice 1 · Java', [['types', 1], ['boucles', 2], ['objets', 1]], 4], ['Exercice 2 · Arbres', [['parcours', 2], ['methodes', 1]], 5], ['Exercice 3 · Gloutons et diviser pour régner', [['boites', 1], ['dicho', 1]], 5], ['Exercice 4 · Programmation dynamique et ABR', [['monnaie', 1], ['abr', 1]], 6]];
return { id: 'algo', dur: 5400, kicker: 'Algorithmique avancée · Java', title: 'Algo S3', lede: 'Du Java aux ABR, d\'après le cours de P. Rannou et le poly d\'exercices. Les questions de code se corrigent par comparaison avec la solution.', CH, SK, GEN, FICHES, PLAN, ANN: [] };
};
