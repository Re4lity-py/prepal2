/* Maths S3 (algèbre linéaire, ESIR CUPGE 2) : exercices créés d'après les chapitres 1 à 7, examens 2022 à 2025 retapés. */
window.DATA = H => {
const { Ch, Nn, Li, Ve, Pt, Sf, M, V } = H;
const ex = (title, q, items, corr) => ({ title, q, items, corr });
const nz = (g, a, b) => { let x = 0; while (!x) x = g.int(a, b); return x; };
const YN = (lab, b) => Ch(lab, [['o', 'Oui'], ['n', 'Non']], b ? 'o' : 'n');
const det2 = m => m[0][0] * m[1][1] - m[0][1] * m[1][0];
const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const app = (A, v) => A.map(r => r.reduce((s, x, k) => s + x * v[k], 0));
const mat = (g, n, m, a = -4, b = 4) => Array.from({ length: n }, () => Array.from({ length: m }, () => g.int(a, b)));
// matrice 2×2 à valeurs propres choisies : P diag(l1, l2) P⁻¹ avec det P = 1
const eig2 = (g, l1, l2) => { const k = nz(g, -2, 2), P = [[1, k], [1, k + 1]], Q = [[k + 1, -k], [-1, 1]]; return { A: mul(mul(P, [[l1, 0], [0, l2]]), Q), v1: [1, 1], v2: [k, k + 1] }; };
const GEN = {};

/* 1. logique et applications */
GEN.logique = (d, g) => {
  const a = g.int(2, 6);
  const L = [
    [`La négation de « \\(\\forall x\\in\\mathbb R,\\ x>${a}\\) » est :`, [['a', `\\(\\exists x,\\ x\\le ${a}\\)`], ['b', `\\(\\forall x,\\ x\\le ${a}\\)`], ['c', `\\(\\exists x,\\ x<${a}\\)`]], 'a', 'Non (pour tout) = il existe, et non (x > a) = x ≤ a.'],
    ['La contraposée de \\(P\\Rightarrow Q\\) est :', [['a', '\\(Q\\Rightarrow P\\)'], ['b', '\\(\\neg Q\\Rightarrow\\neg P\\)'], ['c', '\\(\\neg P\\Rightarrow\\neg Q\\)']], 'b', 'La contraposée est équivalente à l\'implication de départ.'],
    ['La négation de \\(P\\Rightarrow Q\\) est :', [['a', '\\(P\\wedge\\neg Q\\)'], ['b', '\\(\\neg P\\Rightarrow\\neg Q\\)'], ['c', '\\(\\neg P\\wedge Q\\)']], 'a', 'P ⇒ Q équivaut à (¬P) ∨ Q, de négation P ∧ ¬Q.']];
  const [q, o, r, w] = L[d];
  return ex('Logique', `<p>${q}</p>`, [Ch('réponse', o, r)], `<p>${w}</p>`);
};
GEN.applications = (d, g) => {
  const c = g.int(1, 5);
  const [f, i, s, w] = g.pick([
    [`f:\\mathbb R\\to\\mathbb R,\\ x\\mapsto x^2+${c}`, false, false, 'f(−1) = f(1), et les valeurs inférieures à la constante ne sont pas atteintes.'],
    [`f:\\mathbb R\\to\\mathbb R,\\ x\\mapsto ${c + 1}x-${c}`, true, true, 'Fonction affine non constante : bijective.'],
    ['f:\\mathbb R\\to\\mathbb R,\\ x\\mapsto e^x', true, false, 'Strictement croissante, mais ne prend que des valeurs positives.'],
    ['f:\\mathbb R\\to\\mathbb R,\\ x\\mapsto x^3-x', false, true, 'f(0) = f(1) = 0 ; continue avec limites −∞ et +∞.'],
    ['f:\\mathbb N\\to\\mathbb N,\\ n\\mapsto 2n', true, false, 'Les entiers impairs n\'ont pas d\'antécédent.']]);
  return ex('Injection, surjection', `<p>\\(${f}\\)</p>`, [YN('Injective ?', i), YN('Surjective ?', s), YN('Bijective ?', i && s)], `<p>${w}</p>`);
};

/* 2. géométrie */
GEN.vecteurs = (d, g) => {
  const n = d === 2 ? 3 : 2, u = Array.from({ length: n }, () => g.int(-5, 5)), v = Array.from({ length: n }, () => g.int(-5, 5)), ps = u.reduce((s, x, i) => s + x * v[i], 0);
  const items = [Nn('\\(\\vec u\\cdot\\vec v\\)', ps), Nn('\\(\\|\\vec u\\|^2\\)', u.reduce((s, x) => s + x * x, 0))];
  if (n === 3) items.push(Li('\\(\\vec u\\wedge\\vec v\\)', [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]));
  return ex('Produits de vecteurs', `<p>Base orthonormée directe : \\(\\vec u=${V(u)}\\), \\(\\vec v=${V(v)}\\).</p>`, items, '<p>Produit scalaire : somme des produits composante par composante. Deux vecteurs sont orthogonaux si ce produit est nul.</p>');
};
GEN.droite = (d, g) => {
  const x = g.int(-5, 5), y = g.int(-5, 5), a = nz(g, -4, 4), b = nz(g, -4, 4);
  return ex('Équation de droite', `<p>Droite passant par \\(M(${x},${y})\\) de vecteur directeur \\(\\vec w=(${a},${b})\\). Donne \\(\\alpha,\\beta,\\gamma\\) tels que \\(\\alpha x+\\beta y+\\gamma=0\\) (à un multiple près).</p>`, [Ve('\\(\\alpha ; \\beta ; \\gamma\\)', [b, -a, a * y - b * x])], `<p>\\(\\det(\\overrightarrow{MP},\\vec w)=0\\) donne \\(${b}(x-(${x}))-(${a})(y-(${y}))=0\\).</p>`);
};

/* 3. espaces vectoriels */
GEN.sev = (d, g) => {
  const a = nz(g, -4, 4), b = g.int(1, 5);
  const [e, ok, w] = g.pick([
    [`\\{(x,y,z)\\in\\mathbb R^3 : x+${b}y-z=0\\}`, true, 'Noyau d\'une forme linéaire.'], [`\\{(x,y)\\in\\mathbb R^2 : x+y=${b}\\}`, false, 'Ne contient pas le vecteur nul.'],
    ['\\{(x,y)\\in\\mathbb R^2 : xy=0\\}', false, '(1,0) + (0,1) = (1,1) n\'y est pas.'], [`\\{f\\in\\mathcal F(\\mathbb R,\\mathbb R) : f(${b})=0\\}`, true, 'Contient 0, stable par combinaison linéaire.'],
    [`\\{(x,y)\\in\\mathbb R^2 : y=${a}x^2\\}`, false, 'Une parabole n\'est pas stable par addition.'], ['\\{P\\in\\mathbb R_2[X] : P(1)=P\'(1)=0\\}', true, 'Intersection de deux noyaux : Vect((X−1)²).']]);
  return ex('Sous-espace vectoriel', `<p>\\(E=${e}\\)</p>`, [YN('E est-il un sous-espace vectoriel ?', ok)], `<p>${w} Il faut : E non vide (0 ∈ E) et stable par combinaison linéaire.</p>`);
};
GEN.famille = (d, g) => {
  const A = mat(g, 3, 3, -3, 3), dep = g.int(0, 1) === 1;
  if (dep) { const a = nz(g, -2, 2), b = g.int(-2, 2); A[2] = A[0].map((x, i) => a * x + b * A[1][i]); }
  const dt = det3(A), m = A; let rank = 3;
  if (!dt) { const minors = []; for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) for (const [k, l] of [[0, 1], [0, 2], [1, 2]]) minors.push(m[i][k] * m[j][l] - m[i][l] * m[j][k]); rank = minors.some(x => x) ? 2 : m.flat().some(x => x) ? 1 : 0; }
  return ex('Famille libre et rang', `<p>\\(v_1=${V(A[0])}\\), \\(v_2=${V(A[1])}\\), \\(v_3=${V(A[2])}\\).</p>`, [Nn('Déterminant', dt), Nn('Rang de la famille', rank), YN('Base de \\(\\mathbb R^3\\) ?', dt !== 0)], '<p>Trois vecteurs de R³ forment une base si et seulement si leur déterminant est non nul. Sinon on échelonne pour trouver le rang.</p>');
};
GEN.coord = (d, g) => {
  let u, v; do { u = [g.int(-4, 4), g.int(-4, 4)]; v = [g.int(-4, 4), g.int(-4, 4)]; } while (!(u[0] * v[1] - u[1] * v[0]));
  const a = nz(g, -3, 3), b = nz(g, -3, 3), w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
  return ex('Coordonnées dans une base', `<p>Donne les coordonnées de \\(w=${V(w)}\\) dans la base \\(u_1=${V(u)}\\), \\(u_2=${V(v)}\\).</p>`, [Li('\\((\\alpha ; \\beta)\\)', [a, b])], `<p>On résout \\(\\alpha u_1+\\beta u_2=w\\) : \\(\\alpha=${a}\\), \\(\\beta=${b}\\).</p>`);
};

