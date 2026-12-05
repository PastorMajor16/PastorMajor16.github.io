// ---------------------------------------------------------------------------
// Globe 3D interactif (Three.js) : le monde en points lumineux, avec des arcs
// de lumière Ouagadougou → Chine et Ouagadougou → Beyrouth.
// Chargé seulement si l'appareil sait faire de la 3D (WebGL) et sans « mouvement réduit ».
// ---------------------------------------------------------------------------
// Imports nommés : seules les pièces utilisées de Three.js sont incluses (fichier plus léger)
import {
	AdditiveBlending,
	BackSide,
	BufferAttribute,
	BufferGeometry,
	Clock,
	Color,
	CubicBezierCurve3,
	DoubleSide,
	Group,
	Line,
	LineBasicMaterial,
	MathUtils,
	Mesh,
	MeshBasicMaterial,
	PerspectiveCamera,
	Points,
	PointsMaterial,
	RingGeometry,
	Scene,
	ShaderMaterial,
	SphereGeometry,
	Vector3,
	WebGLRenderer,
} from 'three';
import points from '../data/globe-points.json';

export interface Ville { nom: string; lat: number; lon: number; principale?: boolean }

const RAYON = 1;
// Palette NGI : continents bleus, villes et arcs rouge et jaune
const VERT = new Color('#8cc4ff'); // (nom historique) points clairs
const VERT_FONCE = new Color('#2f6fed'); // points foncés
const OR = new Color('#ffc93c');
const ROUGE = new Color('#ff3b4e');

