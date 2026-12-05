// ---------------------------------------------------------------------------
// MES TRAJETS : globe 3D aux couleurs Nuit-Mosaïque (Three.js + GSAP ScrollTrigger)
//   1. les points des continents s'assemblent en globe ;
//   2. la carte du Burkina Faso se dessine (contour + remplissage), puis ses villes s'allument ;
//   3. un AVION décolle de Ouagadougou et vole jusqu'à Shanghai sur la ligne rouge ;
//   4. la carte de la Chine se dessine, puis ses villes s'allument région par région,
//      chacune avec sa petite description ;
//   5. recul final : les deux pays et toutes les villes brillent.
// Données : villes.json (à corriger librement) et carte-pays.json (scripts/generer-carte-pays.mjs).
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENTREES } from './effets.js';
import terres from '../../data/globe-points.json';
import carte from '../../data/carte-pays.json';
import donnees from '../../data/villes.json';
const D = Math.PI / 180;
const ROUGE = new THREE.Color('#e10a33'), JAUNE = new THREE.Color('#ffb703'), BLEU = new THREE.Color('#2156f3');
const FINALES = new Set(['Ouagadougou', 'Beijing', 'Shanghai', 'Guangzhou', 'Urumqi', 'Lhasa', 'Harbin', 'Chengdu']);
const GRANDES = new Set(['Ouagadougou', 'Bobo-Dioulasso', 'Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen', 'Chengdu', 'Chongqing', 'Wuhan', "Xi'an",
  'Harbin', 'Urumqi', 'Lhasa', 'Kunming', 'Hong Kong', 'Yiwu', 'Hangzhou', 'Sanya', 'Kashgar', 'Dalian']);
// Où regarde la caméra pour chaque région de Chine [lat, lon, distance]
const VUES = { 'Nord-Est': [44, 124, 1.55], 'Nord': [39, 114, 1.55], 'Est': [32.5, 119, 1.45], 'Centre': [30.5, 113.5, 1.5],
  'Nord-Ouest': [38, 95, 2.2], 'Sud-Ouest': [28, 101, 1.85], 'Sud': [23.5, 113, 1.55] };

const xyz = (lat, lon, r = 1) => {
  const phi = (90 - lat) * D, th = (lon + 180) * D;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};
const distKm = (a, b) => Math.hypot(a[1] - b[1], (a[2] - b[2]) * Math.cos(a[1] * D));

