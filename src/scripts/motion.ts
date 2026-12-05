// ---------------------------------------------------------------------------
// Moteur de « motion design » du site (GSAP + ScrollTrigger + SplitText).
//
// Principe : ce fichier repère tout seul les éléments des pages (titres, cartes,
// images, chiffres…) et les anime. Les composants n'ont presque rien à changer.
//
// Accessibilité : si la personne a choisi « réduire les animations » sur son
// appareil, rien ne bouge et tout le contenu reste visible.
// ---------------------------------------------------------------------------
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointeurFin = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let ctx: gsap.Context | null = null;
let splits: SplitText[] = [];
let nettoyages: (() => void)[] = []; // globe 3D, réseau de particules… à détruire au changement de page

const webgl = () => {
	try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
};

// ---------- 1. Intro (seulement à la première visite de la session) ----------
function intro(): Promise<void> {
	const el = document.getElementById('intro');
	if (!el || !document.documentElement.classList.contains('intro')) return Promise.resolve();
	sessionStorage.setItem('intro-vue', '1');
	return new Promise((fin) => {
		const tl = gsap.timeline({
			onComplete: () => {
				document.documentElement.classList.remove('intro');
				el.remove();
				fin();
			},
		});
		tl.from('#intro .intro-k', { scale: 0, rotate: -180, duration: 0.8, ease: 'back.out(1.8)' })
			.from('#intro .intro-nom span', { yPercent: 110, stagger: 0.04, duration: 0.6, ease: 'power4.out' }, '-=0.2')
			.to('#intro .intro-barre', { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, '-=0.3')
			.to('#intro', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.15');
	});
}

// ---------- 2. Éléments globaux (créés une seule fois) ----------
function globaux() {
	// Barre de progression de lecture
	if (!document.getElementById('progression')) {
		const barre = document.createElement('div');
		barre.id = 'progression';
		document.body.appendChild(barre);
	}
	// Curseur personnalisé (ordinateur uniquement)
	if (pointeurFin() && !document.getElementById('curseur')) {
		const c = document.createElement('div');
		c.id = 'curseur';
		document.body.appendChild(c);
		const x = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
		const y = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
		window.addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); c.classList.add('visible'); });
		document.addEventListener('pointerover', (e) => {
			const cible = (e.target as HTMLElement).closest('a, button, video, [data-tilt]');
			c.classList.toggle('grand', !!cible);
		});
		document.addEventListener('pointerleave', () => c.classList.remove('visible'));
	}
}