// Latitude/longitude → position sur la sphère
function versXYZ(lat: number, lon: number, r = RAYON) {
	const phi = ((90 - lat) * Math.PI) / 180;
	const theta = ((lon + 180) * Math.PI) / 180;
	return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export function creerGlobe(canvas: HTMLCanvasElement, villes: Ville[], etiquettes: HTMLElement[]) {
	const mobile = window.matchMedia('(max-width: 48rem)').matches;
	const renderer = new WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));

	const scene = new Scene();
	const camera = new PerspectiveCamera(40, 1, 0.1, 100);
	camera.position.set(0, 0, 3.6);

	const monde = new Group(); // tout ce qui tourne avec la Terre
	scene.add(monde);

	// --- Sphère sombre : cache les points de la face arrière ---
	monde.add(new Mesh(
		new SphereGeometry(RAYON * 0.995, 64, 64),
		new MeshBasicMaterial({ color: '#0a1a33', transparent: true, opacity: 0.92 }),
	));

	// --- Les terres en points (shader : points ronds qui scintillent) ---
	const n = points.length;
	const pos = new Float32Array(n * 3);
	const alea = new Float32Array(n);
	(points as number[][]).forEach(([lat, lon], i) => {
		versXYZ(lat, lon, RAYON * 1.002).toArray(pos, i * 3);
		alea[i] = Math.random();
	});
	const geoPoints = new BufferGeometry();
	geoPoints.setAttribute('position', new BufferAttribute(pos, 3));
	geoPoints.setAttribute('alea', new BufferAttribute(alea, 1));
	const matPoints = new ShaderMaterial({
		transparent: true,
		depthWrite: false,
		uniforms: { temps: { value: 0 }, taille: { value: (mobile ? 2.2 : 2.6) * renderer.getPixelRatio() }, c1: { value: VERT }, c2: { value: VERT_FONCE } },
		vertexShader: `
			attribute float alea; uniform float temps; uniform float taille; varying float vScint; varying float vFace;
			void main() {
				vec4 mv = modelViewMatrix * vec4(position, 1.0);
				vScint = 0.55 + 0.45 * sin(temps * 1.6 + alea * 40.0);
				vFace = dot(normalize(normalMatrix * position), vec3(0.0, 0.0, 1.0));
				gl_PointSize = taille * (0.7 + alea * 0.6);
				gl_Position = projectionMatrix * mv;
			}`,
		fragmentShader: `
			uniform vec3 c1; uniform vec3 c2; varying float vScint; varying float vFace;
			void main() {
				float d = length(gl_PointCoord - 0.5);
				if (d > 0.5) discard;
				float bord = smoothstep(0.5, 0.15, d);
				vec3 c = mix(c2, c1, vScint);
				gl_FragColor = vec4(c, bord * (0.35 + 0.65 * smoothstep(-0.1, 0.6, vFace)));
			}`,
	});
	monde.add(new Points(geoPoints, matPoints));

	// --- Halo atmosphérique (dégradé sur le bord du globe) ---
	scene.add(new Mesh(
		new SphereGeometry(RAYON * 1.12, 64, 64),
		new ShaderMaterial({
			transparent: true, side: BackSide, blending: AdditiveBlending, depthWrite: false,
			vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
			fragmentShader: `varying vec3 vN; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, vec3(0.0,0.0,1.0))), 4.0); gl_FragColor = vec4(0.25, 0.5, 1.0, 1.0) * i * 1.1; }`,
		}),
	));

	// --- Étoiles ---
	const nbEtoiles = mobile ? 500 : 1400;
	const posE = new Float32Array(nbEtoiles * 3);
	for (let i = 0; i < nbEtoiles; i++) {
		const v = new Vector3().randomDirection().multiplyScalar(8 + Math.random() * 14);
		v.toArray(posE, i * 3);
	}
	const geoE = new BufferGeometry();
	geoE.setAttribute('position', new BufferAttribute(posE, 3));
	const etoiles = new Points(geoE, new PointsMaterial({ color: '#cfe3f5', size: 0.035, transparent: true, opacity: 0.7, depthWrite: false }));
	scene.add(etoiles);

	// --- Villes : point doré + onde qui pulse ---
	const pulsations: Mesh[] = [];
	const posVilles = villes.map((v) => versXYZ(v.lat, v.lon));
	posVilles.forEach((p, i) => {
		const pin = new Mesh(new SphereGeometry(villes[i].principale ? 0.024 : 0.016, 16, 16), new MeshBasicMaterial({ color: villes[i].principale ? ROUGE : OR }));
		pin.position.copy(p);
		monde.add(pin);
		const onde = new Mesh(new RingGeometry(0.02, 0.028, 40), new MeshBasicMaterial({ color: villes[i].principale ? ROUGE : OR, transparent: true, side: DoubleSide, depthWrite: false }));
		onde.position.copy(p.clone().multiplyScalar(1.003));
		onde.lookAt(p.clone().multiplyScalar(2));
		onde.userData.decalage = i * 0.7;
		monde.add(onde);
		pulsations.push(onde);
	});

	// --- Arcs de lumière depuis la ville principale (Ouagadougou) ---
	const origine = posVilles[villes.findIndex((v) => v.principale)] ?? posVilles[0];
	const arcs: { courbe: CubicBezierCurve3; ligne: Line; comete: Mesh; delai: number; nb: number }[] = [];
	posVilles.forEach((dest, i) => {
		if (dest === origine) return;
		const distance = origine.distanceTo(dest);
		const haut = 1 + distance * 0.45;
		const c1 = origine.clone().lerp(dest, 0.25).normalize().multiplyScalar(haut);
		const c2 = origine.clone().lerp(dest, 0.75).normalize().multiplyScalar(haut);
		const courbe = new CubicBezierCurve3(origine, c1, c2, dest);
		const nb = 120;
		const geo = new BufferGeometry().setFromPoints(courbe.getPoints(nb));
		geo.setDrawRange(0, 0);
		// les arcs alternent rouge et jaune
		const ligne = new Line(geo, new LineBasicMaterial({ color: arcs.length % 2 ? OR : ROUGE, transparent: true, opacity: 0.9 }));
		monde.add(ligne);
		const comete = new Mesh(new SphereGeometry(0.018, 12, 12), new MeshBasicMaterial({ color: '#ffffff' }));
		monde.add(comete);
		arcs.push({ courbe, ligne, comete, delai: 1.2 + arcs.length * 0.6, nb });
	});

	// Orientation de départ : l'Afrique face à nous (puis le globe tourne vers l'Asie)
	// (la longitude au centre de l'écran vaut -90° - rotation.y)
	monde.rotation.y = MathUtils.degToRad(-110);
	monde.rotation.x = 0.28;

	// --- Interaction : la souris incline le globe, on peut le faire tourner en glissant ---
	const cible = { x: 0, y: 0 };
	let glisse = false, dernierX = 0, vitesseMain = 0;
	const surBouge = (e: PointerEvent) => {
		const r = canvas.getBoundingClientRect();
		cible.x = ((e.clientY - r.top) / r.height - 0.5) * 0.35;
		cible.y = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
		if (glisse) { vitesseMain = (e.clientX - dernierX) * 0.004; dernierX = e.clientX; }
	};
	canvas.addEventListener('pointerdown', (e) => { glisse = true; dernierX = e.clientX; canvas.setPointerCapture(e.pointerId); });
	canvas.addEventListener('pointerup', () => { glisse = false; });
	window.addEventListener('pointermove', surBouge);

	// --- Taille du canvas ---
	const redim = () => {
		const { clientWidth: w, clientHeight: h } = canvas;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	};
	const ro = new ResizeObserver(redim);
	ro.observe(canvas);
	redim();

	// --- Boucle d'animation (en pause quand le globe n'est pas visible) ---
	let visible = true, actif = true;
	const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
	io.observe(canvas);
	const horloge = new Clock();
	const tmp = new Vector3();
	let entree = 0; // 0 → 1 : animation d'arrivée du globe

	const boucle = () => {
		if (!actif) return;
		requestAnimationFrame(boucle);
		if (!visible || document.hidden) return;
		const dt = Math.min(horloge.getDelta(), 0.05);
		const t = horloge.elapsedTime;
		entree = Math.min(1, entree + dt * 0.6);
		const e = 1 - Math.pow(1 - entree, 3);

		matPoints.uniforms.temps.value = t;
		// rotation automatique + élan de la main
		vitesseMain *= 0.94;
		monde.rotation.y -= dt * 0.05 - vitesseMain;
		scene.rotation.x += (cible.x - scene.rotation.x) * 0.05;
		scene.rotation.y += (cible.y - scene.rotation.y) * 0.05;
		scene.scale.setScalar(0.6 + 0.4 * e);
		etoiles.rotation.y = t * 0.01;

		// ondes des villes
		pulsations.forEach((o) => {
			const p = ((t + o.userData.decalage) % 2) / 2;
			o.scale.setScalar(1 + p * 4);
			(o.material as MeshBasicMaterial).opacity = 1 - p;
		});
		// arcs qui se dessinent, puis comète qui voyage en boucle
		arcs.forEach((a) => {
			const p = MathUtils.clamp((t - a.delai) / 1.6, 0, 1);
			a.ligne.geometry.setDrawRange(0, Math.floor(p * (a.nb + 1)));
			const q = ((t - a.delai) % 3) / 3;
			a.comete.visible = p >= 1;
			if (p >= 1) a.comete.position.copy(a.courbe.getPoint(q));
		});
		// étiquettes HTML des villes (cachées quand la ville passe derrière)
		etiquettes.forEach((el, i) => {
			tmp.copy(posVilles[i]).applyMatrix4(monde.matrixWorld);
			const face = tmp.clone().normalize().dot(camera.position.clone().normalize());
			tmp.project(camera);
			el.style.transform = `translate(${((tmp.x + 1) / 2) * canvas.clientWidth}px, ${((1 - tmp.y) / 2) * canvas.clientHeight}px)`;
			el.style.opacity = String(MathUtils.clamp((face - 0.15) * 4, 0, 1) * e);
		});
		renderer.render(scene, camera);
	};
	boucle();

	// Pour le défilement : le globe recule et s'efface (piloté par motion.ts)
	return {
		monde, scene, camera,
		detruire() {
			actif = false;
			ro.disconnect(); io.disconnect();
			window.removeEventListener('pointermove', surBouge);
			renderer.dispose();
		},
	};
}
