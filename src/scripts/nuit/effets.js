// ---------------------------------------------------------------------------
// BOÎTE À EFFETS de l'accueil « Nuit-Mosaïque » (GSAP)
// Huit façons d'entrer en scène : tombe · fusee · avion · tampon · explose · flip · rideau · decode
// + le « BIM » (onde de choc, étincelles, tremblement) et le découpage en lettres.
// ---------------------------------------------------------------------------
import gsap from 'gsap';

export const R = gsap.utils.random;
export const W = () => innerWidth;
export const H = () => innerHeight;

// Découpe un élément en lettres (en gardant les mots entiers et les <br>)
export function lettres(el) {
	if (el.dataset.decoupe) return el.querySelectorAll('.l');
	el.dataset.decoupe = 1;
	const noeuds = [...el.childNodes]; el.innerHTML = '';
	noeuds.forEach((n) => {
		if (n.nodeType !== 3) { el.append(n); return; }
		n.textContent.split(/(\s+)/).forEach((m) => {
			if (!m) return;
			if (/^\s+$/.test(m)) { el.append(' '); return; }
			const s = document.createElement('span'); s.className = 'mw';
			s.innerHTML = [...m].map((c) => `<span class="l">${c}</span>`).join('');
			el.append(s);
		});
	});
	return el.querySelectorAll('.l');
}
export const centre = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r]; };

export function etincelles(x, y, n, couleurs, sens = -1) {
	for (let i = 0; i < n; i++) {
		const p = document.createElement('div'); p.className = 'etincelle';
		p.style.background = couleurs[i % couleurs.length]; document.body.append(p);
		gsap.fromTo(p, { x, y, scale: R(0.6, 1.6) }, { x: x + R(-160, 160), y: y + sens * R(20, 140), scale: 0, duration: R(0.5, 1), ease: 'power3.out', onComplete: () => p.remove() });
	}
}
// Onde de choc + étincelles + tremblement (le « BIM »)
export function impact(el, force = 1, couleur = '#ffb703') {
	const [x, y, r] = centre(el);
	const o = document.createElement('div'); o.className = 'onde'; o.style.borderColor = couleur; document.body.append(o);
	gsap.fromTo(o, { x, y, scale: 0, opacity: 1 }, { scale: 4 + force * 3, opacity: 0, duration: 0.7, ease: 'expo.out', onComplete: () => o.remove() });
	etincelles(x, r.bottom, 10 * force, [couleur, '#ffffff', '#e10a33']);
	const zone = el.closest('section') || el;
	gsap.fromTo(zone, { x: 0, y: 0 }, { keyframes: { x: [0, -9 * force, 7 * force, -4 * force, 2, 0], y: [0, 4 * force, -3 * force, 2, 0, 0] }, duration: 0.42, ease: 'none', clearProps: 'transform' });
}

export const ENTREES = {
	// tombe du haut et rebondit : BIM
	tombe(el) {
		return gsap.timeline()
			.fromTo(el, { y: -H() * 0.75, rotation: R(-10, 10), opacity: 1 }, { y: 0, rotation: 0, duration: 0.75, ease: 'power3.in' })
			.add(() => impact(el, 0.8))
			.to(el, { keyframes: { scaleY: [1, 0.82, 1.06, 1], scaleX: [1, 1.12, 0.97, 1] }, transformOrigin: '50% 100%', duration: 0.45, ease: 'power2.out' });
	},
	// décolle d'en bas comme une fusée, avec une traînée d'étincelles
	fusee(el) {
		const [x, , r] = centre(el);
		return gsap.timeline()
			.fromTo(el, { y: H() * 0.8, scaleY: 1.9, scaleX: 0.65, filter: 'blur(14px)', opacity: 0 },
				{ y: 0, scaleY: 1, scaleX: 1, filter: 'blur(0px)', opacity: 1, duration: 0.85, ease: 'expo.out',
					onStart: () => etincelles(x, r.bottom + 60, 14, ['#e10a33', '#ffb703', '#ffffff'], 1) })
			.to(el, { y: -14, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' });
	},
	// arrive en virage comme un avion (gauche ou droite), s'incline puis se pose
	avion(el) {
		const s = el.dataset.cote === 'd' ? 1 : -1;
		return gsap.timeline().fromTo(el,
			{ x: s * W() * 0.9, y: -180, rotation: s * 14, skewX: s * -12, opacity: 0 },
			{ keyframes: [
				{ x: s * W() * 0.25, y: 30, rotation: s * -5, skewX: s * 6, opacity: 1, duration: 0.55, ease: 'power2.out' },
				{ x: 0, y: 0, rotation: 0, skewX: 0, duration: 0.6, ease: 'back.out(2)' }] });
	},
	// écrase l'écran comme un tampon
	tampon(el) {
		return gsap.timeline()
			.fromTo(el, { scale: 2.6, rotation: -8, opacity: 0, filter: 'blur(10px)' }, { scale: 1, rotation: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power4.in' })
			.add(() => impact(el, 1.6, '#e10a33'));
	},
	// les lettres arrivent de partout et s'assemblent
	explose(el) {
		const ls = lettres(el); gsap.set(el, { opacity: 1 });
		return gsap.timeline().fromTo(ls,
			{ x: () => R(-W() * 0.5, W() * 0.5), y: () => R(-H() * 0.5, H() * 0.5), rotation: () => R(-360, 360), scale: () => R(0.2, 3), opacity: 0 },
			{ x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: { each: 0.025, from: 'random' } })
			.add(() => impact(el, 0.6, '#ffffff'), '-=.35');
	},
	// les lettres basculent comme des panneaux d'aéroport
	flip(el) {
		const ls = lettres(el); gsap.set(el, { opacity: 1, perspective: 600 });
		return gsap.timeline().fromTo(ls, { rotationX: -110, y: 30, opacity: 0, transformOrigin: '50% 100%' },
			{ rotationX: 0, y: 0, opacity: 1, duration: 0.8, ease: 'back.out(2.2)', stagger: 0.035 });
	},
	// un rideau balaie et dévoile
	rideau(el) {
		return gsap.timeline().fromTo(el, { clipPath: 'inset(0 100% 0 0 round 12px)', opacity: 1 }, { clipPath: 'inset(0 0% 0 0 round 12px)', duration: 0.9, ease: 'expo.inOut' });
	},
	// texte « piraté » qui se décode
	decode(el) {
		const fin = (el.dataset.texte ??= el.textContent); const car = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$';
		gsap.set(el, { opacity: 1 }); const o = { p: 0 };
		return gsap.to(o, { p: 1, duration: 1.2, ease: 'power1.out', onUpdate: () => {
			const n = Math.floor(o.p * fin.length);
			el.textContent = fin.slice(0, n) + [...fin.slice(n)].map((c) => (c === ' ' ? ' ' : car[(Math.random() * car.length) | 0])).join('');
		} });
	},
};
