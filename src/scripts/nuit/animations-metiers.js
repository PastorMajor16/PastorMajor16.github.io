// ---------------------------------------------------------------------------
// « SEPT MÉTIERS » : une mini-vidéo animée par métier (canvas 2D, en boucle)
//   reseau · vr · commercial · sourcing · projet · marketing · oratoire
// Chaque animation est dessinée sur une scène de 640 × 400, mise à l'échelle du canvas.
// Elle ne tourne que si le métier est ouvert ET visible à l'écran.
// ---------------------------------------------------------------------------
const R = '#e10a33', J = '#ffb703', B = '#2156f3', N = '#16244a', W = '#f7f8fb', G = '#8f97ad', L = '#2a3150';
const LW = 640, LH = 400;
// Traduction anglaise des libellés dessinés (la page anglaise appelle lancerAnimations('en'))
let EN = false;
const DICO = {"RÉSEAU D'ENTREPRISE SÉCURISÉ":"SECURE COMPANY NETWORK","Poste":"Workstation","Serveur":"Server","Commutateur":"Switch","Routeur":"Router","Pare-feu":"Firewall","BLOQUÉ":"BLOCKED","trafic autorisé (chiffré)":"allowed traffic (encrypted)","tentative d'intrusion":"intrusion attempt","PLANIFICATION DE TRAJECTOIRE 3D":"3D TRAJECTORY PLANNING","DÉPART":"START","CIBLE":"TARGET","Exploration de l'espace…":"Exploring the space…","Meilleure trajectoire trouvée":"Best trajectory found","Suivi de la trajectoire":"Following the trajectory","DU BESOIN DU CLIENT À LA SIGNATURE":"FROM CLIENT NEED TO SIGNED DEAL","Besoin":"Need","Analyse":"Analysis","Offre":"Proposal","Signé":"Signed","Contrats signés":"Signed contracts","DE L'USINE AU CLIENT":"FROM FACTORY TO CLIENT","CHINE":"CHINA","Usine":"Factory","Qualité":"Quality","Port de départ":"Departure port","Port d'arrivée":"Arrival port","Livré au client ✓":"Delivered to client ✓","PILOTAGE DE PROJET":"PROJECT STEERING","Cadrage":"Scoping","Planification":"Planning","Mobilisation de l'équipe":"Team mobilisation","Exécution":"Execution","Suivi-évaluation":"Monitoring & evaluation","Clôture & bilan":"Closure & review","aujourd'hui":"today","avancement":"progress","Délais":"Deadlines","respectés":"met","suivis":"tracked","maîtrisé":"under control","mesuré ✓":"measured ✓","en cours":"in progress","CONTENU · PORTÉE · ENGAGEMENT":"CONTENT · REACH · ENGAGEMENT","NOUVEAU":"NEW","projet ✦":"project ✦","Abonnés":"Followers","Portée des publications":"Post reach","Engagement en hausse ↑":"Engagement rising ↑","CONVAINCRE · INSPIRER · FÉDÉRER":"CONVINCE · INSPIRE · UNITE","Convaincre":"Convince","Inspirer":"Inspire","Fédérer":"Unite"};
const tr = (s) => (EN ? DICO[s] ?? s : s);

// ---------- outils de dessin ----------
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function texte(c, t, x, y, { taille = 15, poids = 600, couleur = W, align = 'center', police = 'Barlow' } = {}) {
  c.font = `${poids} ${Math.round(taille * 1.2)}px ${police}, Segoe UI, sans-serif`; c.fillStyle = couleur; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(tr(t), x, y);
}
function lueur(c, x, y, r, couleur, a = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, couleur); g.addColorStop(1, 'transparent');
  c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
}
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function coche(c, x, y, s, couleur = '#22c55e', a = 1) {
  c.globalAlpha = a; c.fillStyle = couleur; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = s / 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s * .45, y); c.lineTo(x - s * .1, y + s * .38); c.lineTo(x + s * .5, y - s * .35); c.stroke(); c.globalAlpha = 1;
}
function long(pts) { let d = 0; for (let i = 1; i < pts.length; i++) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return d; }
function surChemin(pts, p) {   // point à la fraction p d'une ligne brisée
  const tot = long(pts); let d = p * tot;
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (d <= s) { const k = s ? d / s : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; }
    d -= s;
  }
  return pts[pts.length - 1];
}
function fond(c) {   // fond commun : dégradé nuit + grille légère
  const g = c.createLinearGradient(0, 0, 0, LH); g.addColorStop(0, '#0f1222'); g.addColorStop(1, '#090b14'); c.fillStyle = g; c.fillRect(0, 0, LW, LH);
  c.strokeStyle = 'rgba(255,255,255,.035)'; c.lineWidth = 1;
  for (let x = 0; x < LW; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, LH); c.stroke(); }
  for (let y = 0; y < LH; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(LW, y); c.stroke(); }
}
function titre(c, t, couleur = J) { texte(c, t, 22, 26, { taille: 14, poids: 700, couleur, align: 'left' }); }