/* 4. applications linéaires */
GEN.image = (d, g) => {
  const A = mat(g, d ? 3 : 2, 2), x = [g.int(-4, 4), g.int(-4, 4)], y = app(A, x);
  return ex('Matrice d\'une application linéaire', `<p>\\(f(e_1)=${V(A.map(r => r[0]))}\\) et \\(f(e_2)=${V(A.map(r => r[1]))}\\).</p>`, [Li(`\\(f(${x})\\)`, y)], `<p>Les images des vecteurs de base sont les colonnes : \\(${M(A)}\\). On applique la matrice à \\(${V(x)}\\).</p>`);
};
GEN.noyau = (d, g) => {
  const a = g.int(-3, 3), b = g.int(-3, 3), r1 = [1, 0, -a], r2 = [0, 1, -b], k = nz(g, -3, 3), r3 = r1.map((x, i) => x + k * r2[i]);
  const A = d ? [r1.map((x, i) => x + r2[i]), r2, r3] : [r1, r2, r3];
  return ex('Noyau et rang', `<p>\\(A=${M(A)}\\)</p>`, [Ve('Un vecteur qui engendre \\(\\ker f\\)', [a, b, 1]), Nn('Rang de A', 2), YN('f est-elle bijective ?', false)], `<p>On résout \\(AX=0\\) : \\(\\ker f=\\mathrm{Vect}${V([a, b, 1])}\\). Théorème du rang : rang = 3 − 1 = 2.</p>`);
};
GEN.polylin = (d, g) => {
  const c = nz(g, -3, 3);
  return ex('Application sur les polynômes', `<p>\\(g(P)=P+(${c}-X)P'\\) sur \\(\\mathbb R_2[X]\\), base \\((1,X,X^2)\\).</p>`, [Li('\\(g(X)\\) : coefficients \\((1 ; X ; X^2)\\)', [c, 0, 0]), Li('\\(g(X^2)\\)', [0, 2 * c, -1]), Nn('Rang de g', 2)], `<p>\\(g(1)=1\\), \\(g(X)=${c}\\), \\(g(X^2)=${2 * c}X-X^2\\). Les deux premières images sont colinéaires.</p>`);
};

