// ---------------------------------------------------------------------------
// Ambiance sonore de l'expérience, entièrement SYNTHÉTISÉE (Web Audio API) :
// aucun fichier audio à télécharger, aucun droit d'auteur.
//   • nappe futuriste (oscillateurs + filtre qui respire + réverbération) ;
//   • petits sons d'interface au survol et au clic ;
//   • « whoosh » de vitesse lumière et grondement aux changements de scène.
// Coupé par défaut ; le bouton 🔊 l'active (choix mémorisé). Les navigateurs exigent
// un geste de l'utilisateur avant tout son : on attend donc un clic.
// ---------------------------------------------------------------------------
let ctx: AudioContext | null = null;
let maitre: GainNode;
let reverb: ConvolverNode;
let nappe: GainNode;
let actif = localStorage.getItem('son') === 'on';
let dernierSurvol = 0;

function creerReverb(c: AudioContext, duree = 3.2) {
	const n = c.sampleRate * duree, b = c.createBuffer(2, n, c.sampleRate);
	for (let k = 0; k < 2; k++) {
		const d = b.getChannelData(k);
		for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
	}
	const r = c.createConvolver(); r.buffer = b; return r;
}

function demarrer() {
	if (ctx) return;
	ctx = new AudioContext();
	maitre = ctx.createGain(); maitre.gain.value = 0; maitre.connect(ctx.destination);
	reverb = creerReverb(ctx);
	const retour = ctx.createGain(); retour.gain.value = 0.55;
	reverb.connect(retour).connect(maitre);

	// --- Nappe : accord grave (la, mi) qui « respire » ---
	nappe = ctx.createGain(); nappe.gain.value = 0.11;
	const filtre = ctx.createBiquadFilter(); filtre.type = 'lowpass'; filtre.frequency.value = 520; filtre.Q.value = 6;
	const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
	const lfoGain = ctx.createGain(); lfoGain.gain.value = 320;
	lfo.connect(lfoGain).connect(filtre.frequency); lfo.start();
	[[55, 'sawtooth', 0.5], [55.35, 'sawtooth', 0.5], [82.4, 'sawtooth', 0.35], [110, 'triangle', 0.4]].forEach(([f, type, g]) => {
		const o = ctx!.createOscillator(); o.type = type as OscillatorType; o.frequency.value = f as number;
		const v = ctx!.createGain(); v.gain.value = g as number;
		o.connect(v).connect(filtre); o.start();
	});
	filtre.connect(nappe);
	nappe.connect(maitre); nappe.connect(reverb);
	// scintillement aigu très léger
	const aigu = ctx.createOscillator(); aigu.frequency.value = 1318.5;
	const trem = ctx.createGain(); trem.gain.value = 0;
	const tremLfo = ctx.createOscillator(); tremLfo.frequency.value = 0.23;
	const tremAmp = ctx.createGain(); tremAmp.gain.value = 0.006;
	tremLfo.connect(tremAmp).connect(trem.gain); tremLfo.start();
	aigu.connect(trem).connect(reverb); aigu.start();
}

function fondu(vers: number, duree = 1.2) {
	if (!ctx) return;
	const t = ctx.currentTime;
	maitre.gain.cancelScheduledValues(t);
	maitre.gain.setValueAtTime(maitre.gain.value, t);
	maitre.gain.linearRampToValueAtTime(vers, t + duree);
}

// ---------- Petits sons ----------
function bip(f1 = 1400, f2 = 2100, duree = 0.07, vol = 0.035) {
	if (!ctx || !actif) return;
	const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
	o.type = 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + duree);
	g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duree + 0.05);
	o.connect(g); g.connect(maitre); g.connect(reverb); o.start(t); o.stop(t + duree + 0.1);
}
function souffle(duree = 1.4, de = 200, a = 3200, vol = 0.18) {
	if (!ctx || !actif) return;
	const t = ctx.currentTime, n = ctx.sampleRate * duree;
	const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
	for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
	const src = ctx.createBufferSource(); src.buffer = b;
	const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
	f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(a, t + duree * 0.7);
	const g = ctx.createGain();
	g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + duree * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
	src.connect(f).connect(g); g.connect(maitre); g.connect(reverb); src.start(t);
}
function grondement(vol = 0.25) {
	if (!ctx || !actif) return;
	const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
	o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 1.2);
	g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
	o.connect(g).connect(maitre); o.start(t); o.stop(t + 1.5);
}

// ---------- Activation ----------
function majBouton() {
	const b = document.getElementById('bouton-son');
	if (!b) return;
	b.setAttribute('aria-pressed', String(actif));
	b.setAttribute('aria-label', b.dataset[actif ? 'couper' : 'activer'] ?? '');
	b.classList.toggle('actif', actif);
}
function basculer() {
	actif = !actif;
	localStorage.setItem('son', actif ? 'on' : 'off');
	if (actif) { demarrer(); ctx!.resume(); fondu(0.9, 1.5); souffle(1.6); }
	else fondu(0, 0.6);
	majBouton();
}

// Son déjà choisi lors d'une visite précédente : on attend le premier geste
function reprendreAuPremierGeste() {
	if (!actif || ctx) return;
	const go = () => { demarrer(); ctx!.resume(); fondu(0.9, 2); window.removeEventListener('pointerdown', go); window.removeEventListener('keydown', go); };
	window.addEventListener('pointerdown', go, { once: true });
	window.addEventListener('keydown', go, { once: true });
}

// Sons d'interface (écouteurs posés une seule fois sur le document)
document.addEventListener('pointerover', (e) => {
	const cible = (e.target as HTMLElement).closest('a, button, [data-tilt]');
	if (!cible || performance.now() - dernierSurvol < 90) return;
	dernierSurvol = performance.now();
	bip(1500 + Math.random() * 400, 2300, 0.05, 0.025);
});
document.addEventListener('click', (e) => {
	if ((e.target as HTMLElement).closest('#bouton-son')) return;
	if ((e.target as HTMLElement).closest('a, button')) { bip(900, 300, 0.12, 0.05); souffle(0.6, 400, 2400, 0.08); }
});
window.addEventListener('son:warp', () => souffle(2.2, 120, 4200, 0.2));
window.addEventListener('son:scene', () => { souffle(1.2, 250, 2600, 0.12); grondement(0.18); });
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : actif && ctx.resume(); });

// Le bouton est recréé à chaque page (transitions d'Astro) : on le reconnecte
document.addEventListener('astro:page-load', () => {
	const b = document.getElementById('bouton-son');
	if (b && !b.dataset.pret) { b.dataset.pret = '1'; b.addEventListener('click', basculer); }
	majBouton();
	reprendreAuPremierGeste();
});