// ---------- 1. RÉSEAUX : paquets, routeurs, pare-feu ----------
function reseau(c, t, m) {
  fond(c); titre(c, 'RÉSEAU D\'ENTREPRISE SÉCURISÉ');
  const n = { pc1: [70, 110], pc2: [70, 200], pc3: [70, 290], srv: [200, 330], sw: [200, 200], rt: [325, 200], fw: [450, 200], web: [575, 200] };
  const liens = [['pc1', 'sw'], ['pc2', 'sw'], ['pc3', 'sw'], ['srv', 'sw'], ['sw', 'rt'], ['rt', 'fw'], ['fw', 'web']];
  c.lineWidth = 3; c.strokeStyle = L; liens.forEach(([a, b]) => { c.beginPath(); c.moveTo(...n[a]); c.lineTo(...n[b]); c.stroke(); });
  // paquets
  m.paquets ??= []; m.prochain ??= 0; m.bloques ??= [];
  if (t > m.prochain) {
    const pcs = ['pc1', 'pc2', 'pc3', 'srv'], pc = pcs[Math.floor(Math.random() * 4)], mal = Math.random() < .35;
    const chemin = mal ? [n.web, n.fw] : (Math.random() < .5 ? [n[pc], n.sw, n.rt, n.fw, n.web] : [n.web, n.fw, n.rt, n.sw, n[pc]]);
    m.paquets.push({ chemin, t0: t, duree: mal ? 1.1 : 2.2, mal });
    m.prochain = t + .28;
  }
  m.paquets = m.paquets.filter((p) => {
    const k = (t - p.t0) / p.duree;
    if (k >= 1) { if (p.mal) m.bloques.push(t); return false; }
    const [x, y] = surChemin(p.chemin, p.mal ? k * .93 : k);
    lueur(c, x, y, 16, p.mal ? 'rgba(225,10,51,.8)' : 'rgba(255,183,3,.7)');
    rr(c, x - 7, y - 5, 14, 10, 3); c.fillStyle = p.mal ? R : J; c.fill();
    return true;
  });
  m.bloques = m.bloques.filter((b) => t - b < .7);
  // nœuds
  const boite = ([x, y], lib, coul, icone) => {
    rr(c, x - 34, y - 26, 68, 52, 14); c.fillStyle = '#161a2e'; c.fill(); c.strokeStyle = coul; c.lineWidth = 2; c.stroke();
    texte(c, icone, x, y - 4, { taille: 20 }); texte(c, lib, x, y + 40, { taille: 13, couleur: G });
  };
  ['pc1', 'pc2', 'pc3'].forEach((k) => boite(n[k], 'Poste', B, '🖥'));
  boite(n.srv, 'Serveur', B, '🗄'); boite(n.sw, 'Commutateur', B, '⇄'); boite(n.rt, 'Routeur', J, '⟳');
  boite(n.web, 'Internet', G, '🌐');
  // pare-feu : rougit à chaque attaque bloquée
  const alerte = m.bloques.length ? 1 - (t - m.bloques[m.bloques.length - 1]) / .7 : 0;
  lueur(c, n.fw[0], n.fw[1], 70, 'rgba(225,10,51,.55)', alerte);
  rr(c, n.fw[0] - 34, n.fw[1] - 34, 68, 68, 16); c.fillStyle = alerte > .1 ? '#3a0a15' : '#161a2e'; c.fill(); c.strokeStyle = R; c.lineWidth = 3; c.stroke();
  texte(c, '🛡', n.fw[0], n.fw[1] - 2, { taille: 28 }); texte(c, 'Pare-feu', n.fw[0], n.fw[1] + 48, { taille: 13, couleur: R, poids: 700 });
  m.bloques.forEach((b) => { const k = (t - b) / .7; texte(c, 'BLOQUÉ', n.fw[0] + 50, n.fw[1] - 50 - k * 20, { taille: 13, poids: 800, couleur: `rgba(225,10,51,${1 - k})` }); });
  // légende
  rr(c, 22, 360, 9, 7, 2); c.fillStyle = J; c.fill(); texte(c, 'trafic autorisé (chiffré)', 38, 364, { taille: 12, couleur: G, align: 'left' });
  rr(c, 200, 360, 9, 7, 2); c.fillStyle = R; c.fill(); texte(c, 'tentative d\'intrusion', 216, 364, { taille: 12, couleur: G, align: 'left' });
}

