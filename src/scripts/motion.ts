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
	const hero = main.querySelector('.hero');
	if (hero) {
		const h1 = hero.querySelector('h1');
		const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
		if (h1) {
			const s = SplitText.create(h1, { type: 'chars,words', mask: 'words' });
			splits.push(s);
			tl.from(s.chars, { yPercent: 120, rotate: 8, duration: 1, stagger: 0.025 });
		}
		tl.from(hero.querySelectorAll('.bonjour, .surtitre'), { y: 20, opacity: 0, duration: 0.6 }, 0)
			.from(hero.querySelectorAll('.titre, .intro'), { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.6')
			.from(hero.querySelectorAll('.btn'), { y: 20, opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, '-=0.5')
			.from(hero.querySelector('.photo-cadre, .photo'), { scale: 0.4, rotate: -25, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0.2);
		// Le portrait flotte légèrement
		const photo = hero.querySelector('.photo-cadre, .photo');
		if (photo) gsap.to(photo, { y: -10, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5 });
		// Le héros s'éloigne en douceur quand on descend (parallaxe)
		gsap.to(hero.querySelector('.texte'), {
			yPercent: -12, opacity: 0.4, ease: 'none',
			scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
		});
	}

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
		if (el.closest('.hero') || el.matches('[data-domaine]') || deja.has(el)) return false;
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
