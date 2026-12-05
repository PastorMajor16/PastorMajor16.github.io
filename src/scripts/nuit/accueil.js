// ---------------------------------------------------------------------------
// CHEF D'ORCHESTRE de la page d'accueil « Nuit-Mosaïque »
//   intro 3D (1re visite) → scénario du héros → entrées/sorties au défilement,
//   mots géants, salle des trophées, sept métiers animés, globe, galerie 3D.
// ---------------------------------------------------------------------------
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENTREES, R, W, H, lettres, centre, etincelles, impact } from './effets.js';
import { lancerAnimations } from './animations-metiers.js';

gsap.registerPlugin(ScrollTrigger);

export function lancerAccueil() {
	const racine = document.documentElement;
	const reduit = racine.classList.contains('reduit');
	const donnees = JSON.parse(document.getElementById('accueil-donnees').textContent);
	const locale = donnees.lang === 'fr' ? 'fr-FR' : 'en-US';

	// ---------- Entrées / sorties au défilement ----------
	function brancher() {
		document.querySelectorAll('[data-entree]').forEach((el) => {
			const type = el.dataset.entree, delai = +(el.dataset.delai || 0);
			let anim; gsap.set(el, { opacity: 0 });
			const c = el.querySelector('[data-compte]'); if (c) c.textContent = '0' + c.dataset.suffixe;
			const jouer = () => {
				anim?.kill();
				gsap.set(el, { clearProps: 'transform,filter,clipPath' });
				anim = gsap.timeline({ delay: delai }).add(ENTREES[type](el));
				if (c) { const o = { v: 0 }; anim.to(o, { v: +c.dataset.compte, duration: 1.6, ease: 'power3.out', onUpdate: () => (c.textContent = Math.round(o.v).toLocaleString(locale) + c.dataset.suffixe) }, '-=.4'); }
			};
			ScrollTrigger.create({
				trigger: el, start: 'top 90%', end: 'bottom 6%',
				onEnter: jouer, onEnterBack: jouer,
				onLeave: () => { anim?.kill(); anim = gsap.to(el, { y: -160, rotation: R(-8, 8), scale: 0.85, opacity: 0, filter: 'blur(6px)', duration: 0.55, ease: 'power3.in' }); },
				onLeaveBack: () => { anim?.kill(); anim = gsap.to(el, { y: 140, opacity: 0, duration: 0.4, ease: 'power2.in' }); },
			});
		});
	}

	// ---------- Anneaux de texte 3D autour du logo ----------
	const tourneurs = [];
	document.querySelectorAll('[data-anneau]').forEach((a, i) => {
		const txt = [...a.dataset.anneau], r = +a.dataset.r, pas = 360 / txt.length;
		a.innerHTML = txt.map((ch, k) => `<span style="transform:rotateY(${k * pas}deg) translateZ(${r}px)">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
		if (!reduit) tourneurs.push(gsap.to(a, { rotationY: i ? -360 : 360, duration: i ? 36 : 24, repeat: -1, ease: 'none' }));
	});

	// ---------- Le scénario du héros ----------
	function scenarioHeros() {
		const l1 = lettres(document.getElementById('h-l1')), l2 = lettres(document.getElementById('h-l2'));
		const tl = gsap.timeline();
		tl.fromTo('#monde', { y: H(), scale: 0.4, rotationY: -160 }, { y: 0, scale: 1, rotationY: 0, duration: 1.3, ease: 'expo.out',
			onStart: () => { const [x] = centre(document.getElementById('scene')); etincelles(x, H(), 24, ['#e10a33', '#ffb703', '#2156f3', '#fff'], -1); } }, 0)
			.fromTo(tourneurs, { timeScale: 14 }, { timeScale: 1, duration: 3, ease: 'power3.out' }, 0)
			.fromTo(l1, { y: () => -H() * R(0.6, 1), rotation: () => R(-40, 40), opacity: 1 }, { y: 0, rotation: 0, duration: 0.7, ease: 'bounce.out', stagger: 0.08 }, 0.2)
			.add(() => impact(document.getElementById('h-l1'), 1.2), 0.2 + 0.7 * 0.55 + 0.08 * (l1.length - 1))
			.fromTo(l2, { x: () => R(-W() * 0.6, W() * 0.6), y: () => R(-H() * 0.6, H() * 0.6), rotation: () => R(-540, 540), scale: () => R(0.2, 4), opacity: 0 },
				{ x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: { each: 0.03, from: 'random' } }, 0.9)
			.add(ENTREES.tombe(document.getElementById('h-pastille')), 1.3)
			.add(() => { document.getElementById('h-accroche').dataset.cote = 'g'; }, 1.55)
			.add(ENTREES.avion(document.getElementById('h-accroche')), 1.6)
			.fromTo('.mk', { backgroundSize: '0% 38%' }, { backgroundSize: '100% 38%', duration: 0.6, ease: 'power2.inOut', stagger: 0.2 }, 2.4)
			.add(ENTREES.rideau(document.getElementById('h-sous')), 2.1)
			.add(ENTREES.fusee(document.getElementById('h-btns')), 2.4);
		document.querySelectorAll('.etiquette').forEach((e, i) => { e.dataset.cote = i % 2 ? 'd' : 'g'; tl.add(ENTREES.avion(e), 1.8 + i * 0.18); });
		tl.add(() => document.querySelectorAll('.etiquette').forEach((e, i) => gsap.to(e, { y: i % 2 ? 16 : -16, duration: 2.2 + i * 0.35, yoyo: true, repeat: -1, ease: 'sine.inOut' })));
		return tl;
	}
	const cacherHeros = () => {
		lettres(document.getElementById('h-l1')); lettres(document.getElementById('h-l2'));
		gsap.set(['#h-l1 .l', '#h-l2 .l', '#h-pastille', '#h-accroche', '#h-sous', '#h-btns', '.etiquette'], { opacity: 0 });
	};
	const volets = (milieu) => gsap.timeline()
		.fromTo('.volets i', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.45, ease: 'expo.in', stagger: 0.07 })
		.add(milieu)
		.to('.volets i', { scaleY: 0, transformOrigin: '50% 0%', duration: 0.55, ease: 'expo.out', stagger: 0.07 }, '+=.08');

	// ---------- Mots géants : trois transitions différentes ----------
	function motsGeants() {
		const b = [...document.querySelectorAll('.mot b')].map(lettres);
		const autres = (i) => document.querySelectorAll(`.m${i} small, .m${i} p`);
		gsap.set([b[1], b[2], autres(1), autres(2)], { opacity: 0 });
		gsap.timeline({ scrollTrigger: { trigger: '#mots', start: 'top top', end: 'bottom bottom', scrub: 0.7 } })
			.fromTo('#panneau', { scale: 0.78, rotation: -3, borderRadius: 90 }, { scale: 1, rotation: 0, borderRadius: 48, duration: 1 })
			.from(b[0], { x: () => R(-700, 700), y: () => R(-500, 500), rotation: () => R(-300, 300), scale: () => R(0.2, 3), opacity: 0, stagger: { each: 0.04, from: 'random' }, duration: 1 }, 0)
			.from(autres(0), { y: 60, opacity: 0, stagger: 0.2, duration: 0.6 }, 0.5)
			.to({}, { duration: 0.6 })
			.to(b[0], { y: -H(), scaleY: 2, opacity: 0, stagger: { each: 0.04, from: 'center' }, duration: 1, ease: 'power2.in' })
			.to(autres(0), { y: -80, opacity: 0, duration: 0.5 }, '<')
			.to('.f1', { clipPath: 'circle(150% at 50% 50%)', duration: 1.2, ease: 'power2.inOut' }, '<.3')
			.fromTo(b[1], { rotationX: -110, y: 60, opacity: 0, transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, opacity: 1, stagger: 0.06, duration: 1, ease: 'back.out(2)' }, '<.5')
			.fromTo(autres(1), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, duration: 0.6 }, '<.4')
			.to({}, { duration: 0.6 })
			.to(b[1], { y: H(), rotation: () => R(-120, 120), opacity: 0, stagger: { each: 0.05, from: 'random' }, duration: 1, ease: 'power2.in' })
			.to(autres(1), { y: 80, opacity: 0, duration: 0.5 }, '<')
			.to('.f2', { clipPath: 'polygon(0% 0%,130% 0%,100% 100%,0% 100%)', duration: 1, ease: 'power2.inOut' }, '<.3')
			.fromTo(b[2], { scale: 3.5, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', stagger: 0.03, duration: 0.8, ease: 'power4.in' }, '<.5')
			.to('#panneau', { keyframes: { x: [0, -16, 12, -7, 4, 0], rotation: [0, -1, 0.8, -0.4, 0, 0] }, duration: 0.4 })
			.fromTo(autres(2), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, duration: 0.6 }, '<')
			.to({}, { duration: 0.8 });
	}

	// ---------- Bandes de transition ----------
	function bandes() {
		document.querySelectorAll('.bande').forEach((bd, i) => {
			const st = { trigger: bd, start: 'top bottom', end: 'bottom top', scrub: 0.5 };
			gsap.fromTo(bd.querySelector('.piste'), { x: i % 2 ? -W() * 0.6 : 0 }, { x: i % 2 ? 0 : -W() * 0.6, ease: 'none', scrollTrigger: st });
			gsap.timeline({ scrollTrigger: st })
				.fromTo(bd.querySelectorAll('.rubans i'), { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, stagger: 0.12, duration: 0.5 })
				.to(bd.querySelectorAll('.rubans i'), { scaleX: 0, transformOrigin: 'right', stagger: 0.12, duration: 0.5 });
		});
	}

	// ---------- Salle des trophées ----------
	function trophees() {
		const items = [...document.querySelectorAll('.tr-item')], faces = items.map((i) => i.querySelector('.tr-face'));
		const n = items.length, rayon = innerWidth < 700 ? 280 : 420, etat = { tour: 0, auto: 0 };
		let devant = -1, visible = false;
		const nom = document.getElementById('tr-nom'), detail = document.getElementById('tr-detail');
		function placer() {
			let max = -2, idx = 0;
			items.forEach((it, i) => {
				const a = (i / n) * Math.PI * 2 + ((etat.tour + etat.auto) * Math.PI) / 180, c = Math.cos(a), p = (c + 1) / 2;
				gsap.set(it, { x: Math.sin(a) * rayon, z: c * rayon, scale: 0.72 + 0.4 * p, filter: `brightness(${0.35 + 0.65 * p})` });
				if (c > max) { max = c; idx = i; }
			});
			if (idx !== devant) {
				devant = idx; nom.dataset.texte = donnees.trophees[idx][0]; detail.textContent = donnees.trophees[idx][1];
				ENTREES.decode(nom); gsap.fromTo(detail, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
			}
		}
		placer();
		if (reduit) return;
		gsap.ticker.add((t, dt) => { if (visible) { etat.auto -= dt * 0.01; placer(); } });
		gsap.timeline({ scrollTrigger: { trigger: '#trophees', start: 'top top', end: 'bottom bottom', scrub: 0.8, onToggle: (s) => (visible = s.isActive) } })
			.fromTo(faces, { x: () => R(-W() * 0.7, W() * 0.7), y: () => R(-H() * 0.8, H() * 0.8), rotation: () => R(-180, 180), rotationY: () => R(-180, 180), scale: () => R(0.3, 1.8), opacity: 0 },
				{ x: 0, y: 0, rotation: 0, rotationY: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', stagger: { each: 0.06, from: 'random' } })
			.fromTo(['.plateau', '.plateau-or'], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' }, 0.2)
			.from('.tr-titre > *', { y: -120, opacity: 0, stagger: 0.15, duration: 0.6 }, 0)
			.to(etat, { tour: -540, duration: 3, ease: 'none' })
			.to(faces, { y: -H(), rotation: () => R(-60, 60), opacity: 0, stagger: 0.05, duration: 0.8, ease: 'power2.in' })
			.to(['.plateau', '.plateau-or', '.tr-leg', '.tr-titre'], { opacity: 0, duration: 0.5 }, '<.3');
	}

	// ---------- Galerie 3D ----------
	function galerie() {
		const cyl = document.getElementById('g-cyl'), scene = document.getElementById('g-scene');
		const cartes = [...cyl.querySelectorAll('.g-carte')], rayon = +scene.dataset.rayon, pas = +scene.dataset.pas;
		const e = { angle: 0, vit: 0 }; let tire = false, dernierX = 0, visible = false;
		gsap.set(cyl, { rotationX: -6 });
		if (!reduit) gsap.ticker.add(() => { if (!visible) return; if (!tire) { e.angle += -0.12 + e.vit; e.vit *= 0.94; } gsap.set(cyl, { rotationY: e.angle }); });
		scene.addEventListener('pointerdown', (ev) => { tire = true; dernierX = ev.clientX; scene.setPointerCapture(ev.pointerId); });
		scene.addEventListener('pointermove', (ev) => { if (!tire) return; const d = (ev.clientX - dernierX) * 0.25; e.angle += d; e.vit = d; dernierX = ev.clientX; });
		scene.addEventListener('pointerup', () => (tire = false));
		cartes.forEach((c) => c.addEventListener('click', () => {
			if (Math.abs(e.vit) > 1) return;
			const l = document.createElement('div'); l.className = 'loupe';
			l.innerHTML = `<img src="${c.dataset.grande}" alt="${c.querySelector('img').alt}">`;
			document.body.append(l);
			gsap.fromTo(l, { opacity: 0 }, { opacity: 1, duration: 0.3 });
			gsap.fromTo(l.firstChild, { scale: 0.3, rotationY: 90, transformPerspective: 1200 }, { scale: 1, rotationY: 0, duration: 0.8, ease: 'expo.out' });
			l.addEventListener('click', () => gsap.to(l, { opacity: 0, duration: 0.3, onComplete: () => l.remove() }));
		}));
		if (reduit) return;
		gsap.set(cartes, { opacity: 0 });
		ScrollTrigger.create({ trigger: scene, start: 'top 85%', end: 'bottom top', onToggle: (s) => (visible = s.isActive),
			onEnter: () => gsap.fromTo(cartes, { z: -rayon, rotationY: (i) => -i * pas, rotation: () => R(-25, 25), y: () => R(-40, 40), opacity: 0 },
				{ z: 0, rotationY: 0, rotation: 0, y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.07, onStart: () => { e.vit = 6; } }) });
	}

	// ---------- Affiches de conférences : paquet → éventail au défilement, loupe au clic ----------
	function affiches() {
		const cartes = [...document.querySelectorAll('.affiche')], n = cartes.length, mil = (n - 1) / 2, pas = innerWidth < 700 ? 70 : 215;
		const ouvrir = (src, alt) => {
			const l = document.createElement('div'); l.className = 'loupe'; l.innerHTML = `<img src="${src}" alt="${alt}">`; document.body.append(l);
			gsap.fromTo(l, { opacity: 0 }, { opacity: 1, duration: 0.3 });
			gsap.fromTo(l.firstChild, { scale: 0.4, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.6)' });
			l.addEventListener('click', () => gsap.to(l, { opacity: 0, duration: 0.3, onComplete: () => l.remove() }));
		};
		cartes.forEach((c, i) => {
			c.addEventListener('click', () => ouvrir(c.dataset.grande, c.querySelector('img').alt));
			c.addEventListener('pointerenter', () => gsap.to(c, { yPercent: -8, scale: 1.06, zIndex: 20, duration: 0.35 }));
			c.addEventListener('pointerleave', () => gsap.to(c, { yPercent: 0, scale: 1, zIndex: i, duration: 0.35 }));
		});
		const eventail = (k) => ({ x: (i) => (i - mil) * pas * k, y: (i) => Math.abs(i - mil) * 26 * k, rotation: (i) => (i - mil) * 7 * k });
		if (reduit) { gsap.set(cartes, eventail(1)); return; }
		gsap.fromTo(cartes, { x: 0, y: 160, rotation: (i) => R(-6, 6), opacity: 0 }, { ...eventail(1), opacity: 1, ease: 'power2.out', stagger: 0.05,
			scrollTrigger: { trigger: '#eventail', start: 'top 90%', end: 'center 55%', scrub: 0.8 } });
	}

	// ---------- Les sept métiers : un seul ouvert à la fois ----------
	const services = document.querySelectorAll('.service');
	services.forEach((s) => s.querySelector('button').addEventListener('click', () => {
		services.forEach((x) => { const on = x === s && !x.classList.contains('ouvert'); x.classList.toggle('ouvert', on); x.querySelector('button').setAttribute('aria-expanded', String(on)); });
	}));
	lancerAnimations(donnees.lang);

	// ---------- Le logo suit la souris ----------
	const monde = document.getElementById('monde');
	if (!reduit && matchMedia('(pointer: fine)').matches) {
		const rx = gsap.quickTo(monde, 'rotationX', { duration: 0.8, ease: 'power3' }), ry = gsap.quickTo(monde, 'rotationY', { duration: 0.8, ease: 'power3' });
		addEventListener('pointermove', (ev) => { rx((ev.clientY / H() - 0.5) * -22); ry((ev.clientX / W() - 0.5) * 30); });
	}

	// ---------- Liens vers les autres pages : les volets couvrent l'écran avant de partir ----------
	if (!reduit) document.querySelectorAll('a[href^="/"]').forEach((a) => a.addEventListener('click', (ev) => {
		if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button !== 0) return;
		ev.preventDefault(); const href = a.getAttribute('href');
		gsap.fromTo('.volets i', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.45, ease: 'expo.in', stagger: 0.07, onComplete: () => { location.href = href; } });
	}));
	// retour arrière vers une page mise en cache : on enlève les volets
	addEventListener('pageshow', (ev) => { if (ev.persisted) gsap.set('.volets i', { scaleY: 0 }); });

	// ---------- Lancement ----------
	trophees(); galerie(); affiches();
	import('./globe-trajets.js').then(({ lancerGlobe }) => lancerGlobe({ reduit, textes: donnees.trajets, lang: donnees.lang }));
	if (reduit) {
		document.getElementById('intro')?.remove();
		document.querySelectorAll('.mot:not(.m0)').forEach((m) => m.remove());
		return;
	}
	brancher(); motsGeants(); bandes();
	gsap.to('#scene', { yPercent: 25, scale: 0.8, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: '.heros', start: 'top top', end: 'bottom top', scrub: true } });
	cacherHeros();
	if (racine.classList.contains('sans-intro')) {
		document.getElementById('intro')?.remove();
		scenarioHeros();
		return;
	}
	// 1re visite : l'intro 3D, puis les volets, puis le héros
	document.body.style.overflow = 'hidden';
	import('./intro3d.js').then(({ lancerIntro }) => lancerIntro({ fin: (nettoyer) => {
		sessionStorage.setItem('intro-nuit-vue', '1');
		volets(() => { nettoyer(); document.getElementById('intro').remove(); document.body.style.overflow = ''; ScrollTrigger.refresh(); })
			.add(scenarioHeros(), '-=.45');
	} }));
}