// ---------- 2. RÉALITÉ VIRTUELLE : planification de trajectoire 3D (arbre RRT) ----------
function preparerRRT() {
  let s = 7; const alea = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const obs = [[-1.2, 4, 1.25], [2, 2.8, 1], [1.2, 6.8, 1.3], [-3, 7.4, .95], [3.4, 5.6, .7]];
  const libre = (x, z) => obs.every(([ox, oz, r]) => Math.hypot(x - ox, z - oz) > r + .25);
  const segLibre = (a, b) => { for (let k = 0; k <= 1; k += .1) if (!libre(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)) return false; return true; };
  const debut = [-4, .8], but = [4, 9.2], noeuds = [{ p: debut, parent: -1 }];
  for (let i = 0; i < 1500; i++) {
    const cible = alea() < .12 ? but : [-5 + alea() * 10, alea() * 10];
    let best = 0, bd = 1e9; noeuds.forEach((nd, k) => { const d = Math.hypot(nd.p[0] - cible[0], nd.p[1] - cible[1]); if (d < bd) { bd = d; best = k; } });
    const a = noeuds[best].p, d = Math.min(.6, bd), nx = a[0] + (cible[0] - a[0]) / bd * d, nz = a[1] + (cible[1] - a[1]) / bd * d;
    if (!libre(nx, nz) || !segLibre(a, [nx, nz])) continue;
    noeuds.push({ p: [nx, nz], parent: best });
    if (Math.hypot(nx - but[0], nz - but[1]) < .6) { noeuds.push({ p: but, parent: noeuds.length - 1 }); break; }
  }
  const chemin = []; for (let k = noeuds.length - 1; k >= 0; k = noeuds[k].parent) chemin.unshift(noeuds[k].p);
  return { obs, noeuds, chemin, debut, but };
}
let RRT = null;
function vr(c, t) {
  RRT ??= preparerRRT();
  fond(c); titre(c, 'PLANIFICATION DE TRAJECTOIRE 3D', '#7aa2ff');
  const proj = (x, z, y = 0) => { const f = 1 / (z + 4); return [320 + x * 224 * f, 92 + (2.6 - y) * 400 * f]; };
  // sol en perspective
  c.strokeStyle = 'rgba(122,162,255,.18)'; c.lineWidth = 1;
  for (let x = -5; x <= 5; x++) { c.beginPath(); c.moveTo(...proj(x, 0)); c.lineTo(...proj(x, 10)); c.stroke(); }
  for (let z = 0; z <= 10; z++) { c.beginPath(); c.moveTo(...proj(-5, z)); c.lineTo(...proj(5, z)); c.stroke(); }
  const cycle = 9, k = t % cycle;
  const nVisibles = Math.floor(clamp(k / 3.2) * RRT.noeuds.length);
  // arbre exploré
  c.strokeStyle = 'rgba(33,86,243,.55)'; c.lineWidth = 1.2;
  for (let i = 1; i < nVisibles; i++) { const nd = RRT.noeuds[i], pa = RRT.noeuds[nd.parent].p; c.beginPath(); c.moveTo(...proj(pa[0], pa[1])); c.lineTo(...proj(nd.p[0], nd.p[1])); c.stroke(); }
  // obstacles (colonnes)
  [...RRT.obs].sort((a, b) => b[1] - a[1]).forEach(([ox, oz, r]) => {
    const [x0, y0] = proj(ox, oz), [x1, y1] = proj(ox, oz, 2.2), w = r * 224 / (oz + 4);
    const g = c.createLinearGradient(x0 - w, 0, x0 + w, 0); g.addColorStop(0, '#1c2140'); g.addColorStop(.5, '#2c3360'); g.addColorStop(1, '#141830');
    c.fillStyle = g; c.fillRect(x0 - w, y1, w * 2, y0 - y1);
    c.beginPath(); c.ellipse(x1, y1, w, w * .28, 0, 0, 7); c.fillStyle = '#3a4380'; c.fill();
    c.beginPath(); c.ellipse(x0, y0, w, w * .28, 0, 0, Math.PI); c.strokeStyle = '#3a4380'; c.lineWidth = 1; c.stroke();
  });
  // meilleur chemin
  const pChemin = clamp((k - 3.2) / 1);
  if (pChemin > 0) {
    const pts = RRT.chemin.map(([x, z]) => proj(x, z, .02));
    c.strokeStyle = J; c.lineWidth = 3.5; c.shadowColor = J; c.shadowBlur = 12; c.beginPath();
    const nb = Math.max(2, Math.floor(pts.length * pChemin)); pts.slice(0, nb).forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); c.shadowBlur = 0;
  }
  // départ / arrivée
  const [sx, sy] = proj(...RRT.debut), [gx, gy] = proj(...RRT.but);
  lueur(c, sx, sy, 20, 'rgba(225,10,51,.8)'); texte(c, 'DÉPART', sx, sy + 18, { taille: 12, poids: 800, couleur: R });
  lueur(c, gx, gy, 18, 'rgba(34,197,94,.8)'); texte(c, 'CIBLE', gx, gy - 16, { taille: 12, poids: 800, couleur: '#22c55e' });
  // le drone suit le chemin
  const pDrone = clamp((k - 4.3) / 3.6);
  if (pDrone > 0) {
    const [x, z] = surChemin(RRT.chemin, ease(pDrone)), h = .9 + Math.sin(t * 6) * .05;
    const [ox, oy] = proj(x, z), [dx, dy] = proj(x, z, h);
    c.beginPath(); c.ellipse(ox, oy, 10, 3, 0, 0, 7); c.fillStyle = 'rgba(0,0,0,.5)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(ox, oy); c.lineTo(dx, dy); c.stroke(); c.setLineDash([]);
    lueur(c, dx, dy, 24, 'rgba(255,183,3,.9)'); c.fillStyle = W; c.beginPath(); c.arc(dx, dy, 5, 0, 7); c.fill();
    [-1, 1].forEach((s) => { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(dx + s * 9 - 5, dy - 7, 10, 2); });
  }
  const etape = k < 3.2 ? 'Exploration de l\'espace…' : k < 4.3 ? 'Meilleure trajectoire trouvée' : 'Suivi de la trajectoire';
  rr(c, 410, 350, 208, 30, 15); c.fillStyle = 'rgba(33,86,243,.25)'; c.fill(); texte(c, etape, 514, 365, { taille: 13, poids: 700 });
}