/* 5. matrices */
GEN.produit = (d, g) => {
  const n = d === 2 ? 3 : 2, A = mat(g, n, n, -3, 3), B = mat(g, n, n, -3, 3), P = mul(A, B);
  return ex('Produit de matrices', `<p>\\(A=${M(A)}\\), \\(B=${M(B)}\\)</p>`, P.map((r, i) => Li(`Ligne ${i + 1} de \\(AB\\)`, r)), `<p>\\(AB=${M(P)}\\)</p>`);
};
GEN.inverse = (d, g) => {
  let A; do { A = mat(g, 2, 2); } while (!det2(A));
  const t = det2(A), [[a, b], [c, e]] = A, I = [[e / t, -b / t], [-c / t, a / t]];
  return ex('Inverse 2×2', `<p>\\(A=${M(A)}\\). Les fractions sont acceptées (ex : -3/4).</p>`, [Nn('\\(\\det A\\)', t), Li('Ligne 1 de \\(A^{-1}\\)', I[0]), Li('Ligne 2 de \\(A^{-1}\\)', I[1])], `<p>\\(A^{-1}=\\dfrac1{${t}}${M([[e, -b], [-c, a]])}\\)</p>`);
};
GEN.passage = (d, g) => {
  const l1 = nz(g, -4, 4); let l2; do { l2 = g.int(-4, 4); } while (l2 === l1);
  const E = eig2(g, l1, l2);
  return ex('Changement de base', `<p>\\(A=${M(E.A)}\\), \\(u_1=${V(E.v1)}\\), \\(u_2=${V(E.v2)}\\). Donne la matrice \\(A'=P^{-1}AP\\) dans la base \\((u_1,u_2)\\).</p>`, [Li('Ligne 1 de \\(A\'\\)', [l1, 0]), Li('Ligne 2 de \\(A\'\\)', [0, l2])], `<p>\\(Au_1=${l1}u_1\\) et \\(Au_2=${l2}u_2\\), donc \\(A'\\) est diagonale.</p>`);
};

/* 6. déterminants et systèmes */
GEN.det = (d, g) => {
  const A = mat(g, d ? 3 : 2, d ? 3 : 2);
  const v = d ? det3(A) : det2(A);
  return ex('Déterminant', `<p>\\(A=${M(A)}\\)</p>`, [Nn('\\(\\det A\\)', v), YN('A est-elle inversible ?', v !== 0)], `<p>\\(\\det A=${v}\\). Développer suivant la ligne ou la colonne qui a le plus de zéros.</p>`);
};
GEN.gauss = (d, g) => {
  const s = [g.int(-4, 4), g.int(-4, 4), g.int(-4, 4)], a = nz(g, -2, 2), b = nz(g, -2, 2), c = nz(g, -2, 2);
  const U = [[1, g.int(-3, 3), g.int(-3, 3)], [0, 1, g.int(-3, 3)], [0, 0, nz(g, -3, 3)]], A = mul([[1, 0, 0], [a, 1, 0], [b, d ? c : 0, 1]], U), y = app(A, s), v = ['x', 'y', 'z'];
  const eq = (r, k) => r.map((x, i) => `${x < 0 ? '-' : i ? '+' : ''}${Math.abs(x)}${v[i]}`).join(' ') + ' = ' + y[k];
  return ex('Méthode de Gauss', `<p>\\[\\begin{cases}${A.map(eq).join('\\\\')}\\end{cases}\\]</p>`, [Li('\\((x ; y ; z)\\)', s)], `<p>Après élimination, on remonte le système triangulaire : \\((x,y,z)=${V(s)}\\).</p>`);
};
GEN.parametre = (d, g) => {
  const p = g.int(1, 4);
  return ex('Système à paramètre', `<p>\\[\\begin{cases}x+y-z=2\\\\x+2y+z=3\\\\x+y+(k^2-${p * p + 1})z=k+${2 - p}\\end{cases}\\]</p>`, [Li('Les deux valeurs de k sans solution unique (croissantes)', [-p, p]), Ch(`Pour \\(k=${p}\\)`, [['0', 'aucune solution'], ['i', 'une infinité'], ['1', 'une seule']], 'i'), Ch(`Pour \\(k=${-p}\\)`, [['0', 'aucune solution'], ['i', 'une infinité'], ['1', 'une seule']], '0')], `<p>\\(L_3-L_1\\) : \\((k^2-${p * p})z=k-${p}\\). Si \\(k=${p}\\) : \\(0=0\\). Si \\(k=${-p}\\) : \\(0=${-2 * p}\\), impossible.</p>`);
};
GEN.lu = (d, g) => {
  const l = [nz(g, -3, 3), nz(g, -3, 3), nz(g, -3, 3)], U = [[nz(g, 1, 3), g.int(-3, 3), g.int(-3, 3)], [0, nz(g, -3, 3), g.int(-3, 3)], [0, 0, nz(g, -3, 3)]], A = mul([[1, 0, 0], [l[0], 1, 0], [l[1], l[2], 1]], U);
  return ex('Factorisation LU', `<p>\\(A=${M(A)}=LU\\) avec des 1 sur la diagonale de \\(L\\).</p>`, [Li('\\((l_{21} ; l_{31} ; l_{32})\\)', l), Li('Diagonale de \\(U\\)', [U[0][0], U[1][1], U[2][2]])], `<p>\\(L=${M([[1, 0, 0], [l[0], 1, 0], [l[1], l[2], 1]])}\\), \\(U=${M(U)}\\)</p>`);
};

