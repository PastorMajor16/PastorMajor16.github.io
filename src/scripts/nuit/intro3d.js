// ---------------------------------------------------------------------------
// ENTRÉE DU SITE : le logo C·A·K en vraie 3D
//   1. des centaines de FRAGMENTS (éclats rouges, bleu nuit, blancs) arrivent de l'espace ;
//   2. ils se fondent dans les pièces du logo (médaillon, anneau, C, A, K) qui s'assemblent ;
//   3. flash + onde de choc, le logo se tourne vers nous ;
//   4. le nom s'écrit dans un cadre arrondi tricolore (police Unbounded) ;
//   5. le logo fonce vers la caméra → la page s'ouvre (fin()).
// Géométrie reprise de src/scripts/logo3d.ts (coordonnées du SVG officiel, carré de 400).
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
const E = 1 / 140, px = (x) => (x - 200) * E, py = (y) => -(y - 200) * E;
const xA = (x1, y1, x2, y2, y) => x1 + ((y - y1) / (y2 - y1)) * (x2 - x1);
const forme = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(px(x), py(y)) : s.moveTo(px(x), py(y)))); s.closePath(); return s; };

function creerLogo() {
  const groupe = new THREE.Group();
  const bleuMetal = new THREE.MeshStandardMaterial({ color: '#1b2a4f', metalness: .75, roughness: .28 });
  const rougeMetal = new THREE.MeshStandardMaterial({ color: '#d90429', metalness: .55, roughness: .3 });
  const blanc = new THREE.MeshStandardMaterial({ color: '#d6dbe6', metalness: 0, roughness: .55 });
  const extrusion = (p) => ({ depth: p, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2, curveSegments: 8 });
  const pieces = [];
  const ajouter = (mesh, z) => {
    mesh.position.z = z; const cible = mesh.position.clone(), rot0 = mesh.rotation.clone();
    const depart = cible.clone().add(new THREE.Vector3((Math.random() - .5) * 7, (Math.random() - .5) * 5, 2 + Math.random() * 3));
    const rotDepart = new THREE.Vector3((Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6);
    groupe.add(mesh); pieces.push({ mesh, cible, depart, rotDepart, rot0 });
  };
  const disque = new THREE.Mesh(new THREE.CylinderGeometry(182 * E, 182 * E, .09, 96), blanc); disque.rotation.x = Math.PI / 2; ajouter(disque, -.045);
  ajouter(new THREE.Mesh(new THREE.TorusGeometry(168 * E, 3 * E, 12, 160), bleuMetal), .03);
  const ouv = THREE.MathUtils.degToRad(47);
  const c = new THREE.Mesh(new THREE.TorusGeometry(138 * E, 10 * E, 24, 220, Math.PI * 2 - ouv * 2), rougeMetal); c.rotation.z = ouv; ajouter(c, .06);
  [ouv, -ouv].forEach((a) => { const p = new THREE.Mesh(new THREE.SphereGeometry(13 * E, 32, 16), bleuMetal); p.position.set(Math.cos(a) * 138 * E, Math.sin(a) * 138 * E, 0); ajouter(p, .08); });
  const hF = 228, bF = 236, g = (y) => xA(100, 330, 193, 30, y), d = (y) => xA(132, 330, 207, 30, y);
  [
    forme([[193, 30], [207, 30], [d(hF), hF], [g(hF), hF]]), forme([[g(bF), bF], [d(bF), bF], [132, 330], [100, 330]]),
    forme([[193, 30], [220, 30], [220, hF], [193, hF]]), forme([[193, bF], [220, bF], [220, 292], [193, 292]]),
    forme([[220, 206], [271, 128], [304, 128], [252, 206]]), forme([[220, 206], [252, 206], [296, 280], [264, 280]]),
  ].forEach((s, i) => ajouter(new THREE.Mesh(new THREE.ExtrudeGeometry(s, extrusion(i < 4 ? .2 : .14)), bleuMetal), .02));
  return {
    groupe,
    assembler(a) {
      pieces.forEach((p, i) => {
        const t = THREE.MathUtils.clamp(a * 1.6 - i * .05, 0, 1), e = 1 - Math.pow(1 - t, 4);
        p.mesh.position.lerpVectors(p.depart, p.cible, e);
        p.mesh.rotation.set(p.rot0.x + p.rotDepart.x * (1 - e), p.rot0.y + p.rotDepart.y * (1 - e), p.rot0.z + p.rotDepart.z * (1 - e));
      });
    },
  };
}

export function lancerIntro({ fin }) {
  const intro = document.getElementById('intro'), canvas = document.getElementById('i-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .7;
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
  const cle = new THREE.DirectionalLight('#ffffff', 1.4); cle.position.set(3, 4, 5); scene.add(cle);
  const rim = new THREE.PointLight('#e10a33', 18, 12); rim.position.set(-3, -1, 2); scene.add(rim);
  const rim2 = new THREE.PointLight('#2156f3', 14, 12); rim2.position.set(3, 1, -1); scene.add(rim2);

  const scene3 = new THREE.Group(); scene.add(scene3);   // ce qui tourne ensemble
  const logo = creerLogo(); scene3.add(logo.groupe); logo.assembler(0);

  // --- Les fragments : éclats qui se posent sur le disque du logo puis disparaissent dedans ---
  const N = 520, couleurs = ['#e10a33', '#16244a', '#ffffff', '#e10a33', '#2a3d70', '#ffb703'];
  const eclats = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.055), new THREE.MeshStandardMaterial({ metalness: .5, roughness: .35 }), N);
  const data = [];
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 1.25;
    data.push({ cible: new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, .05 + Math.random() * .1),
      depart: new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 8).add(new THREE.Vector3(0, 0, 3)),
      rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), delai: Math.random() * .45, taille: .5 + Math.random() * 1.2 });
    eclats.setColorAt(i, new THREE.Color(couleurs[i % couleurs.length]));
  }
  scene3.add(eclats);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3();
  function placerEclats(k, fonte) {   // k : arrivée 0→1 ; fonte : 0→1 ils rapetissent dans le logo
    data.forEach((d, i) => {
      const t = THREE.MathUtils.clamp((k - d.delai) / (1 - .45), 0, 1), e = 1 - Math.pow(1 - t, 3);
      p3.lerpVectors(d.depart, d.cible, e);
      q.setFromEuler(new THREE.Euler(d.rot.x * (1 - e) * 3, d.rot.y * (1 - e) * 3, d.rot.z));
      s3.setScalar(d.taille * (1 - fonte) * (t > 0 ? 1 : 0));
      eclats.setMatrixAt(i, m4.compose(p3, q, s3));
    });
    eclats.instanceMatrix.needsUpdate = true;
  }

  // --- Lueur du flash ---
  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,90,110,.55)'); r.addColorStop(1, 'rgba(225,10,51,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  flash.scale.setScalar(.1); flash.position.z = .4; scene3.add(flash);
  const onde = new THREE.Mesh(new THREE.RingGeometry(.96, 1, 96), new THREE.MeshBasicMaterial({ color: '#ffb703', transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  scene3.add(onde);

  function taille() {
    renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight;
    camera.position.set(0, 0, innerWidth < 700 ? 9.5 : 7.4); camera.updateProjectionMatrix();
  }
  taille(); addEventListener('resize', taille);
  scene3.position.y = .5;

  const etat = { k: 0, fonte: 0, assemble: 0, orbite: 1.3 };
  let actif = true;
  const boucle = (t) => {
    if (!actif) return;
    placerEclats(etat.k, etat.fonte); logo.assembler(etat.assemble);
    scene3.rotation.y = etat.orbite + Math.sin(t * .8) * .04; scene3.rotation.x = Math.sin(t * .6) * .05;
    renderer.render(scene, camera);
  };
  gsap.ticker.add(boucle);

  const lettres = (sel) => { const el = intro.querySelector(sel); el.innerHTML = [...el.textContent].map((c) => `<span class="l">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); return el.querySelectorAll('.l'); };
  const prenom = lettres('.i-prenom'), famille = lettres('.i-famille');
  const compte = intro.querySelector('.i-compte'), o = { v: 0 };
  gsap.set([prenom, famille, '.i-cadre', '.i-barre i'], { opacity: 0 });

  const tl = gsap.timeline({ delay: .2 });
  tl.to(o, { v: 100, duration: 3.4, ease: 'power2.inOut', onUpdate: () => compte.textContent = String(Math.round(o.v)).padStart(3, '0') }, 0)
    // 1. les fragments arrivent de tous les côtés
    .to(etat, { k: 1, duration: 1.8, ease: 'power2.out' }, 0)
    // 2. les pièces du logo s'assemblent, les fragments fondent dedans, la caméra tourne autour
    .to(etat, { assemble: 1, duration: 1.7, ease: 'power3.inOut' }, .9)
    .to(etat, { fonte: 1, duration: .8, ease: 'power2.in' }, 1.7)
    .to(etat, { orbite: 0, duration: 2.3, ease: 'power3.inOut' }, .4)
    // 3. flash + onde de choc
    .fromTo(flash.material, { opacity: 0 }, { opacity: 1, duration: .12, yoyo: true, repeat: 1 }, 2.55)
    .fromTo(flash.scale, { x: .1, y: .1 }, { x: 7, y: 7, duration: .5, ease: 'expo.out' }, 2.55)
    .fromTo(onde.material, { opacity: .9 }, { opacity: 0, duration: .9 }, 2.6)
    .fromTo(onde.scale, { x: 1.3, y: 1.3 }, { x: 3.4, y: 3.4, duration: .9, ease: 'expo.out' }, 2.6)
    // 4. le nom s'écrit dans son cadre
    .to('.i-cadre', { opacity: 1, duration: .3 }, 2.6)
    .fromTo('.i-cadre rect', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'expo.inOut' }, 2.6)
    .fromTo(prenom, { opacity: 0, rotationX: -100, y: 30, transformOrigin: '50% 100%' }, { opacity: 1, rotationX: 0, y: 0, duration: .7, ease: 'back.out(2)', stagger: .035 }, 2.75)
    .fromTo(famille, { opacity: 0, x: (i) => (i - 4) * 30, filter: 'blur(8px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: .8, ease: 'expo.out', stagger: .04 }, 3.2)
    .fromTo('.i-barre i', { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: .5, ease: 'expo.out', stagger: .1 }, 3.4)
    // le logo fait un tour complet, sûr de lui
    .to(etat, { orbite: Math.PI * 2, duration: 1.1, ease: 'power3.inOut' }, 3.7)
    // 5. sortie : le logo fonce vers la caméra, le nom s'envole
    .to(scene3.position, { z: 5.4, y: 0, duration: .85, ease: 'expo.in' }, 5)
    .to(prenom, { y: () => gsap.utils.random(-300, -120), rotation: () => gsap.utils.random(-60, 60), opacity: 0, duration: .6, ease: 'power3.in', stagger: { each: .01, from: 'center' } }, 5)
    .to([famille, '.i-cadre', '.i-barre', '.i-compte'], { opacity: 0, y: 60, duration: .5, ease: 'power2.in' }, 5)
    .add(() => {
      fin(() => { actif = false; gsap.ticker.remove(boucle); renderer.dispose(); });
    }, 5.55);
}