// ---------- 3. TECHNICO-COMMERCIAL : du besoin à la signature ----------
function commercial(c, t, m) {
  fond(c); titre(c, 'DU BESOIN DU CLIENT À LA SIGNATURE');
  const etapes = ['Besoin', 'Analyse', 'Solution', 'Offre', 'Signé'], xs = etapes.map((_, i) => 74 + i * 123), y = 120;
  c.strokeStyle = L; c.lineWidth = 4; c.beginPath(); c.moveTo(xs[0], y); c.lineTo(xs[4], y); c.stroke();
  etapes.forEach((e, i) => {
    rr(c, xs[i] - 50, y - 22, 100, 44, 22); c.fillStyle = i === 4 ? 'rgba(34,197,94,.2)' : '#161a2e'; c.fill();
    c.strokeStyle = i === 4 ? '#22c55e' : [B, B, J, J][i]; c.lineWidth = 2; c.stroke(); texte(c, e, xs[i], y, { taille: 15, poids: 700 });
  });
  // clients en cours (un toutes les 1,1 s, 4 s de parcours)
  const periode = 1.1, duree = 4;
  m.signes ??= 0; m.dernier ??= -1;
  const nFin = Math.floor((t - duree) / periode); if (nFin > m.dernier) { m.signes += nFin - m.dernier; m.dernier = nFin; }
  for (let i = Math.max(0, Math.floor((t - duree) / periode)); i <= Math.floor(t / periode); i++) {
    const k = (t - i * periode) / duree; if (k < 0 || k > 1) continue;
    const x = xs[0] + (xs[4] - xs[0]) * k, yy = y + 46 + (i % 3) * 18;
    c.globalAlpha = k > .92 ? (1 - k) / .08 : 1;
    c.beginPath(); c.arc(x, yy, 8, 0, 7); c.fillStyle = [R, J, B][i % 3]; c.fill(); c.globalAlpha = 1;
    if (k > .97) texte(c, '+1', x, yy - 26, { taille: 16, poids: 800, couleur: '#22c55e' });
  }
  // courbe des contrats signés
  const ox = 60, oy = 360, w = 400, h = 120;
  c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + w, oy); c.moveTo(ox, oy); c.lineTo(ox, oy - h); c.stroke();
  c.strokeStyle = '#22c55e'; c.lineWidth = 3; c.beginPath();
  const pts = 40; for (let i = 0; i <= pts; i++) { const xx = ox + (w * i) / pts, v = (i / pts) * (t % 12) / 12; const yy = oy - h * (v * .9 + Math.sin(i * .9) * .03 * v); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
  c.stroke();
  texte(c, 'Contrats signés', ox, oy - h - 14, { taille: 13, couleur: G, align: 'left' });
  rr(c, 490, 250, 126, 110, 22); c.fillStyle = 'rgba(34,197,94,.14)'; c.fill(); c.strokeStyle = 'rgba(34,197,94,.6)'; c.stroke();
  texte(c, String(m.signes), 553, 295, { taille: 46, poids: 800, couleur: '#22c55e', police: 'Barlow Condensed' }); texte(c, 'clients', 553, 335, { taille: 14, couleur: G });
}