export function lancerGlobe({ reduit, textes: T, lang }) {
  const panneau = document.getElementById('tj-panneau'), canvas = document.getElementById('tj-canvas');
  const EN = lang === 'en';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.005, 100);
  const globe = new THREE.Group(); scene.add(globe);
  const monde = new THREE.Group(); globe.add(monde);
  monde.add(new THREE.Mesh(new THREE.SphereGeometry(0.985, 64, 64), new THREE.MeshBasicMaterial({ color: '#0d1122' })));

  // ---------- Points lumineux (continents, et remplissage des deux pays) ----------
  function nuage(liste, r, couleurs, taille, dispersion) {
    const n = liste.length, pos = new Float32Array(n * 3), dep = new Float32Array(n * 3), alea = new Float32Array(n), coul = new Float32Array(n * 3);
    liste.forEach(([la, lo], i) => {
      xyz(la, lo, r).toArray(pos, i * 3);
      new THREE.Vector3().randomDirection().multiplyScalar(dispersion ? 2.5 + Math.random() * 4 : r).toArray(dep, i * 3);
      alea[i] = Math.random(); couleurs(Math.random()).toArray(coul, i * 3);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('depart', new THREE.BufferAttribute(dep, 3));
    geo.setAttribute('alea', new THREE.BufferAttribute(alea, 1)); geo.setAttribute('couleur', new THREE.BufferAttribute(coul, 3));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { assemble: { value: dispersion ? 0 : 1 }, revele: { value: dispersion ? 1 : 0 }, temps: { value: 0 }, taille: { value: taille * renderer.getPixelRatio() } },
      vertexShader: `attribute vec3 depart; attribute float alea; attribute vec3 couleur; uniform float assemble; uniform float revele; uniform float temps; uniform float taille;
        varying vec3 vC; varying float vF; varying float vS; varying float vR;
        void main(){
          float a = clamp(assemble*1.6 - alea*0.6, 0.0, 1.0); a = 1.0 - pow(1.0 - a, 3.0);
          vec4 mv = modelViewMatrix * vec4(mix(depart, position, a), 1.0);
          vC = couleur; vS = 0.6 + 0.4*sin(temps*2.0 + alea*50.0);
          vR = clamp(revele*1.5 - alea*0.5, 0.0, 1.0);
          vF = dot(normalize(normalMatrix*position), vec3(0.0,0.0,1.0));
          gl_PointSize = taille * (0.75 + alea*0.5) * clamp(3.0 / -mv.z, 0.0, 2.6) * (0.4 + 0.6*vR);
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vF; varying float vS; varying float vR;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          gl_FragColor = vec4(vC * vS, smoothstep(0.5, 0.1, d) * (0.15 + 0.85*smoothstep(-0.15, 0.5, vF)) * vR); }`,
    });
    const pts = new THREE.Points(geo, mat); monde.add(pts); return mat;
  }
  const gris = new THREE.Color('#7f8bb0');
  const matTerre = nuage(terres, 1.002, (r) => (r < .04 ? ROUGE : r < .08 ? JAUNE : r < .14 ? BLEU : gris), 3, true);
  const matChine = nuage(carte.points.chine, 1.004, (r) => (r < .7 ? JAUNE : new THREE.Color('#ffd86b')), 3.6, false);
  const matBurkina = nuage(carte.points.burkina, 1.004, (r) => (r < .55 ? ROUGE : r < .8 ? new THREE.Color('#ff5a6e') : JAUNE), 1.5, false);

  // ---------- Contours des deux pays : ils se dessinent comme au crayon ----------
  function contour(anneaux, couleur) {
    const lignes = anneaux.map((a) => {
      const pts = a.map(([lo, la]) => xyz(la, lo, 1.006));
      const geo = new THREE.BufferGeometry().setFromPoints(pts); geo.setDrawRange(0, 0);
      const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: couleur, transparent: true, opacity: 1, blending: THREE.AdditiveBlending }));
      monde.add(l); return { geo, n: pts.length };
    });
    return (p) => lignes.forEach((l) => l.geo.setDrawRange(0, Math.floor(l.n * p)));
  }
  const traceChine = contour(carte.contours.chine, '#ffd86b');
  const traceBurkina = contour(carte.contours.burkina, '#ff3355');

  // ---------- Halo, anneaux, étoiles ----------
  const matHalo = new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { opacite: { value: 0 } },
    vertexShader: `varying vec3 vN; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vY = normal.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float opacite; varying vec3 vN; varying float vY;
      void main(){ float i = pow(max(0.0, 0.66 - dot(vN, vec3(0.0,0.0,1.0))), 3.0);
        vec3 c = mix(vec3(0.88,0.04,0.2), vec3(0.13,0.34,0.95), smoothstep(-0.6,0.6,vY));
        gl_FragColor = vec4(c, 1.0) * i * 1.1 * opacite; }`,
  });
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.18, 64, 64), matHalo));
  const anneaux = [[1.32, ROUGE, .5], [1.44, JAUNE, -.35], [1.56, BLEU, .2]].map(([r, c, inc], i) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, .003, 8, 200), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .45, blending: THREE.AdditiveBlending }));
    m.rotation.x = Math.PI / 2 + inc; m.rotation.y = i * .8; globe.add(m); return m;
  });
  const nE = 1400, pE = new Float32Array(nE * 3);
  for (let i = 0; i < nE; i++) new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 20).toArray(pE, i * 3);
  const geoE = new THREE.BufferGeometry(); geoE.setAttribute('position', new THREE.BufferAttribute(pE, 3));
  scene.add(new THREE.Points(geoE, new THREE.PointsMaterial({ color: '#8f9bbd', size: .05, transparent: true, opacity: .7 })));

  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,220,120,.6)'); r.addColorStop(1, 'rgba(255,183,3,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();

  // ---------- Villes : un point sur la carte ; seule la ville du moment est mise en avant ----------
  const boite = document.getElementById('tj-etiquettes');
  const ouaga = donnees.burkina[0];
  const burkina = [...donnees.burkina].sort((a, b) => distKm(ouaga, a) - distKm(ouaga, b)); // en partant de Ouaga
  const villes = [];
  function creerVille([nom, lat, lon, descFr, descEn], pays, region) {
    const desc = EN ? descEn : descFr;
    const p = xyz(lat, lon, 1.006), bf = pays === 'bf', c = nom === 'Ouagadougou' ? ROUGE : new THREE.Color('#ffffff');
    const pin = new THREE.Mesh(new THREE.SphereGeometry(bf ? .0032 : .0055, 12, 12), new THREE.MeshBasicMaterial({ color: c }));
    pin.position.copy(p); monde.add(pin);
    const onde = new THREE.Mesh(new THREE.RingGeometry(.7, 1, 40), new THREE.MeshBasicMaterial({ color: bf ? ROUGE : JAUNE, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    onde.position.copy(p); onde.lookAt(p.clone().multiplyScalar(2)); monde.add(onde);
    const el = document.createElement('span'); el.textContent = nom; if (nom === 'Ouagadougou') el.className = 'depart'; boite.append(el);
    const v = { nom, lat, lon, desc, p, pin, onde, el, bf, region, grande: GRANDES.has(nom), k: 0 };
    villes.push(v); return v;
  }
  burkina.forEach((d) => creerVille(d, 'bf', 'Burkina Faso'));
  Object.entries(donnees.chine).forEach(([region, liste]) => liste.forEach((d) => creerVille(d, 'cn', region)));
  const villeOuaga = villes[0], villeShanghai = villes.find((v) => v.nom === 'Shanghai');

  // ---------- Le vol Ouaga → Shanghai : ligne rouge + avion ----------
  const A = villeOuaga.p.clone().normalize(), B = villeShanghai.p.clone().normalize(), h = 1 + A.distanceTo(B) * .42;
  const vol = new THREE.CubicBezierCurve3(A, A.clone().lerp(B, .25).normalize().multiplyScalar(h), A.clone().lerp(B, .75).normalize().multiplyScalar(h), B);
  const geoVol = new THREE.TubeGeometry(vol, 200, .0045, 6, false); geoVol.setDrawRange(0, 0);
  monde.add(new THREE.Mesh(geoVol, new THREE.MeshBasicMaterial({ color: ROUGE, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false })));
  const avion = (() => {   // petit avion : nez vers -z
    const g = new THREE.Group(), blanc = new THREE.MeshBasicMaterial({ color: '#ffffff' }), rouge = new THREE.MeshBasicMaterial({ color: ROUGE }), bleu = new THREE.MeshBasicMaterial({ color: '#16244a' });
    const corps = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0055, .07, 12), blanc); corps.rotation.x = Math.PI / 2; g.add(corps);
    const nez = new THREE.Mesh(new THREE.ConeGeometry(.0065, .016, 12), blanc); nez.rotation.x = -Math.PI / 2; nez.position.z = -.043; g.add(nez);
    const ailes = new THREE.Mesh(new THREE.BoxGeometry(.075, .0018, .016), blanc); ailes.position.z = -.004; g.add(ailes);
    const bande = new THREE.Mesh(new THREE.BoxGeometry(.0132, .004, .03), rouge); bande.position.set(0, .004, .005); g.add(bande);
    const stab = new THREE.Mesh(new THREE.BoxGeometry(.028, .0015, .009), blanc); stab.position.z = .031; g.add(stab);
    const derive = new THREE.Mesh(new THREE.BoxGeometry(.0015, .016, .012), rouge); derive.position.set(0, .008, .03); g.add(derive);
    [-.02, .02].forEach((x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.0028, .0028, .012, 10), bleu); m.rotation.x = Math.PI / 2; m.position.set(x, -.004, -.006); g.add(m); });
    const lueur = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: '#ff7a8a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    lueur.scale.setScalar(.09); g.add(lueur);
    g.visible = false; monde.add(g); return g;
  })();
  const mAvion = new THREE.Matrix4();

  // ---------- Carte de gauche : une ligne par pays / région ----------
  const liste = document.getElementById('tj-liste'); liste.style.gridTemplateColumns = '1fr';
  const regions = ['Burkina Faso', ...Object.keys(donnees.chine)];
  const lignes = regions.map((r, i) => { const li = document.createElement('li'); if (!i) li.className = 'depart'; li.innerHTML = '<i></i><span></span>'; liste.append(li); return li; });

  // ---------- État piloté par le défilement ----------
  const etat = { assemble: 0, lat: 12.3, lon: -1.6, dist: 7, spin: Math.PI * 2, bf: 0, cn: 0, vol: 0, villes: 0, fin: 0 };
  function taille() {
    const r = panneau.getBoundingClientRect(); renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    if (r.width > 900) camera.setViewOffset(r.width, r.height, -r.width * .14, r.height * .06, r.width, r.height); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  taille(); addEventListener('resize', taille);

  const v3 = new THREE.Vector3(), vCam = new THREE.Vector3();
  const elNum = document.getElementById('tj-num'), elTitre = document.getElementById('tj-titre'), elDesc = document.getElementById('tj-desc');
  let cleAffichee = '';
  function rendre(t) {
    [matTerre, matChine, matBurkina].forEach((m) => m.uniforms.temps.value = t);
    matTerre.uniforms.assemble.value = etat.assemble; matHalo.uniforms.opacite.value = etat.assemble;
    matBurkina.uniforms.revele.value = etat.bf; traceBurkina(Math.min(1, etat.bf * 1.4));
    matChine.uniforms.revele.value = etat.cn; traceChine(Math.min(1, etat.cn * 1.4));
    camera.position.set(0, 0, etat.dist);
    globe.rotation.set(etat.lat * D + Math.sin(t * .3) * .01, -(etat.lon + 90) * D + etat.spin, 0);
    anneaux.forEach((a, i) => { a.rotation.z = t * (.15 + i * .07) * (i % 2 ? -1 : 1); a.material.opacity = .45 * etat.assemble * Math.min(1, Math.max(0, (etat.dist - 1.2) / 1.5)); });

    // villes allumées une à une (etat.villes = nombre de villes allumées, avec décimales)
    let actuelle = null;
    villes.forEach((v, i) => {
      const k = Math.min(1, Math.max(0, etat.villes - i)); v.k = k;
      if (k > 0) actuelle = v;
      const pulse = (t * .9 + i * .31) % 1, z = Math.min(1, etat.dist / 2.4);
      v.pin.scale.setScalar(k < .01 ? .001 : (.6 + .4 * k) * (z * .8 + .2) * (v.nom === 'Ouagadougou' ? 2 : 1));
      v.onde.scale.setScalar(.002 + pulse * (v.bf ? .012 : .03) * z);
      v.onde.material.opacity = (1 - pulse) * k * (etat.fin ? .5 : .9);
    });
    // l'avion suit la ligne rouge, le nez dans le sens du vol
    geoVol.setDrawRange(0, Math.floor(etat.vol * 200) * 6 * 6);
    avion.visible = etat.vol > .001 && etat.vol < .999;
    if (avion.visible) {
      const p = vol.getPoint(etat.vol), tg = vol.getTangent(etat.vol);
      avion.position.copy(p);
      mAvion.lookAt(p, p.clone().add(tg), p.clone().normalize()); avion.quaternion.setFromRotationMatrix(mAvion);
      avion.scale.setScalar(1.2 + Math.sin(etat.vol * Math.PI) * 1.3);
    }
    // compteurs + régions
    const allumees = villes.filter((v) => v.k > .5);
    document.getElementById('tj-villes').textContent = allumees.length;
    document.getElementById('tj-pays').textContent = etat.cn > .05 ? 2 : etat.bf > .05 ? 1 : 0;
    lignes.forEach((li, i) => {
      const tout = villes.filter((v) => v.region === regions[i]), vu = tout.filter((v) => v.k > .5).length;
      li.classList.toggle('vu', vu > 0);
      const txt = `${i ? T.chine + ' · ' : ''}${T.regions[regions[i]]} · ${vu}/${tout.length}`;
      if (li.lastChild.textContent !== txt) li.lastChild.textContent = txt;
    });
    // légende en bas à droite
    let cle, num, titre, desc;
    if (etat.fin > .5) { cle = 'fin'; [num, titre, desc] = T.fin; titre = titre.replace('{n}', villes.length); }
    else if (etat.vol > 0 && etat.vol < 1) { cle = 'vol'; [num, titre, desc] = T.vol; }
    else if (actuelle) { cle = actuelle.nom; num = actuelle.bf ? 'Burkina Faso' : `${T.chine} · ${T.regions[actuelle.region]}`; titre = actuelle.nom; desc = actuelle.desc; }
    else { cle = 'debut'; [num, titre, desc] = T.depart; }
    if (cle !== cleAffichee) {
      cleAffichee = cle; elNum.textContent = num; elTitre.dataset.texte = titre; ENTREES.decode(elTitre);
      elDesc.textContent = desc; gsap.fromTo(elDesc, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power2.out' });
    }
    renderer.render(scene, camera);
    // étiquettes : la ville du moment (en jaune) et les grandes villes, rien d'autre
    const r = panneau.getBoundingClientRect(); camera.getWorldDirection(vCam);
    const enVol = etat.vol > 0 && etat.vol < 1;
    villes.forEach((v) => {
      v.pin.getWorldPosition(v3);
      const face = v3.clone().normalize().dot(vCam.clone().negate());
      v3.project(camera);
      v.el.style.transform = `translate(${((v3.x + 1) / 2) * r.width + 12}px, ${((1 - v3.y) / 2) * r.height - 13}px)`;
      const estActuelle = v === actuelle && !etat.fin && !enVol;
      const proche = v.bf ? etat.dist < 1.6 : etat.dist < 2.6;
      const lisible = estActuelle || v.nom === 'Ouagadougou' || (etat.fin > .5 ? FINALES.has(v.nom) : v.grande && proche);
      v.el.style.opacity = v.k > .5 && face > .15 && lisible ? 1 : 0;
      v.el.classList.toggle('actuelle', estActuelle);
    });
  }

  if (reduit) {
    Object.assign(etat, { assemble: 1, lat: 22, lon: 57, dist: 3.4, spin: 0, bf: 1, cn: 1, vol: 1, villes: villes.length, fin: 1 });
    rendre(0); return;
  }

  // ---------- Le scénario au défilement ----------
  const nBF = burkina.length;
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '#trajets', start: 'top top', end: 'bottom bottom', scrub: .9 } });
  tl.to(etat, { assemble: 1, dist: 3.3, spin: 0, duration: 1.2, ease: 'power3.out' }, 0)
    // le Burkina : zoom, la carte se dessine, puis les villes s'allument en partant de Ouaga
    .to(etat, { dist: 1.33, lat: 12.2, lon: -1.8, duration: 1 }, 1.1)
    .to(etat, { bf: 1, duration: 1, ease: 'none' }, 1.5)
    .to(etat, { villes: nBF, duration: nBF * .11, ease: 'none' }, 2.3);
  let t = 2.3 + nBF * .11 + .3;
  // l'avion : recul, rotation vers la Chine, vol sur la ligne rouge
  tl.to(etat, { dist: 3.0, duration: .7 }, t)
    .to(etat, { lat: 30, lon: 105, duration: 2.2 }, t + .4)
    .to(etat, { vol: 1, duration: 2.2, ease: 'power1.inOut' }, t + .4);
  t += 2.7;
  // la Chine : la carte se dessine, vue d'ensemble, puis région par région
  tl.to(etat, { cn: 1, duration: 1.1, ease: 'none' }, t)
    .to(etat, { dist: 2.3, lat: 35, lon: 105, duration: 1 }, t);
  t += 1.2;
  let compte = nBF;
  Object.entries(donnees.chine).forEach(([region, liste]) => {
    const [lat, lon, dist] = VUES[region];
    tl.to(etat, { lat, lon, dist, duration: .7 }, t); t += .55;
    compte += liste.length;
    tl.to(etat, { villes: compte, duration: liste.length * .13, ease: 'none' }, t); t += liste.length * .13 + .25;
  });
  tl.to(etat, { dist: 3.4, lat: 22, lon: 57, duration: 1.3 }, t)
    .set(etat, { fin: 1 }, t + .6)
    .to({}, { duration: .6 });
  document.getElementById('trajets').style.height = `${Math.round(tl.duration() * 42 + 100)}vh`;

  let visible = false;
  ScrollTrigger.create({ trigger: '#trajets', start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; if (visible) taille(); } });
  gsap.ticker.add((tt) => { if (visible) rendre(tt); });
  gsap.fromTo('#tj-panneau', { scale: .8, borderRadius: 120, rotation: 2 }, { scale: 1, borderRadius: 48, rotation: 0, ease: 'none',
    scrollTrigger: { trigger: '#trajets', start: 'top bottom', end: 'top top', scrub: true } });
  ScrollTrigger.refresh();
}
