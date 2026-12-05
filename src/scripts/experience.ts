// ---------------------------------------------------------------------------
// EXPÉRIENCE CINÉMATIQUE de l'accueil (Three.js + post-effets).
//
// Une seule scène 3D en plein écran, derrière toute la page d'accueil :
//   • saut en vitesse lumière à l'arrivée (étoiles étirées) ;
//   • globe holographique : continents en points, grille, anneaux de scan, satellites,
//     arcs de lumière Ouagadougou → Chine / Beyrouth, ondes sur les villes ;
//   • nuage de 7 000 particules qui se métamorphose : sphère → « K » → nœud de données
//     → trophée → galaxie ;
//   • tunnel de lumière (pour « Mon parcours ») ;
//   • post-effets « cinéma » : halo lumineux (bloom), aberration chromatique,
//     grain de film, vignettage.
// Le scénario (quelle scène à quel moment) est piloté par scripts/motion.ts via l'objet P.
// ---------------------------------------------------------------------------
import {
	AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Clock, Color, CubicBezierCurve3, DoubleSide,
	Group, Line, LineBasicMaterial, LineSegments, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, Points,
	RingGeometry, Scene, ShaderMaterial, SphereGeometry, TorusGeometry, Vector2, Vector3, WebGLRenderer, WireframeGeometry,
	AmbientLight, DirectionalLight, PointLight, PMREMGenerator,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { creerLogo3D } from './logo3d';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import terres from '../data/globe-points.json';

export interface Ville { etiquette: string; lat: number; lon: number; principale?: boolean }

// Paramètres animés par le scénario (scripts/motion.ts les fait évoluer)
export interface Parametres {
	globeX: number; globeY: number; globeEchelle: number; globeOpacite: number;
	verrou: number; // 0 = le globe tourne seul, 1 = il se tourne vers (cibleLat, cibleLon)
	cibleLat: number; cibleLon: number;
	cameraZ: number;
	particules: number; // opacité du nuage de particules
	forme: number; // 0 sphère · 1 « K » · 2 nœud de données · 3 trophée · 4 galaxie
	tunnel: number; // 0 → 1
	vitesse: number; // vitesse lumière (étoiles étirées)
	aberration: number;
	logo: number; // opacité du logo 3D
	assemblage: number; // 0 = pièces éclatées, 1 = logo assemblé
	logoX: number;
}

const ROUGE = new Color('#ff3b4e');
const JAUNE = new Color('#ffffff');
const BLEU = new Color('#8796b5');
const BLEU_CLAIR = new Color('#c9d3e6');

function versXYZ(lat: number, lon: number, r = 1) {
	const phi = ((90 - lat) * Math.PI) / 180;
	const theta = ((lon + 180) * Math.PI) / 180;
	return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

// ---------- Formes des particules ----------
function formeSphere(n: number) {
	const out = new Float32Array(n * 3);
	for (let i = 0; i < n; i++) {
		const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
		out.set([Math.cos(t) * r * 1.25, y * 1.25, Math.sin(t) * r * 1.25], i * 3);
	}
	return out;
}
function formeLettre(n: number, lettre: string) {
	const c = document.createElement('canvas'); c.width = c.height = 200;
	const g = c.getContext('2d')!;
	g.fillStyle = '#fff'; g.font = '900 190px Segoe UI, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
	g.fillText(lettre, 100, 108);
	const d = g.getImageData(0, 0, 200, 200).data, pix: number[] = [];
	for (let i = 0; i < 200 * 200; i++) if (d[i * 4 + 3] > 128) pix.push(i);
	const out = new Float32Array(n * 3);
	for (let i = 0; i < n; i++) {
		const p = pix[Math.floor(Math.random() * pix.length)];
		out.set([((p % 200) / 200 - 0.5) * 2.8, -(Math.floor(p / 200) / 200 - 0.5) * 2.8, (Math.random() - 0.5) * 0.35], i * 3);
	}
	return out;
}
function formeNoeud(n: number) {
	const out = new Float32Array(n * 3), p = 2, q = 3;
	for (let i = 0; i < n; i++) {
		const t = Math.random() * Math.PI * 2, r = 0.75 + 0.3 * Math.cos(q * t);
		const v = new Vector3(r * Math.cos(p * t), r * Math.sin(p * t), 0.3 * Math.sin(q * t)).add(new Vector3().randomDirection().multiplyScalar(Math.random() * 0.16));
		out.set([v.x * 1.15, v.y * 1.15, v.z * 1.15], i * 3);
	}
	return out;
}
function formeTrophee(n: number) {
	const out = new Float32Array(n * 3);
	for (let i = 0; i < n; i++) {
		const u = Math.random(), a = Math.random() * Math.PI * 2;
		let x = 0, y = 0, z = 0;
		if (u < 0.12) { const r = Math.sqrt(Math.random()) * 0.55; x = Math.cos(a) * r; z = Math.sin(a) * r; y = -1.2 + Math.random() * 0.12; } // socle
		else if (u < 0.22) { const r = 0.1; x = Math.cos(a) * r; z = Math.sin(a) * r; y = -1.08 + Math.random() * 0.55; } // pied
		else if (u < 0.85) { const h = Math.random(); const r = 0.12 + 0.62 * Math.pow(h, 0.6); x = Math.cos(a) * r; z = Math.sin(a) * r; y = -0.53 + h * 1.35; } // coupe
		else { const cote = Math.random() < 0.5 ? -1 : 1; const b = Math.random() * Math.PI; x = cote * (0.72 + Math.sin(b) * 0.32); y = 0.15 + Math.cos(b) * 0.38; z = (Math.random() - 0.5) * 0.06; } // anses
		out.set([x * 1.1, y * 1.1, z * 1.1], i * 3);
	}
	return out;
}
function formeGalaxie(n: number) {
	const out = new Float32Array(n * 3);
	for (let i = 0; i < n; i++) {
		const bras = i % 3, r = Math.pow(Math.random(), 0.7) * 2.2, a = bras * ((Math.PI * 2) / 3) + r * 2.2;
		const e = (Math.random() - 0.5) * 0.35 * (1.2 - r / 2.2);
		out.set([Math.cos(a) * r + e, (Math.random() - 0.5) * 0.12, Math.sin(a) * r + e], i * 3);
	}
	return out;
}

export function creerExperience(canvas: HTMLCanvasElement, villes: Ville[], etiquettes: HTMLElement[]) {
	const mobile = window.matchMedia('(max-width: 48rem)').matches;
	const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
	// Couleur de fond : bleu nuit du logo (#0b1426). Three.js convertit déjà la couleur d'effacement
	// en sRGB, puis le post-traitement la reconvertit : on lui donne donc la valeur « pré-décodée »
	// pour obtenir exactement #0b1426 à l'écran (sinon : voile gris-bleu).
	renderer.setClearColor(new Color().setRGB(0.00096, 0.00111, 0.00172), 1);

	const scene = new Scene();
	const camera = new PerspectiveCamera(45, 1, 0.1, 200);
	camera.position.set(0, 0, 4.2);

	const P: Parametres = {
		globeX: 1.25, globeY: 0, globeEchelle: 0.8, globeOpacite: 0, verrou: 0, cibleLat: 12.37, cibleLon: -1.53,
		cameraZ: 4.2, particules: 0, forme: 0, tunnel: 0, vitesse: 1, aberration: 1,
		logo: 1, assemblage: 0, logoX: 1.25,
	};

	// ================= LOGO 3D + ÉCLAIRAGE DE STUDIO =================
	// reflets réalistes sur le métal (environnement « studio » généré, aucun fichier à télécharger)
	const pmrem = new PMREMGenerator(renderer);
	scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environmentIntensity = 0.55;
	const cle = new DirectionalLight('#ffffff', 1.1); cle.position.set(-3, 4, 5); scene.add(cle);
	const contre = new PointLight('#ff2a3d', 9, 12); contre.position.set(3, -1, 2); scene.add(contre);
	scene.add(new AmbientLight('#8796b5', 0.35));
	const logo = creerLogo3D();
	scene.add(logo.groupe);

	// ================= ÉTOILES + VITESSE LUMIÈRE =================
	const nbE = mobile ? 900 : 2200;
	const etoilesBase = new Float32Array(nbE * 3);
	for (let i = 0; i < nbE; i++) {
		const v = new Vector3((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 24, -Math.random() * 80 + 4);
		v.toArray(etoilesBase, i * 3);
	}
	const traitPos = new Float32Array(nbE * 6), traitCol = new Float32Array(nbE * 6);
	for (let i = 0; i < nbE; i++) {
		const c = [BLEU_CLAIR, JAUNE, ROUGE, new Color('#ffffff')][i % 4];
		for (let k = 0; k < 2; k++) traitCol.set([c.r, c.g, c.b].map((x) => x * (k ? 0.15 : 1)), i * 6 + k * 3);
	}
	const geoTraits = new BufferGeometry();
	geoTraits.setAttribute('position', new BufferAttribute(traitPos, 3));
	geoTraits.setAttribute('color', new BufferAttribute(traitCol, 3));
	const traits = new LineSegments(geoTraits, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6, blending: AdditiveBlending, depthWrite: false }));
	scene.add(traits);

	// ================= GLOBE HOLOGRAPHIQUE =================
	const globe = new Group();
	const monde = new Group(); // tourne avec la Terre
	globe.add(monde);
	scene.add(globe);

	const noyau = new Mesh(new SphereGeometry(0.99, 64, 64), new MeshBasicMaterial({ color: '#06122a', transparent: true, opacity: 0.95 }));
	monde.add(noyau);

	const nT = terres.length;
	const posT = new Float32Array(nT * 3), aleaT = new Float32Array(nT);
	(terres as number[][]).forEach(([la, lo], i) => { versXYZ(la, lo, 1.003).toArray(posT, i * 3); aleaT[i] = Math.random(); });
	const geoT = new BufferGeometry();
	geoT.setAttribute('position', new BufferAttribute(posT, 3));
	geoT.setAttribute('alea', new BufferAttribute(aleaT, 1));
	const matT = new ShaderMaterial({
		transparent: true, depthWrite: false, blending: AdditiveBlending,
		uniforms: { temps: { value: 0 }, opacite: { value: 0 }, taille: { value: 2.6 * renderer.getPixelRatio() }, scanY: { value: 0 } },
		vertexShader: `attribute float alea; uniform float temps; uniform float taille; uniform float scanY; varying float vS; varying float vF; varying float vScan;
			void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);
				vS = 0.5 + 0.5*sin(temps*1.7 + alea*40.0);
				vF = dot(normalize(normalMatrix*position), vec3(0.0,0.0,1.0));
				vScan = 1.0 - smoothstep(0.0, 0.08, abs(position.y - scanY));
				gl_PointSize = taille*(0.7+alea*0.6)*(1.0+vScan*1.5); gl_Position = projectionMatrix*mv; }`,
		fragmentShader: `uniform float opacite; varying float vS; varying float vF; varying float vScan;
			void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard;
				vec3 c = mix(vec3(0.18,0.43,0.93), vec3(0.55,0.77,1.0), vS);
				c = mix(c, vec3(1.0,0.79,0.24), vScan);
				gl_FragColor = vec4(c, smoothstep(0.5,0.1,d)*(0.25+0.75*smoothstep(-0.1,0.6,vF))*opacite); }`,
	});
	monde.add(new Points(geoT, matT));

	// grille holographique
	const grille = new LineSegments(new WireframeGeometry(new SphereGeometry(1.06, 36, 18)), new LineBasicMaterial({ color: BLEU, transparent: true, opacity: 0.08, blending: AdditiveBlending, depthWrite: false }));
	monde.add(grille);

	// halo atmosphérique
	const matHalo = new ShaderMaterial({
		transparent: true, side: BackSide, blending: AdditiveBlending, depthWrite: false, uniforms: { opacite: { value: 0 } },
		vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
		fragmentShader: `uniform float opacite; varying vec3 vN; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, vec3(0.0,0.0,1.0))), 3.0); gl_FragColor = vec4(0.3,0.55,1.0,1.0)*i*0.75*opacite; }`,
	});
	globe.add(new Mesh(new SphereGeometry(1.16, 64, 64), matHalo));

	// anneaux de scan qui tournent autour du globe
	const anneaux: Mesh[] = [];
	[[1.35, ROUGE, 0.6], [1.5, JAUNE, -0.4], [1.62, BLEU, 0.25]].forEach(([r, c, inc], i) => {
		const m = new Mesh(new TorusGeometry(r as number, 0.0025, 8, 180), new MeshBasicMaterial({ color: c as Color, transparent: true, opacity: 0.35, blending: AdditiveBlending }));
		m.rotation.x = Math.PI / 2 + (inc as number); m.rotation.y = i * 0.7;
		globe.add(m); anneaux.push(m);
	});

	// satellites en orbite
	const satellites = [0, 1, 2].map((i) => {
		const s = new Mesh(new SphereGeometry(0.022, 12, 12), new MeshBasicMaterial({ color: [JAUNE, ROUGE, BLEU_CLAIR][i] }));
		globe.add(s);
		return { s, r: 1.35 + i * 0.13, v: 0.5 - i * 0.12, inc: [0.6, -0.4, 0.25][i] };
	});

	// villes + ondes + arcs
	const posVilles = villes.map((v) => versXYZ(v.lat, v.lon));
	const ondes: Mesh[] = [];
	posVilles.forEach((p, i) => {
		const coul = villes[i].principale ? ROUGE : JAUNE;
		const pin = new Mesh(new SphereGeometry(villes[i].principale ? 0.026 : 0.017, 16, 16), new MeshBasicMaterial({ color: coul }));
		pin.position.copy(p); monde.add(pin);
		const o = new Mesh(new RingGeometry(0.02, 0.03, 40), new MeshBasicMaterial({ color: coul, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
		o.position.copy(p.clone().multiplyScalar(1.004)); o.lookAt(p.clone().multiplyScalar(2)); o.userData.d = i * 0.6;
		monde.add(o); ondes.push(o);
	});
	const origine = posVilles[villes.findIndex((v) => v.principale)] ?? posVilles[0];
	const arcs: { courbe: CubicBezierCurve3; ligne: Line; comete: Mesh; delai: number }[] = [];
	posVilles.forEach((dest) => {
		if (dest === origine) return;
		const h = 1 + origine.distanceTo(dest) * 0.5;
		const courbe = new CubicBezierCurve3(origine, origine.clone().lerp(dest, 0.25).normalize().multiplyScalar(h), origine.clone().lerp(dest, 0.75).normalize().multiplyScalar(h), dest);
		const geo = new BufferGeometry().setFromPoints(courbe.getPoints(140)); geo.setDrawRange(0, 0);
		const ligne = new Line(geo, new LineBasicMaterial({ color: arcs.length % 2 ? JAUNE : ROUGE, transparent: true, opacity: 0.95, blending: AdditiveBlending }));
		monde.add(ligne);
		const comete = new Mesh(new SphereGeometry(0.02, 12, 12), new MeshBasicMaterial({ color: '#ffffff' }));
		monde.add(comete);
		arcs.push({ courbe, ligne, comete, delai: 2.2 + arcs.length * 0.5 });
	});

	// ================= PARTICULES QUI SE MÉTAMORPHOSENT =================
	const N = mobile ? 3500 : 7000;
	const geoP = new BufferGeometry();
	const formes = [formeSphere(N), formeLettre(N, 'K'), formeNoeud(N), formeTrophee(N), formeGalaxie(N)];
	formes.forEach((f, i) => geoP.setAttribute(i === 0 ? 'position' : 'forme' + i, new BufferAttribute(f, 3)));
	const aleaP = new Float32Array(N), coulP = new Float32Array(N * 3);
	for (let i = 0; i < N; i++) {
		aleaP[i] = Math.random();
		const c = Math.random() < 0.45 ? BLEU_CLAIR : Math.random() < 0.55 ? JAUNE : ROUGE;
		coulP.set([c.r, c.g, c.b], i * 3);
	}
	geoP.setAttribute('alea', new BufferAttribute(aleaP, 1));
	geoP.setAttribute('couleur', new BufferAttribute(coulP, 3));
	const matP = new ShaderMaterial({
		transparent: true, depthWrite: false, blending: AdditiveBlending,
		uniforms: { temps: { value: 0 }, forme: { value: 0 }, opacite: { value: 0 }, taille: { value: (mobile ? 2.2 : 2.4) * renderer.getPixelRatio() } },
		vertexShader: `
			attribute vec3 forme1; attribute vec3 forme2; attribute vec3 forme3; attribute vec3 forme4;
			attribute float alea; attribute vec3 couleur;
			uniform float temps; uniform float forme; uniform float taille; varying vec3 vC; varying float vA;
			vec3 choix(float k){ if(k<0.5) return position; if(k<1.5) return forme1; if(k<2.5) return forme2; if(k<3.5) return forme3; return forme4; }
			void main(){
				float a = floor(forme), f = fract(forme);
				float e = f*f*(3.0-2.0*f);
				vec3 p = mix(choix(a), choix(min(a+1.0,4.0)), e);
				// explosion pendant la transformation
				vec3 dir = normalize(p + vec3(0.001)) ;
				p += dir * sin(f*3.14159) * (0.6 + alea) ;
				p += vec3(sin(temps*0.8+alea*20.0), cos(temps*0.7+alea*30.0), sin(temps*0.6+alea*10.0)) * 0.025;
				vec4 mv = modelViewMatrix * vec4(p,1.0);
				gl_PointSize = taille * (0.6 + alea) * (3.5 / -mv.z);
				gl_Position = projectionMatrix * mv;
				vC = couleur; vA = 0.55 + 0.45*sin(temps*2.0 + alea*50.0);
			}`,
		fragmentShader: `uniform float opacite; varying vec3 vC; varying float vA;
			void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor = vec4(vC, smoothstep(0.5,0.0,d)*vA*opacite); }`,
	});
	const nuage = new Points(geoP, matP);
	scene.add(nuage);

	// ================= TUNNEL DE LUMIÈRE =================
	const tunnel = new Group();
	const nbAnneaux = mobile ? 26 : 44;
	for (let i = 0; i < nbAnneaux; i++) {
		const m = new Mesh(new TorusGeometry(2.4, 0.012, 6, 90), new MeshBasicMaterial({ color: [ROUGE, JAUNE, BLEU][i % 3], transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }));
		m.position.z = -i * 2.2; m.scale.set(1, 0.62, 1);
		tunnel.add(m);
	}
	scene.add(tunnel);

	// ================= POST-EFFETS « CINÉMA » =================
	const composer = new EffectComposer(renderer);
	composer.addPass(new RenderPass(scene, camera));
	const bloom = new UnrealBloomPass(new Vector2(256, 256), mobile ? 0.5 : 0.6, 0.4, 0.92);
	composer.addPass(bloom);
	const cinema = new ShaderPass({
		uniforms: { tDiffuse: { value: null }, temps: { value: 0 }, aberration: { value: 1 } },
		vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
		fragmentShader: `uniform sampler2D tDiffuse; uniform float temps; uniform float aberration; varying vec2 vUv;
			float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
			void main(){
				vec2 c = vUv - 0.5; float d = length(c);
				vec2 o = c * d * 0.012 * aberration;
				vec3 col = vec3(texture2D(tDiffuse, vUv + o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - o).b);
				col += (h(vUv*vec2(1920.0,1080.0) + temps) - 0.5) * 0.035;           // grain de film
				col *= 1.0 - smoothstep(0.45, 0.95, d) * 0.75;                       // vignettage
				col *= 0.985 + 0.015 * sin(vUv.y * 900.0);                            // lignes de balayage
				gl_FragColor = vec4(col, 1.0);
			}`,
	});
	// OutputPass convertit les couleurs pour l'écran ; le filtre « cinéma » vient APRÈS,
	// sinon le grain est amplifié dans les zones sombres (voile gris)
	composer.addPass(new OutputPass());
	composer.addPass(cinema);
	// outil de diagnostic : accessible seulement avec ?debug dans l'adresse
	if (location.search.includes('debug')) Object.assign(window, { __xp: { composer, cinema, bloom, renderer, scene } });

	// ================= INTERACTION =================
	const souris = { x: 0, y: 0 };
	const bouge = (e: PointerEvent) => { souris.x = e.clientX / innerWidth - 0.5; souris.y = e.clientY / innerHeight - 0.5; };
	window.addEventListener('pointermove', bouge);
	let elan = 0, glisse = false, dernierX = 0;
	const bas = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('a,button,input,video')) return; glisse = true; dernierX = e.clientX; };
	const haut = () => { glisse = false; };
	const glisser = (e: PointerEvent) => { if (glisse) { elan = (e.clientX - dernierX) * 0.003; dernierX = e.clientX; } };
	window.addEventListener('pointerdown', bas); window.addEventListener('pointerup', haut); window.addEventListener('pointermove', glisser);

	const redim = () => {
		const w = innerWidth, h = innerHeight;
		renderer.setSize(w, h, false); composer.setSize(w, h);
		bloom.resolution.set(w / 2, h / 2);
		camera.aspect = w / h; camera.updateProjectionMatrix();
	};
	window.addEventListener('resize', redim); redim();

	// ================= BOUCLE =================
	const horloge = new Clock();
	let actif = true, rotLibre = MathUtils.degToRad(-110), tLocal = 0;
	const q = new Vector3();
	const boucle = () => {
		if (!actif) return;
		requestAnimationFrame(boucle);
		if (document.hidden) return;
		const dt = Math.min(horloge.getDelta(), 0.05); tLocal += dt;
		const t = tLocal;

		// étoiles / vitesse lumière : les étoiles avancent et s'étirent selon P.vitesse
		const v = P.vitesse;
		for (let i = 0; i < nbE; i++) {
			let z = etoilesBase[i * 3 + 2] + dt * (0.4 + v * 60);
			if (z > 5) z -= 85;
			etoilesBase[i * 3 + 2] = z;
			const x = etoilesBase[i * 3], y = etoilesBase[i * 3 + 1];
			traitPos.set([x, y, z, x, y, z - 0.02 - v * 3.5], i * 6);
		}
		geoTraits.attributes.position.needsUpdate = true;

		// globe
		const mobileDecal = innerWidth < 768 ? 0 : 1;
		globe.position.set(P.globeX * mobileDecal, P.globeY + (innerWidth < 768 ? 0.55 : 0), 0);
		globe.scale.setScalar(P.globeEchelle);
		rotLibre += dt * 0.05 + elan; elan *= 0.94;
		const cibleY = MathUtils.degToRad(-90 - P.cibleLon), cibleX = MathUtils.degToRad(P.cibleLat);
		monde.rotation.y = MathUtils.lerp(rotLibre, cibleY, P.verrou);
		monde.rotation.x = MathUtils.lerp(0.25, cibleX, P.verrou);
		if (P.verrou > 0.99) rotLibre = cibleY; // reprend en douceur depuis la position verrouillée
		globe.rotation.x += (souris.y * 0.3 - globe.rotation.x) * 0.04;
		globe.rotation.y += (souris.x * 0.4 - globe.rotation.y) * 0.04;
		const op = P.globeOpacite;
		matT.uniforms.temps.value = t; matT.uniforms.opacite.value = op; matT.uniforms.scanY.value = Math.sin(t * 0.6) * 1.0;
		matHalo.uniforms.opacite.value = op;
		(noyau.material as MeshBasicMaterial).opacity = 0.95 * op;
		(grille.material as LineBasicMaterial).opacity = 0.08 * op;
		globe.visible = op > 0.01;
		anneaux.forEach((a, i) => { a.rotation.z = t * (0.2 + i * 0.12) * (i % 2 ? -1 : 1); (a.material as MeshBasicMaterial).opacity = 0.35 * op; });
		satellites.forEach((s, i) => {
			const a = t * s.v + i * 2;
			s.s.position.set(Math.cos(a) * s.r, Math.sin(a) * s.r * Math.sin(s.inc), Math.sin(a) * s.r * Math.cos(s.inc));
		});
		ondes.forEach((o) => { const p = ((t + o.userData.d) % 2) / 2; o.scale.setScalar(1 + p * 4); (o.material as MeshBasicMaterial).opacity = (1 - p) * op; });
		arcs.forEach((a) => {
			const p = MathUtils.clamp((t - a.delai) / 1.4, 0, 1);
			a.ligne.geometry.setDrawRange(0, Math.floor(p * 141));
			(a.ligne.material as LineBasicMaterial).opacity = 0.95 * op;
			a.comete.visible = p >= 1 && op > 0.1;
			if (p >= 1) a.comete.position.copy(a.courbe.getPoint(((t - a.delai) % 2.6) / 2.6));
		});

		// logo 3D : assemblage, flottement, suit la souris, reflet qui glisse sur le métal
		logo.assembler(P.assemblage);
		logo.opacite(P.logo);
		const petit = innerWidth < 768;
		logo.groupe.position.set(petit ? 0 : P.logoX, (petit ? 0.6 : 0) + Math.sin(t * 0.8) * 0.04, 0);
		logo.groupe.scale.setScalar(petit ? 0.66 : 0.82);
		logo.groupe.rotation.y += ((Math.sin(t * 0.35) * 0.28 + souris.x * 0.7) - logo.groupe.rotation.y) * 0.05;
		logo.groupe.rotation.x += ((souris.y * 0.45) - logo.groupe.rotation.x) * 0.05;
		contre.position.x = Math.sin(t * 0.6) * 3;

		// particules
		matP.uniforms.temps.value = t; matP.uniforms.forme.value = P.forme; matP.uniforms.opacite.value = P.particules;
		nuage.visible = P.particules > 0.01;
		nuage.rotation.y = t * 0.12 + souris.x * 0.6;
		nuage.rotation.x = souris.y * 0.4 + (P.forme > 3.5 ? 0.5 : 0);
		nuage.position.x = innerWidth < 768 ? 0 : 1.2;

		// tunnel
		tunnel.visible = P.tunnel > 0.01;
		tunnel.children.forEach((m, i) => {
			m.position.z += dt * (3 + P.tunnel * 10);
			if (m.position.z > 4) m.position.z -= nbAnneaux * 2.2;
			m.rotation.z = t * 0.3 + i * 0.2;
			const proche = MathUtils.clamp(1 - Math.abs(m.position.z) / 60, 0, 1);
			(m.material as MeshBasicMaterial).opacity = P.tunnel * proche * 0.9;
		});

		// caméra : légère dérive « caméra à l'épaule » + zoom du scénario
		camera.position.x += (souris.x * 0.35 - camera.position.x) * 0.03;
		camera.position.y += (-souris.y * 0.25 + Math.sin(t * 0.4) * 0.04 - camera.position.y) * 0.03;
		camera.position.z += (P.cameraZ - camera.position.z) * 0.06;
		camera.lookAt(0, 0, 0);

		// étiquettes HTML des villes
		etiquettes.forEach((el, i) => {
			q.copy(posVilles[i]).applyMatrix4(monde.matrixWorld);
			const face = q.clone().sub(globe.position).normalize().dot(camera.position.clone().sub(globe.position).normalize());
			q.project(camera);
			el.style.transform = `translate(${((q.x + 1) / 2) * innerWidth}px, ${((1 - q.y) / 2) * innerHeight}px)`;
			// étiquettes masquées quand le globe est petit (final) pour ne pas encombrer le texte
			const taille = MathUtils.clamp((P.globeEchelle - 0.72) * 12, 0, 1);
			el.style.opacity = String(MathUtils.clamp((face - 0.2) * 4, 0, 1) * op * taille * MathUtils.clamp((t - 2.5) * 2, 0, 1));
		});

		cinema.uniforms.temps.value = t; cinema.uniforms.aberration.value = P.aberration;
		composer.render();
	};
	boucle();

	return {
		P,
		detruire() {
			actif = false;
			window.removeEventListener('pointermove', bouge); window.removeEventListener('pointermove', glisser);
			window.removeEventListener('pointerdown', bas); window.removeEventListener('pointerup', haut);
			window.removeEventListener('resize', redim);
			composer.dispose(); renderer.dispose();
		},
	};
}