// ---------- 4. SOURCING : de l'usine en Chine au client au Burkina ----------
function sourcing(c, t) {
  fond(c); titre(c, 'DE L\'USINE AU CLIENT');
  // deux rives
  rr(c, 18, 70, 170, 300, 24); c.fillStyle = 'rgba(255,183,3,.08)'; c.fill(); texte(c, 'CHINE', 103, 92, { taille: 14, poids: 800, couleur: J });
  rr(c, 452, 70, 170, 300, 24); c.fillStyle = 'rgba(225,10,51,.08)'; c.fill(); texte(c, 'BURKINA FASO', 537, 92, { taille: 14, poids: 800, couleur: R });
  // mer
  c.fillStyle = 'rgba(33,86,243,.12)'; c.fillRect(188, 220, 264, 150);
  c.strokeStyle = 'rgba(122,162,255,.35)'; c.lineWidth = 1.5;
  for (let r = 0; r < 4; r++) { c.beginPath(); for (let x = 190; x <= 450; x += 6) { const yy = 250 + r * 30 + Math.sin(x * .05 + t * 2 + r) * 4; x === 190 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
  const pts = [[70, 160], [140, 160], [140, 250], [200, 250], [440, 250], [500, 250], [500, 160], [570, 160]];
  c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); c.setLineDash([]);
  // étapes
  const etapes = [[70, 160, '🏭', 'Usine', 0], [140, 210, '🔍', 'Qualité', .14], [200, 250, '⚓', 'Port de départ', .25], [440, 250, '⚓', 'Port d\'arrivée', .72], [500, 205, '🚚', 'Transport', .82], [570, 160, '🏪', 'Client', 1]];
  const cycle = 9, k = (t % cycle) / (cycle - 1.2), p = ease(clamp(k)) ;
  etapes.forEach(([x, y, ic, lib, seuil]) => {
    const ok = p >= seuil - .001;
    rr(c, x - 24, y - 24, 48, 48, 14); c.fillStyle = ok ? '#1d2440' : '#141829'; c.fill(); c.strokeStyle = ok ? J : L; c.lineWidth = 2; c.stroke();
    texte(c, ic, x, y, { taille: 22 }); texte(c, lib, x, y + 38, { taille: 12, couleur: ok ? W : G, poids: 700 });
    if (ok && seuil > 0) coche(c, x + 22, y - 22, 9, '#22c55e');
  });
  // la marchandise : conteneur, puis bateau, puis camion
  const [x, y] = surChemin(pts, p), enMer = p > .27 && p < .7;
  lueur(c, x, y, 26, 'rgba(255,183,3,.6)');
  texte(c, enMer ? '🚢' : p > .74 ? '🚚' : '📦', x, y - 4, { taille: enMer ? 34 : 26 });
  if (k > 1) { rr(c, 230, 120, 180, 40, 20); c.fillStyle = 'rgba(34,197,94,.2)'; c.fill(); texte(c, 'Livré au client ✓', 320, 140, { taille: 16, poids: 800, couleur: '#22c55e' }); }
}

// ---------- 5. MANAGEMENT DE PROJET : planning, jalons, avancement ----------
function projet(c, t) {
  fond(c); titre(c, 'PILOTAGE DE PROJET');
  const taches = [['Cadrage', 0, .18, R], ['Planification', .12, .22, J], ['Mobilisation de l\'équipe', .28, .2, B], ['Exécution', .4, .38, R], ['Suivi-évaluation', .45, .48, J], ['Clôture & bilan', .86, .14, B]];
  const ox = 190, w = 330, oy = 70, hl = 46, cycle = 9, cur = clamp((t % cycle) / (cycle - 1.5));
  // colonnes de semaines
  for (let s = 0; s <= 10; s++) { const x = ox + (w * s) / 10; c.strokeStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.moveTo(x, oy - 10); c.lineTo(x, oy + hl * 6); c.stroke(); }
  taches.forEach(([nom, d, l, coul], i) => {
    const y = oy + i * hl + 12;
    texte(c, nom, 22, y + 10, { taille: 14, couleur: W, align: 'left' });
    rr(c, ox + w * d, y, w * l, 20, 10); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill();
    const rempli = clamp((cur - d) / l);
    if (rempli > 0) { rr(c, ox + w * d, y, Math.max(20, w * l * rempli), 20, 10); c.fillStyle = coul; c.fill(); }
    // jalon
    const jx = ox + w * (d + l) + 14, fait = rempli >= 1;
    c.save(); c.translate(jx, y + 10); c.rotate(Math.PI / 4); c.fillStyle = fait ? '#22c55e' : '#2a3150'; c.fillRect(-6, -6, 12, 12); c.restore();
  });
  // curseur « aujourd'hui »
  const cx = ox + w * cur; c.strokeStyle = W; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(cx, oy - 14); c.lineTo(cx, oy + hl * 6); c.stroke(); c.setLineDash([]);
  rr(c, cx - 38, oy - 34, 76, 22, 11); c.fillStyle = W; c.fill(); texte(c, 'aujourd\'hui', cx, oy - 23, { taille: 12, couleur: '#0b0c11', poids: 700 });
  // anneau d'avancement
  const ax = 590, ay = 150, pc = Math.round(cur * 100);
  c.lineWidth = 10; c.strokeStyle = '#1d2238'; c.beginPath(); c.arc(ax, ay, 34, 0, 7); c.stroke();
  c.strokeStyle = '#22c55e'; c.lineCap = 'round'; c.beginPath(); c.arc(ax, ay, 34, -Math.PI / 2, -Math.PI / 2 + cur * Math.PI * 2); c.stroke(); c.lineCap = 'butt';
  texte(c, pc + '%', ax, ay, { taille: 20, poids: 800, police: 'Barlow Condensed' }); texte(c, 'avancement', ax, ay + 52, { taille: 12, couleur: G });
  const kpi = [['Délais', cur > .5 ? 'respectés' : 'suivis'], ['Budget', 'maîtrisé'], ['Impact', cur > .9 ? 'mesuré ✓' : 'en cours']];
  kpi.forEach(([a, b], i) => { rr(c, 548, 230 + i * 44, 84, 36, 12); c.fillStyle = '#161a2e'; c.fill(); texte(c, a, 590, 241 + i * 44, { taille: 11, couleur: G }); texte(c, b, 590, 256 + i * 44, { taille: 12, poids: 700 }); });
}

// ---------- 6. MARKETING : une publication qui décolle ----------
function marketing(c, t, m) {
  fond(c); titre(c, 'CONTENU · PORTÉE · ENGAGEMENT');
  // téléphone
  const px = 70, py = 58, pw = 170, ph = 320;
  rr(c, px, py, pw, ph, 26); c.fillStyle = '#05060a'; c.fill(); c.strokeStyle = '#2a3150'; c.lineWidth = 3; c.stroke();
  rr(c, px + 12, py + 40, pw - 24, 150, 16);
  const g = c.createLinearGradient(px, py + 40, px + pw, py + 190); g.addColorStop(0, R); g.addColorStop(.5, J); g.addColorStop(1, B); c.fillStyle = g; c.fill();
  texte(c, 'NOUVEAU', px + pw / 2, py + 100, { taille: 22, poids: 800, police: 'Barlow Condensed' }); texte(c, 'projet ✦', px + pw / 2, py + 126, { taille: 15, poids: 700 });
  [0, 1, 2].forEach((i) => { rr(c, px + 14, py + 206 + i * 18, (pw - 28) * [1, .8, .55][i], 8, 4); c.fillStyle = '#1d2238'; c.fill(); });
  texte(c, '♥', px + 28, py + 278, { taille: 20, couleur: R }); texte(c, '💬', px + 62, py + 278, { taille: 16 }); texte(c, '↗', px + 94, py + 278, { taille: 18, couleur: G });
  // cœurs qui s'envolent
  m.coeurs ??= []; m.p ??= 0;
  if (t > m.p) { m.coeurs.push({ t0: t, x: px + 28 + Math.random() * 30, d: (Math.random() - .5) * 60, coul: [R, J, '#ff5a8a'][Math.floor(Math.random() * 3)] }); m.p = t + .18; }
  m.coeurs = m.coeurs.filter((h) => { const k = (t - h.t0) / 2.2; if (k > 1) return false;
    texte(c, '♥', h.x + h.d * k + Math.sin(k * 9) * 6, py + 260 - k * 230, { taille: 16 + k * 10, couleur: h.coul }); return true; });
  // statistiques
  const k = (t % 10) / 10, abonnes = Math.round(12000 + ease(k * 1.2) * 3000);
  texte(c, 'Abonnés', 300, 92, { taille: 14, couleur: G, align: 'left' });
  texte(c, abonnes.toLocaleString(EN ? 'en-US' : 'fr-FR'), 300, 128, { taille: 46, poids: 800, police: 'Barlow Condensed', align: 'left' });
  texte(c, 'Portée des publications', 300, 182, { taille: 14, couleur: G, align: 'left' });
  const barres = [.35, .5, .42, .66, .58, .8, 1];
  barres.forEach((v, i) => {
    const hb = 130 * v * ease(clamp(k * 2 - i * .1)); rr(c, 300 + i * 44, 350 - hb, 30, hb, 8); c.fillStyle = i === barres.length - 1 ? J : i % 2 ? B : R; c.fill();
  });
  rr(c, 470, 70, 150, 34, 17); c.fillStyle = 'rgba(34,197,94,.18)'; c.fill(); texte(c, 'Engagement en hausse ↑', 545, 87, { taille: 13, poids: 800, couleur: '#22c55e' });
}

// ---------- 7. ART ORATOIRE : une voix qui porte et convainc ----------
function oratoire(c, t) {
  fond(c); titre(c, 'CONVAINCRE · INSPIRER · FÉDÉRER');
  const cycle = 8, k = (t % cycle) / cycle;
  // orateur au pupitre
  const sx = 110, sy = 220;
  lueur(c, sx, sy - 40, 90, 'rgba(255,183,3,.25)');
  c.fillStyle = W; c.beginPath(); c.arc(sx, sy - 70, 22, 0, 7); c.fill();
  rr(c, sx - 32, sy - 44, 64, 80, 26); c.fill();
  rr(c, sx - 52, sy + 10, 104, 90, 14); c.fillStyle = R; c.fill(); texte(c, 'C·A·K', sx, sy + 52, { taille: 16, poids: 800 });
  c.strokeStyle = G; c.lineWidth = 3; c.beginPath(); c.moveTo(sx + 24, sy + 10); c.lineTo(sx + 36, sy - 30); c.stroke(); c.fillStyle = G; c.beginPath(); c.arc(sx + 37, sy - 34, 6, 0, 7); c.fill();
  // ondes de voix
  for (let i = 0; i < 5; i++) {
    const r = ((t * 120 + i * 70) % 350); c.strokeStyle = `rgba(255,183,3,${.6 * (1 - r / 350)})`; c.lineWidth = 3;
    c.beginPath(); c.arc(sx + 40, sy - 34, r, -.55, .55); c.stroke();
  }
  // forme d'onde
  c.strokeStyle = J; c.lineWidth = 2; c.beginPath();
  for (let x = 0; x < 150; x += 3) { const a = Math.sin(x * .2 + t * 12) * Math.sin(x * .05 + t * 3) * 18 * (1 - x / 160); x ? c.lineTo(170 + x, 330 + a) : c.moveTo(170, 330 + a); }
  c.stroke();
  // public : les têtes s'allument quand la voix les atteint
  const cols = 6, rows = 4;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const x = 380 + q * 40, y = 110 + r * 56, seuil = (q + r * .5) / (cols + rows * .5);
    const conquis = k * 1.3 > seuil;
    c.fillStyle = conquis ? [J, R, B][(q + r) % 3] : '#2a3150';
    c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); rr(c, x - 12, y + 12, 24, 22, 10); c.fill();
  }
  const mots = [['Convaincre', .18, 420, 78], ['Inspirer', .45, 560, 78], ['Fédérer', .72, 490, 360]];
  mots.forEach(([m, s, x, y]) => { const a = clamp((k - s) * 6); if (!a) return; c.globalAlpha = a;
    rr(c, x - 56, y - 16, 112, 32, 16); c.fillStyle = 'rgba(255,183,3,.18)'; c.fill(); texte(c, m, x, y, { taille: 15, poids: 800, couleur: J }); c.globalAlpha = 1; });
}