/* 7. réduction */
GEN.vp = (d, g) => {
  const l1 = g.int(-4, 3), l2 = l1 + g.int(1, 4), E = eig2(g, l1, l2);
  const items = [Li('Valeurs propres (croissantes)', [l1, l2])];
  if (d) items.push(Ve(`Un vecteur propre pour \\(${l1}\\)`, E.v1), Ve(`Un vecteur propre pour \\(${l2}\\)`, E.v2));
  return ex('Éléments propres', `<p>\\(A=${M(E.A)}\\)</p>`, items, `<p>\\(\\chi_A(\\lambda)=\\lambda^2-(${l1 + l2})\\lambda+(${l1 * l2})\\). Vecteurs propres : ${V(E.v1)} et ${V(E.v2)}.</p>`);
};
GEN.diag = (d, g) => {
  const a = g.int(1, 4), b = a + g.int(1, 3), same = g.int(0, 1) === 1, k = nz(g, -3, 3), eps = same ? 0 : k;
  const A = [[a, eps, d ? g.int(-3, 3) : 0], [0, a, 0], [0, 0, b]];
  return ex('Diagonalisable ?', `<p>\\(A=${M(A)}\\)</p>`, [Nn(`Multiplicité algébrique de \\(${a}\\)`, 2), Nn(`Multiplicité géométrique de \\(${a}\\)`, same ? 2 : 1), YN('A est-elle diagonalisable ?', same)], `<p>Matrice triangulaire. \\(\\dim E_{${a}}=3-\\mathrm{rg}(A-${a}I)=${same ? 2 : 1}\\). Diagonalisable si et seulement si chaque multiplicité géométrique égale la multiplicité algébrique.</p>`);
};
GEN.puissance = (d, g) => {
  const l = g.int(2, 3), n = g.int(3, 5);
  if (d === 2) return ex('Exponentielle d\'un bloc de Jordan', `<p>\\(J=${M([[l, 1], [0, l]])}\\). On écrit \\(e^J=e^{c}${M([[1, 'm'], [0, 1]])}\\).</p>`, [Nn('\\(c\\)', l), Nn('\\(m\\)', 1)], `<p>\\(J=${l}I+N\\) avec \\(N^2=0\\) : \\(e^J=e^{${l}}(I+N)\\).</p>`);
  return ex('Puissance d\'un bloc de Jordan', `<p>\\(J=${M([[l, 1], [0, l]])}\\)</p>`, [Li(`Ligne 1 de \\(J^{${n}}\\)`, [l ** n, n * l ** (n - 1)]), Li(`Ligne 2 de \\(J^{${n}}\\)`, [0, l ** n])], '<p>\\(J^n=\\lambda^nI+n\\lambda^{n-1}N\\) car \\(N^2=0\\).</p>');
};
GEN.isometrie = (d, g) => {
  const [m, ok, dt] = g.pick([['\\frac15\\begin{pmatrix}3&-4\\\\4&3\\end{pmatrix}', true, 1], ['\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}', true, -1], ['\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}', false, 1], ['\\frac15\\begin{pmatrix}3&4\\\\4&-3\\end{pmatrix}', true, -1], ['\\begin{pmatrix}2&0\\\\0&\\frac12\\end{pmatrix}', false, 1]]);
  return ex('Matrices orthogonales', `<p>\\(Q=${m}\\)</p>`, [YN('Q est-elle orthogonale ?', ok), Nn('\\(\\det Q\\)', dt)], '<p>Orthogonale : \\(Q^TQ=I\\), colonnes orthonormées. Un déterminant égal à ±1 ne suffit pas.</p>');
};

const CH = ['Logique et applications', 'Géométrie', 'Espaces vectoriels', 'Applications linéaires', 'Matrices', 'Systèmes linéaires', 'Réduction'];
const SK = [['logique', 0, 'Quantificateurs et implications'], ['applications', 0, 'Injection, surjection'], ['vecteurs', 1, 'Produits scalaire et vectoriel'], ['droite', 1, 'Droites affines'], ['sev', 2, 'Sous-espaces vectoriels'], ['famille', 2, 'Famille libre, rang'], ['coord', 2, 'Coordonnées dans une base'],
  ['image', 3, 'Image par une application linéaire'], ['noyau', 3, 'Noyau et rang'], ['polylin', 3, 'Applications sur les polynômes'], ['produit', 4, 'Produit de matrices'], ['inverse', 4, 'Inverse'], ['passage', 4, 'Changement de base'], ['det', 5, 'Déterminant'], ['gauss', 5, 'Méthode de Gauss'], ['parametre', 5, 'Système à paramètre'], ['lu', 5, 'Factorisation LU'],
  ['vp', 6, 'Valeurs et vecteurs propres'], ['diag', 6, 'Diagonalisation'], ['puissance', 6, 'Puissances et exponentielle'], ['isometrie', 6, 'Matrices orthogonales']].map(([id, ch, name]) => ({ id, ch, name }));