// ---------- 3. Animations de la page courante ----------
function page() {
	const mm = gsap.matchMedia();
	const main = document.querySelector('main');
	if (!main) return;

	// Barre de progression
	gsap.to('#progression', {
		scaleX: 1, ease: 'none',
		scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
	});

	// En-tête : se cache quand on descend, revient quand on remonte
	const header = document.querySelector('header');
	if (header) {
		ScrollTrigger.create({
			start: 120, end: 'max',
			onUpdate: (st) => header.classList.toggle('cache', st.direction === 1 && st.scroll() > 200),
		});
	}

	// --- Héros de l'accueil et de la page doctorat ---
	const hero = main.querySelector<HTMLElement>('.hero');
	if (hero) {
		const h1 = hero.querySelector('h1');
		const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
		if (h1) {
			const s = SplitText.create(h1, { type: 'chars,words', mask: 'words' });
			splits.push(s);
			tl.from(s.chars, { yPercent: 120, rotate: 8, duration: 1.1, stagger: 0.03 });
		}
		const sel = (q: string) => hero.querySelectorAll(q);
		tl.from(sel('.identite, .bonjour, .surtitre'), { y: 20, opacity: 0, duration: 0.6 }, 0)
			.from(sel('.roles, .titre, .intro'), { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.7')
			.from(sel('.btn'), { y: 20, opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, '-=0.5')
			.from(sel('.legende, .defiler'), { opacity: 0, duration: 0.8 }, '-=0.3');
		const photo = hero.querySelector('.photo-cadre, .photo');
		if (photo) {
			tl.from(photo, { scale: 0.4, rotate: -25, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.2);
			gsap.to(photo, { y: -10, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 });
		}

		// Rôles qui se remplacent (« Je suis … ») avec un effet de lettres
		const role = hero.querySelector<HTMLElement>('.role-tournant');
		if (role?.dataset.roles) {
			const roles: string[] = JSON.parse(role.dataset.roles);
			let i = 0;
			const suivant = () => {
				i = (i + 1) % roles.length;
				gsap.to(role, {
					yPercent: -60, opacity: 0, duration: 0.35, ease: 'power2.in',
					onComplete: () => {
						role.textContent = roles[i];
						const sp = SplitText.create(role, { type: 'chars' });
						gsap.fromTo(role, { yPercent: 0, opacity: 1 }, { yPercent: 0, opacity: 1, duration: 0 });
						gsap.from(sp.chars, { yPercent: 80, opacity: 0, rotateX: -90, stagger: 0.025, duration: 0.5, ease: 'back.out(2)', onComplete: () => sp.revert() });
					},
				});
			};
			const minuterie = window.setInterval(suivant, 2600);
			nettoyages.push(() => window.clearInterval(minuterie));
		}

		// Le texte du héros s'éloigne en douceur quand on descend (parallaxe)
		gsap.to(hero.querySelector('.texte'), {
			yPercent: -15, opacity: 0.2, ease: 'none',
			scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	// --- EXPÉRIENCE CINÉMATIQUE (accueil) : scène 3D + scénario au défilement ---
	const exp = main.querySelector<HTMLElement>('[data-experience]');
	if (exp && webgl()) lancerExperience(main, exp);

	// --- Titres de page (h1 hors héros) ---
	main.querySelectorAll<HTMLElement>('h1').forEach((h) => {
		if (h.closest('.hero')) return;
		const s = SplitText.create(h, { type: 'words,chars', mask: 'words' });
		splits.push(s);
		gsap.from(s.chars, { yPercent: 110, duration: 0.9, stagger: 0.02, ease: 'power4.out' });
	});

	// --- Titres de section (h2) : les mots montent ligne par ligne ---
	main.querySelectorAll<HTMLElement>('h2').forEach((h) => {
		if (h.closest('.hero, [data-domaine]')) return; // les titres des cartes projets bougent avec leur carte
		const s = SplitText.create(h, { type: 'words,lines', mask: 'lines' });
		splits.push(s);
		gsap.from(s.words, {
			yPercent: 110, duration: 0.8, stagger: 0.05, ease: 'power3.out',
			scrollTrigger: { trigger: h, start: 'top 88%' },
			// petit « glitch » holographique quand le titre arrive
			onStart: () => { h.classList.add('glitch'); setTimeout(() => h.classList.remove('glitch'), 750); },
		});
	});

	// --- Apparitions en cascade au défilement ---
	const groupes = [
		'.chiffre', '.fait', '.carte', '.structures .carte', 'article', '.pistes li',
		'.coches li', '.frise li', '.pastilles li', '.exemples li', '.phase', '.filtres button',
		'.intro', '.sous', '.position p', 'figure', '.videos figure', '.deux > section',
	];
	const deja = new Set<Element>();
	const cibles = gsap.utils.toArray<HTMLElement>(main.querySelectorAll(groupes.join(','))).filter((el) => {
		if (el.closest('.hero, .parcours') || el.matches('[data-domaine]') || deja.has(el)) return false;
		deja.add(el);
		return true;
	});
	gsap.set(cibles, { opacity: 0, y: 40 });
	ScrollTrigger.batch(cibles, {
		start: 'top 92%',
		onEnter: (lot) => gsap.to(lot, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', overwrite: true }),
	});

	// --- Cartes projets (page Projets) : arrivée en cascade, sans attendre le défilement
	//     (le filtre les déplace ensuite avec Flip, voir ListeProjets.astro)
	const cartesProjets = main.querySelectorAll('.carte[data-domaine]');
	if (cartesProjets.length) gsap.from(cartesProjets, { opacity: 0, y: 60, rotateX: -15, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.3 });

	// --- Images des galeries : rideau qui s'ouvre + léger zoom ---
	main.querySelectorAll<HTMLElement>('figure img, .visuel img, .image').forEach((img) => {
		if (img.closest('[data-domaine]')) return;
		gsap.fromTo(img,
			{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 },
			{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: img, start: 'top 90%' } });
	});

	// --- Compteurs : les chiffres défilent jusqu'à leur valeur ---
	main.querySelectorAll<HTMLElement>('.chiffre strong, .fait strong').forEach((el) => {
		const texte = el.textContent?.trim() ?? '';
		if (!/^\d[\d\s  ,]*$/.test(texte)) return; // seulement les nombres simples
		const cible = Number(texte.replace(/[^\d]/g, ''));
		if (cible >= 1900 && cible <= 2100) return; // une année ne se « compte » pas
		const espace = /[\s  ]/.test(texte);
		const virgule = texte.includes(',');
		const obj = { v: 0 };
		gsap.to(obj, {
			v: cible, duration: 2, ease: 'power2.out',
			scrollTrigger: { trigger: el, start: 'top 90%' },
			onUpdate: () => {
				const n = Math.round(obj.v);
				el.textContent = espace ? n.toLocaleString('fr-FR') : virgule ? n.toLocaleString('en-US') : String(n);
			},
		});
	});

	// --- Frise chronologique : la ligne se dessine au défilement ---
	main.querySelectorAll<HTMLElement>('.frise').forEach((f) => {
		const trait = document.createElement('span');
		trait.className = 'frise-trait';
		f.prepend(trait);
		gsap.fromTo(trait, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 75%', end: 'bottom 60%', scrub: true } });
	});

	// --- Bandeau défilant (accueil) : accélère avec la vitesse du défilement ---
	const bande = main.querySelector<HTMLElement>('.bandeau-piste');
	if (bande) {
		const boucle = gsap.to(bande, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
		ScrollTrigger.create({
			onUpdate: (st) => {
				const v = gsap.utils.clamp(-6, 6, st.getVelocity() / 300);
				gsap.to(boucle, { timeScale: v >= 0 ? 1 + v : -1 + v, duration: 0.2, overwrite: true });
				gsap.to(boucle, { timeScale: st.direction === 1 ? 1 : -1, duration: 1, delay: 0.2 });
			},
		});
	}

	// --- « Mon parcours » : panneaux qui défilent à l'horizontale (ordinateur) ---
	mm.add('(min-width: 64rem)', () => {
		const sec = main.querySelector<HTMLElement>('.parcours');
		const piste = sec?.querySelector<HTMLElement>('.piste');
		if (!sec || !piste) return;
		const distance = () => piste.scrollWidth - piste.clientWidth + 0;
		const largeur = () => piste.scrollWidth - (sec.clientWidth - parseFloat(getComputedStyle(sec).paddingLeft) * 2);
		const tl = gsap.timeline({
			scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + largeur(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
		});
		tl.to(piste, { x: () => -largeur(), ease: 'none' }, 0)
			.to(sec.querySelector('.barre span'), { scaleX: 1, ease: 'none' }, 0);
		// chaque grande année glisse un peu plus vite que sa carte (profondeur)
		sec.querySelectorAll<HTMLElement>('.annee').forEach((a) => {
			gsap.fromTo(a, { xPercent: 30 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: a.parentElement!, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true } });
		});
		void distance;
	});
	// Téléphone : les étapes apparaissent l'une après l'autre
	mm.add('(max-width: 63.99rem)', () => {
		gsap.utils.toArray<HTMLElement>('.parcours .etape').forEach((e, i) => {
			gsap.from(e, { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 88%' } });
		});
	});

	// --- Réseau de particules (page Doctorat) ---
	const reseau = main.querySelector<HTMLCanvasElement>('canvas.reseau');
	if (reseau) nettoyages.push(lancerReseau(reseau));

	// --- Défilement horizontal de la galerie NGI (ordinateur) ---
	mm.add('(min-width: 64rem)', () => {
		const sec = main.querySelector<HTMLElement>('.galerie.horizontale');
		const piste = sec?.querySelector<HTMLElement>('.grille');
		if (!sec || !piste) return;
		sec.classList.add('hscroll-actif');
		const distance = () => piste.scrollWidth - sec.clientWidth;
		gsap.to(piste, {
			x: () => -distance(), ease: 'none',
			scrollTrigger: { trigger: sec, start: 'top 8%', end: () => '+=' + distance(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
		});
		return () => sec.classList.remove('hscroll-actif');
	});

	// --- Ordinateur seulement : cartes en 3D et boutons « aimantés » ---
	mm.add('(hover: hover) and (pointer: fine)', () => {
		const cartes = main.querySelectorAll<HTMLElement>('.carte, .structures .carte, .pistes li, figure, .fait, .chiffre, .recherche article');
		cartes.forEach((c) => {
			c.dataset.tilt = '';
			const rx = gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: 'power3' });
			const ry = gsap.quickTo(c, 'rotationY', { duration: 0.5, ease: 'power3' });
			gsap.set(c, { transformPerspective: 900 });
			const bouge = (e: PointerEvent) => {
				const r = c.getBoundingClientRect();
				c.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
				c.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
				ry(((e.clientX - r.left) / r.width - 0.5) * 10);
				rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
			};
			const sort = () => { rx(0); ry(0); };
			c.addEventListener('pointermove', bouge);
			c.addEventListener('pointerleave', sort);
		});
		document.querySelectorAll<HTMLElement>('.btn, .langue').forEach((b) => {
			const x = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' });
			const y = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
			b.addEventListener('pointermove', (e) => {
				const r = b.getBoundingClientRect();
				x((e.clientX - r.left - r.width / 2) * 0.3);
				y((e.clientY - r.top - r.height / 2) * 0.4);
			});
			b.addEventListener('pointerleave', () => { x(0); y(0); });
		});
	});
}

// ---------- Scénario de l'expérience cinématique ----------
// Chaque section de l'accueil porte un attribut data-scene ; quand on l'atteint,
// la scène 3D passe à l'état correspondant (transition de 1,8 s, façon plan de cinéma).
type Etat = Partial<import('./experience').Parametres>;
const ETATS: Record<string, Etat> = {
	globe:   { logo: 1, logoX: 1.25, globeOpacite: 0, globeX: 1.25, globeEchelle: 0.8, verrou: 0, cameraZ: 4.2, particules: 0, forme: 0, tunnel: 0, aberration: 1 },
	plongee: { logo: 0, globeX: 0, globeY: 0, globeEchelle: 1.6, globeOpacite: 1, verrou: 1, cibleLat: 12.37, cibleLon: -1.53, cameraZ: 3.4, particules: 0, forme: 0, tunnel: 0, aberration: 1.5 },
	tunnel:  { logo: 0, globeX: 0, globeEchelle: 0.4, globeOpacite: 0, verrou: 1, cameraZ: 4.2, particules: 0, tunnel: 1, aberration: 2.2 },
	lettre:  { logo: 0, globeOpacite: 0, tunnel: 0, particules: 1, forme: 1, cameraZ: 4.6, aberration: 1 },
	chine:   { logo: 0, globeX: -1.2, globeY: 0, globeEchelle: 0.95, globeOpacite: 1, verrou: 1, cibleLat: 30.5, cibleLon: 112, cameraZ: 4.2, particules: 0.35, forme: 2, tunnel: 0, aberration: 1.2 },
	noeud:   { logo: 0, globeOpacite: 0, particules: 1, forme: 3, cameraZ: 4.4, tunnel: 0, aberration: 1 },
	galaxie: { logo: 0, globeX: 0, globeY: 0.2, globeEchelle: 0.7, globeOpacite: 0.8, verrou: 0, particules: 1, forme: 4, cameraZ: 5.2, tunnel: 0, aberration: 1.4 },
};
function lancerExperience(main: HTMLElement, exp: HTMLElement) {
	const canvas = exp.querySelector('canvas')!;
	const etiquettes = [...exp.querySelectorAll<HTMLElement>('.ville')];
	const villes = JSON.parse(exp.dataset.villes ?? '[]');
	import('./experience').then(({ creerExperience }) => {
		if (!document.body.contains(canvas)) return; // la page a changé entre-temps
		const xp = creerExperience(canvas, villes, etiquettes);
		nettoyages.push(() => xp.detruire());
		const P = xp.P;
		// 1. Arrivée : vitesse lumière, puis le globe apparaît
		gsap.timeline()
			.to(P, { vitesse: 0, aberration: 1, duration: 2.6, ease: 'expo.out' }, 0.1)
			// le logo s'assemble pièce par pièce pendant que la vitesse lumière ralentit
			.to(P, { assemblage: 1, duration: 2.8, ease: 'power3.out' }, 0.5);
		window.dispatchEvent(new CustomEvent('son:warp'));
		// 2. Scénario : chaque section déclenche son « plan »
		let courant = 'globe';
		const aller = (nom: string) => {
			if (nom === courant || !ETATS[nom]) return;
			courant = nom;
			const etat = { ...ETATS[nom] };
			// petit coup de vitesse lumière à chaque changement de plan
			gsap.timeline()
				.to(P, { vitesse: 0.35, duration: 0.35, ease: 'power2.in' })
				.to(P, { vitesse: 0, duration: 1.4, ease: 'expo.out' });
			gsap.to(P, { ...etat, duration: 1.8, ease: 'power3.inOut', overwrite: 'auto' });
			window.dispatchEvent(new CustomEvent('son:scene', { detail: nom }));
		};
		main.querySelectorAll<HTMLElement>('[data-scene]').forEach((sec) => {
			ScrollTrigger.create({
				trigger: sec, start: 'top 55%', end: 'bottom 45%',
				onEnter: () => aller(sec.dataset.scene!),
				onEnterBack: () => aller(sec.dataset.scene!),
			});
		});
	});
}

// ---------- Réseau de particules (canvas 2D) : des nœuds reliés, attirés par la souris ----------
function lancerReseau(canvas: HTMLCanvasElement): () => void {
	const c = canvas.getContext('2d')!;
	const couleurs = ['#ff3b4e', '#ffffff', '#c9d3e6'];
	let w = 0, h = 0, actif = true;
	const souris = { x: -999, y: -999 };
	const dpr = Math.min(devicePixelRatio, 2);
	type P = { x: number; y: number; vx: number; vy: number; c: string; r: number };
	let pts: P[] = [];
	const init = () => {
		w = canvas.clientWidth; h = canvas.clientHeight;
		canvas.width = w * dpr; canvas.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
		const n = Math.round(Math.min(90, (w * h) / 9000));
		pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, c: couleurs[Math.floor(Math.random() * 3)], r: 1.5 + Math.random() * 2 }));
	};
	const bouge = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); souris.x = e.clientX - r.left; souris.y = e.clientY - r.top; };
	window.addEventListener('pointermove', bouge);
	const ro = new ResizeObserver(init); ro.observe(canvas); init();
	const dessin = () => {
		if (!actif) return;
		requestAnimationFrame(dessin);
		c.clearRect(0, 0, w, h);
		for (const p of pts) {
			const dx = souris.x - p.x, dy = souris.y - p.y, d = Math.hypot(dx, dy);
			if (d < 160) { p.vx += dx / d * 0.02; p.vy += dy / d * 0.02; }
			p.vx *= 0.985; p.vy *= 0.985;
			p.x += p.vx + Math.sin(p.y * 0.01) * 0.1; p.y += p.vy;
			if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
		}
		for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
			const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
			if (d < 120) { c.strokeStyle = `rgba(140,196,255,${(1 - d / 120) * 0.35})`; c.lineWidth = 1; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
		}
		for (const p of pts) { c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill(); }
	};
	dessin();
	return () => { actif = false; ro.disconnect(); window.removeEventListener('pointermove', bouge); };
}

// ---------- Cycle de vie avec les transitions de page d'Astro ----------
async function demarrer() {
	document.documentElement.classList.add('pret');
	if (reduit()) return; // mouvement réduit : on laisse la page telle quelle
	globaux();
	await intro();
	ctx = gsap.context(page);
	// Recalcule les positions une fois les images chargées
	window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

function nettoyer() {
	nettoyages.forEach((n) => n());
	nettoyages = [];
	splits.forEach((s) => s.revert());
	splits = [];
	ctx?.revert();
	ctx = null;
	ScrollTrigger.getAll().forEach((t) => t.kill());
}

document.addEventListener('astro:page-load', demarrer);
document.addEventListener('astro:before-swap', nettoyer);
document.addEventListener('astro:after-swap', () => {
	if (!reduit()) document.documentElement.classList.add('motion', 'pret');
});