const DESSINS = { reseau, vr, commercial, sourcing, projet, marketing, oratoire };

export function lancerAnimations(langue = 'fr') {
  EN = langue === 'en';
  const canvases = [...document.querySelectorAll('canvas[data-anim]')];
  const etat = new Map();
  const io = new IntersectionObserver((es) => es.forEach((e) => { etat.get(e.target).vis = e.isIntersecting; }));
  canvases.forEach((c) => { etat.set(c, { vis: false, t0: performance.now(), mem: {} }); io.observe(c); });
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function dessiner(c, maintenant) {
    const s = etat.get(c), r = c.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio);
    if (r.width < 20 || r.height < 20) return;
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const ctx = c.getContext('2d'); ctx.setTransform(w / LW, 0, 0, h / LH, 0, 0);
    DESSINS[c.dataset.anim](ctx, reduit ? 6 : (maintenant - s.t0) / 1000, s.mem);
  }
  function boucle(maintenant) {
    canvases.forEach((c) => { const s = etat.get(c); if (s.vis && c.closest('.service')?.classList.contains('ouvert')) dessiner(c, maintenant); });
    if (!reduit) requestAnimationFrame(boucle);
  }
  requestAnimationFrame(boucle);
  // quand on ouvre un métier, son animation repart du début
  document.querySelectorAll('.service button').forEach((b) => b.addEventListener('click', () => {
    const c = b.closest('.service').querySelector('canvas[data-anim]'); if (c) { const s = etat.get(c); s.t0 = performance.now(); s.mem = {}; }
    if (reduit) setTimeout(() => canvases.forEach((c) => dessiner(c, performance.now())), 600);
  }));
}