const FICHES = [
  ['Logique et applications', '<p>\\(\\neg(\\forall x,P)=\\exists x,\\neg P\\). \\(P\\Rightarrow Q\\) équivaut à \\(\\neg Q\\Rightarrow\\neg P\\) ; sa négation est \\(P\\wedge\\neg Q\\).</p><p>Injective : \\(f(x)=f(y)\\Rightarrow x=y\\). Surjective : tout élément de l\'arrivée a un antécédent.</p>'],
  ['Géométrie', '<p>\\(u\\cdot v=\\sum u_iv_i\\). \\(u\\wedge v\\) est orthogonal à u et v. Droite : \\(\\det(\\overrightarrow{MP},w)=0\\).</p>'],
  ['Espaces vectoriels', '<p>Sous-espace : contient 0 et stable par combinaison linéaire. Base = libre et génératrice. \\(E=F\\oplus G\\) si \\(F\\cap G=\\{0\\}\\) et \\(\\dim F+\\dim G=\\dim E\\).</p>'],
  ['Applications linéaires', '<p>\\(\\dim E=\\dim\\ker f+\\mathrm{rg} f\\). Injective ⇔ \\(\\ker f=\\{0\\}\\). Les colonnes de la matrice sont les images des vecteurs de base.</p>'],
  ['Matrices', '<p>\\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\). Changement de base : \\(A\'=P^{-1}AP\\), les colonnes de P sont les nouveaux vecteurs.</p>'],
  ['Systèmes linéaires', '<p>Gauss : triangulariser puis remonter. Avec un paramètre, ne jamais diviser par une expression qui peut être nulle. Cramer ⇔ \\(\\det A\\neq0\\). \\(A=LU\\), L à diagonale 1 : \\(Ly=b\\) puis \\(Ux=y\\).</p>'],
  ['Réduction', '<p>\\(\\chi_A(\\lambda)=\\det(A-\\lambda I)\\). \\(1\\le\\) mult. géométrique \\(\\le\\) mult. algébrique ; diagonalisable si égalité partout (et χ scindé). Sinon Jordan : \\((A-\\lambda I)w=v\\). \\(e^A=Pe^JP^{-1}\\). Symétrique réelle ⇒ diagonalisable en base orthonormée.</p>']];

/* ---------- examens retapés (corrigés rédigés pour ce site, pas les corrigés officiels) ---------- */
const P = (q, items, corr) => ({ q: `<p>${q}</p>`, items, corr: corr ? `<p>${corr}</p>` : '' });
const S = (sol, pts, sk) => Sf('rédige ta réponse', sol, pts, sk);
const N = (it, pts, sk) => Pt(it, pts, sk);
const annale = (id, title, exos) => ({ id, title, sub: 'Maths 3 · ESIR', dur: 7200, rules: 'Durée 2 h. Le découpage des points par question est indicatif.', exos });
const ANN = [
  annale('ex2025', 'Examen du 18/12/2025', [
    { title: 'Exercice 1', parts: [
      P(`\\(f\\) a pour matrice dans la base canonique de \\(\\mathbb R^4\\) : \\[A=${M([[-1, -1, 0, 0], [0, 0, 0, 0], [-2, 0, -1, 1], [-1, 0, 0, 0]])}\\] 1) Donner \\(a\\) tel que \\(\\ker f=\\mathrm{Vect}(a)\\).`, [N(Ve('\\(a\\)', [0, 0, 1, 1]), 1, 'noyau')], '\\(x=y=0\\) et \\(t=z\\).'),
      P('2) Déterminer \\(b\\) tel que \\(f(b)=a\\). 3) Déterminer \\(c\\neq0\\) tel que \\(f(c)=-c\\).', [S('Par exemple \\(b=(-1,1,0,-1)\\) (défini à un élément du noyau près).', 1, 'gauss'), N(Ve('\\(c\\)', [0, 0, 1, 0]), 1, 'vp')]),
      P('4) \\(d=(-1,0,0,-1)\\) : montrer que \\(B\'=(a,b,c,d)\\) est une base. 5) Exprimer \\(f(d)\\) dans \\(B\'\\). 6) Matrice \\(T\\) de \\(f\\) dans \\(B\'\\).', [S('Déterminant non nul, ou famille libre de 4 vecteurs.', 1, 'famille'), N(Li('Coordonnées de \\(f(d)\\) dans \\((a,b,c,d)\\), avec \\(b=(-1,1,0,-1)\\)', [0, 0, 1, -1]), 1, 'coord'), S(`\\(T=${M([[0, 1, 0, 0], [0, 0, 0, 0], [0, 0, -1, 1], [0, 0, 0, -1]])}\\)`, 1, 'passage')]),
      P('7) Rang de \\(A\\) ? 8) Multiplicités des valeurs propres.', [N(Nn('Rang', 3), 0.5, 'noyau'), S('Valeurs propres 0 et −1, chacune de multiplicité algébrique 2 et géométrique 1.', 1, 'diag')]),
      P('9) \\(v=(2,-1,-1,1)\\) : montrer que \\((v,f(v),f^2(v),f^3(v))\\) est une base. 10) Montrer \\(f^4(v)=-2f^3(v)-f^2(v)\\) et donner la matrice \\(C\\). 11) \\(C\\) et \\(T\\) semblables. 12) Calculer \\(\\exp(T)\\).', [S('Calculer les itérés et vérifier que le déterminant est non nul.', 0.5, 'famille'), S(`\\(C=${M([[0, 0, 0, 0], [1, 0, 0, 0], [0, 1, 0, -1], [0, 0, 1, -2]])}\\)`, 1, 'passage'), S('C et T représentent le même endomorphisme dans deux bases : \\(T=R^{-1}CR\\) avec R la matrice de passage de B″ à B′.', 1, 'passage'), S(`\\(e^T=${M([[1, 1, 0, 0], [0, 1, 0, 0], [0, 0, 'e^{-1}', 'e^{-1}'], [0, 0, 0, 'e^{-1}']])}\\)`, 1, 'puissance')])] },
    { title: 'Exercice 2', parts: [P('\\(g(P)=P+(1-X)P\'\\) sur \\(\\mathbb R_2[X]\\). 1) Montrer que g est un endomorphisme. 2) Matrice dans \\((1,X,X^2)\\). 3) Noyau et image. 4) Supplémentaires ?', [S('g est linéaire (la dérivation l\'est) et \\(\\deg g(P)\\le2\\).', 1, 'polylin'), S(`\\(${M([[1, 1, 0], [0, 0, 2], [0, 0, -1]])}\\)`, 1, 'polylin'), S('\\(\\ker g=\\mathrm{Vect}(1-X)\\), \\(\\mathrm{Im}\\,g=\\mathrm{Vect}(1,2X-X^2)\\).', 2, 'noyau'), N(YN('\\(\\ker g\\) et \\(\\mathrm{Im}\\,g\\) supplémentaires ?', true), 1, 'sev')])] },
    { title: 'Exercice 3', parts: [
      P('1) Résoudre par Gauss : \\(x+2y+3z=a,\\ x+3y+8z=b,\\ x+2y+2z=c\\).', [S('\\(x=10a-2b-7c,\\ y=-6a+b+5c,\\ z=a-c\\).', 2, 'gauss')]),
      P('2) Résoudre selon \\(k\\) : \\(x+y-z=2,\\ x+2y+z=3,\\ x+y+(k^2-5)z=k\\).', [S('\\(k\\neq\\pm2\\) : \\(\\left(\\frac{k+5}{k+2},\\frac{k}{k+2},\\frac1{k+2}\\right)\\). \\(k=2\\) : \\((1+3t,1-2t,t)\\). \\(k=-2\\) : aucune solution.', 2, 'parametre')])] }]),
  annale('ex2024', 'Examen du 16/12/2024', [
    { title: 'Exercice 1', parts: [
      P(`\\[C=${M([[4, 'a', 2], [0, 2, 0], [-1, 'b', 1]])}\\] 1) Polynôme caractéristique, spectre, multiplicités algébriques.`, [N(Li('Valeurs propres avec répétition (croissantes)', [2, 2, 3]), 2, 'vp')], '\\(\\chi(\\lambda)=(2-\\lambda)^2(3-\\lambda)\\).'),
      P('2) Sous-espaces propres selon a et b. 3) Quand C est-elle diagonalisable ?', [S('\\(E_3=\\mathrm{Vect}(-2,0,1)\\). Si \\(a=-2b\\) : \\(E_2\\) est le plan \\(x-by+z=0\\) ; sinon \\(E_2=\\mathrm{Vect}(1,0,-1)\\).', 2, 'vp'), S('Diagonalisable si et seulement si \\(a=-2b\\).', 1, 'diag')]),
      P('4) f est-elle inversible ? Noyau et image.', [S('\\(\\det C=12\\neq0\\) : inversible, \\(\\ker f=\\{0\\}\\), \\(\\mathrm{Im} f=\\mathbb R^3\\).', 1, 'det')]),
      P('5) Pour \\((a,b)=(6,3)\\), trouver w tel que \\((C-2I)w=(1,0,-1)^T\\). 6) Formes de Jordan pour \\((6,3)\\) et \\((6,-3)\\), bases et matrices de passage.', [S('Par exemple \\(w=(3/4,-1/12,0)\\).', 1, 'gauss'), S(`\\((6,3)\\) : base \\(((1,0,-1),w,(-2,0,1))\\), \\(A=${M([[2, 1, 0], [0, 2, 0], [0, 0, 3]])}\\). \\((6,-3)\\) : base \\(((1,0,-1),(-3,1,0),(-2,0,1))\\), \\(A=\\mathrm{diag}(2,2,3)\\). P a ces vecteurs en colonnes.`, 2, 'passage')]),
      P('7-8) Résoudre par Gauss \\(4x+ay+2z=0,\\ 2y=2,\\ -x+by+z=b\\). 9) Pour \\(b=2024\\), quelle valeur de a pour que \\((1,1,1)\\) soit solution ?', [S('\\((x,y,z)=(-a/6,\\ 1,\\ -a/6)\\).', 2, 'gauss'), N(Nn('\\(a\\)', -6), 1, 'parametre')])] },
    { title: 'Exercice 2', parts: [
      P('1) \\(f(e_1)=(8,2)\\), \\(f(e_2)=(-6,1)\\) : matrice, noyau, image. 2) Sous-espaces propres supplémentaires ? 3) \\(\\exp(A)\\).', [S(`\\(A=${M([[8, -6], [2, 1]])}\\), noyau nul, image \\(\\mathbb R^2\\).`, 1.5, 'image'), S('\\(E_4=\\mathrm{Vect}(3,2)\\), \\(E_5=\\mathrm{Vect}(2,1)\\), supplémentaires.', 1.5, 'vp'), S(`\\(e^A=${M([['-3e^4+4e^5', '6e^4-6e^5'], ['-2e^4+2e^5', '4e^4-3e^5']])}\\)`, 1.5, 'puissance')]),
      P('4) \\(g(e_1)=(2,1,3)\\), \\(g(e_2)=(-1,0,7)\\) : matrice de g et \\(g(x,y)\\).', [S(`\\(${M([[2, -1], [1, 0], [3, 7]])}\\), \\(g(x,y)=(2x-y,\\ x,\\ 3x+7y)\\).`, 1.5, 'image')])] },
    { title: 'Exercice 3', parts: [P('\\(E=\\{P\\in\\mathbb R_2[X] : P(1)=P\'(1)=0\\}\\). Base de E, puis base d\'un supplémentaire F.', [S('\\(E=\\mathrm{Vect}((X-1)^2)\\), par exemple \\(F=\\mathrm{Vect}(1,X)\\).', 2, 'sev')])] }]),
  annale('ex2023', 'Examen du 21/12/2023', [
    { title: 'Exercice 1', parts: [
      P(`\\[A=${M([[-2, -2, 2, 6], [1, 3, -1, -2], [-5, -3, 5, 10], [1, 1, -1, -1]])}\\] 1) Base du noyau. 2) Base de l'image. 3) Supplémentaires ?`, [N(Ve('Vecteur du noyau', [1, 0, 1, 0]), 1, 'noyau'), S('\\(\\mathrm{Im} f\\) de dimension 3, par exemple les colonnes 1, 2 et 3.', 1, 'noyau'), N(YN('\\(\\ker f\\oplus\\mathrm{Im} f=\\mathbb R^4\\) ?', true), 1, 'sev')]),
      P('4) \\(w_4=(2,0,0,1)\\) est propre : valeur propre ? 5-6) Polynôme caractéristique, valeurs et sous-espaces propres.', [N(Nn('Valeur propre de \\(w_4\\)', 1), 1, 'vp'), S('\\(\\chi=\\lambda(\\lambda-1)(\\lambda-2)^2\\). \\(E_0=\\mathrm{Vect}(1,0,1,0)\\), \\(E_1=\\mathrm{Vect}(2,0,0,1)\\), \\(E_2=\\mathrm{Vect}(0,1,1,0)\\).', 2, 'vp'), S('2 a pour multiplicité algébrique 2 et géométrique 1 : non diagonalisable.', 1, 'diag')]),
      P('7) Forme de Jordan C et base \\(B\'\\). 8) \\(\\exp(C)\\) et \\(\\exp(A)\\).', [S(`\\(w_1=(0,1,1,0)\\), \\(w_2=(0,3,0,1)\\), \\(w_3=(1,0,1,0)\\), \\(w_4\\) ; \\(C=${M([[2, 1, 0, 0], [0, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1]])}\\)`, 2, 'passage'), S(`\\(e^C=${M([['e^2', 'e^2', 0, 0], [0, 'e^2', 0, 0], [0, 0, 1, 0], [0, 0, 0, 'e']])}\\), \\(e^A=Pe^CP^{-1}\\).`, 1, 'puissance')])] },
    { title: 'Exercice 2', parts: [P('f : rotation d\'angle \\(\\pi/2\\) autour de \\(e_3\\) ; g : symétrie orthogonale d\'axe \\(e_3\\). Matrices de f, g, \\(f\\circ g\\) ; montrer que \\(f\\circ g\\) est une isométrie.', [S(`\\(F=${M([[0, -1, 0], [1, 0, 0], [0, 0, 1]])}\\), \\(G=\\mathrm{diag}(-1,-1,1)\\)`, 2, 'image'), S(`\\(FG=${M([[0, 1, 0], [-1, 0, 0], [0, 0, 1]])}\\)`, 1, 'produit'), S('\\((FG)^TFG=I\\).', 1, 'isometrie')])] },
    { title: 'Exercice 3', parts: [
      P('\\(x-y-z=1,\\ -x+2y-mz=-3,\\ 2x-y+(m-1)z=2m+2\\). 1-2) Gauss et résolution selon m. 3) Rang et noyau.', [S('\\(m\\neq-1\\) : \\((m+1,\\ m-1,\\ 1)\\), un point. \\(m=-1\\) : droite \\((-1,-2,0)+t(1,0,1)\\).', 3, 'parametre'), S('\\(m\\neq-1\\) : rang 3, noyau nul. \\(m=-1\\) : rang 2, \\(\\ker=\\mathrm{Vect}(1,0,1)\\).', 1, 'noyau')]),
      P('4) Pour \\(m=2\\), décomposition LU.', [N(Li('\\((l_{21};l_{31};l_{32})\\)', [-1, 2, 1]), 1, 'lu'), N(Li('Diagonale de U', [1, 1, 6]), 1, 'lu')])] }]),
  annale('ex2022', 'Examen du 16/12/2022', [
    { title: 'Exercice 1', parts: [
      P('\\(u_1=3e_1+e_2\\), \\(u_2=e_1+2e_2\\). 1) Base ? Orthogonaux (base orthonormée) ? 2) Coordonnées de \\(w=2e_1+3e_2\\) dans \\((u_1,u_2)\\).', [N(YN('\\(u_1\\perp u_2\\) ?', false), 1, 'vecteurs'), N(Li('Coordonnées de w', [0.2, 1.4]), 1, 'coord')], '\\(\\det=5\\neq0\\) : c\'est une base.'),
      P('3) Droite passant par \\(M(-1,2)\\) de vecteur directeur w.', [N(Ve('\\(\\alpha;\\beta;\\gamma\\) de \\(\\alpha x+\\beta y+\\gamma=0\\)', [3, -2, 7]), 1, 'droite')]),
      P('4-6) \\(f(e_i)=u_i\\) : matrice A, automorphisme, noyau, image, matrice \\(A\'\\) dans \\((u_1,u_2)\\).', [S(`\\(A=${M([[3, 1], [1, 2]])}\\), \\(\\det=5\\).`, 1, 'image'), S('Noyau nul, image \\(\\mathbb R^2\\).', 1, 'noyau'), S('Ici \\(P=A\\), donc \\(A\'=P^{-1}AP=A\\).', 1, 'passage')])] },
    { title: 'Exercice 2', parts: [P(`\\[A=${M([[2, 1, 0, 0], [0, 2, 0, 0], [0, 0, 3, 0], [0, 0, 0, 4]])},\\ B=${M([[5, 0, 0, 0], [3, 4, 0, 0], [-2, 2, 1, 0], [6, 3, 0, 2]])},\\ C=${M([[2, 0, 0, 0], [0, 2, 0, 0], [0, 0, 3, 1], [0, 0, 0, 4]])}\\] Diagonalisables ? Bases.`, [N(YN('A diagonalisable ?', false), 1, 'diag'), N(YN('B diagonalisable ?', true), 1, 'diag'), N(YN('C diagonalisable ?', true), 1, 'diag'), S('A : base canonique (e₂ complète e₁ : \\((A-2I)e_2=e_1\\)).', 1, 'vp'), S('B (5, 4, 1, 2) : \\((1,3,1,5)\\), \\((0,6,4,9)\\), \\(e_3\\), \\(e_4\\).', 1, 'vp'), S('C : \\(e_1\\), \\(e_2\\), \\(e_3\\), \\((0,0,1,1)\\).', 1, 'vp')])] },
    { title: 'Exercice 3', parts: [P('1) \\(E=\\{f : f(2022)=0\\}\\) est un espace vectoriel. 2) \\(F=\\mathrm{Vect}((1,1,1,1),(1,0,0,-1))\\), \\(G=\\mathrm{Vect}((0,1,1,0),(0,0,-1,0))\\) supplémentaires ?', [S('Sous-espace de \\(\\mathcal F(\\mathbb R,\\mathbb R)\\) : contient 0, stable par combinaison.', 1, 'sev'), N(YN('F et G supplémentaires ?', true), 1, 'famille')])] },
    { title: 'Exercice 4', parts: [
      P('\\(x+y+z=3,\\ x+my+z=5-2m,\\ x+m^2y-mz=4+m\\). 1-2) Gauss, résolution selon m, géométrie. 3) Rang et noyau.', [S('\\(m\\neq\\pm1\\) : point \\((4+2m,-2,1-2m)\\). \\(m=1\\) : droite \\(x+y=4, z=-1\\). \\(m=-1\\) : droite \\(y=-2, x+z=5\\).', 3, 'parametre'), S('Rang 3 sauf pour \\(m=\\pm1\\) (rang 2) : noyau \\(\\mathrm{Vect}(1,-1,0)\\) si m = 1, \\(\\mathrm{Vect}(1,0,-1)\\) si m = −1.', 1, 'noyau')]),
      P('4) (subsidiaire) Pour \\(m=2\\), décomposition LU.', [N(Li('\\((l_{21};l_{31};l_{32})\\)', [1, 1, 3]), 1, 'lu'), N(Li('Diagonale de U', [1, 1, -3]), 1, 'lu')])] }])];

const PLAN = [['Exercice 1 · Réduction', [['vp', 1], ['diag', 1], ['puissance', 1]], 9], ['Exercice 2 · Applications linéaires', [['noyau', 1], ['polylin', 1]], 6], ['Exercice 3 · Systèmes', [['gauss', 1], ['parametre', 1]], 5]];
return { id: 'ma3', dur: 7200, kicker: 'Maths 3 · Algèbre linéaire', title: 'Maths S3', lede: 'Les 7 chapitres du poly, avec des exercices créés pour le site et les examens de 2022 à 2025.', CH, SK, GEN, FICHES, PLAN, ANN };
};
