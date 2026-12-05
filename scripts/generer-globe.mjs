// Génère les points du globe (terres émergées) à partir de la carte du monde « world-atlas ».
// À lancer une seule fois : node scripts/generer-globe.mjs  →  src/data/globe-points.json
import fs from 'fs';
import { feature } from 'topojson-client';

const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const terres = feature(topo, topo.objects.land);
const polygones = terres.features.flatMap((f) =>
	f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates,
);

// Point dans un polygone (règle pair-impair), anneau extérieur moins les trous
function dansAnneau([x, y], anneau) {
	let dedans = false;
	for (let i = 0, j = anneau.length - 1; i < anneau.length; j = i++) {
		const [xi, yi] = anneau[i], [xj, yj] = anneau[j];
		if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dedans = !dedans;
	}
	return dedans;
}
const surTerre = (p) => polygones.some(([ext, ...trous]) => dansAnneau(p, ext) && !trous.some((t) => dansAnneau(p, t)));

// Grille régulière sur la sphère : même densité partout (pas de tassement aux pôles)
const points = [];
const pas = 1.6; // degrés entre deux rangées
for (let lat = -58; lat <= 80; lat += pas) {
	const rayon = Math.cos((lat * Math.PI) / 180);
	const n = Math.max(1, Math.round((360 / pas) * rayon));
	for (let k = 0; k < n; k++) {
		const lon = -180 + (360 * k) / n;
		if (surTerre([lon, lat])) points.push([+lat.toFixed(2), +lon.toFixed(2)]);
	}
}
fs.writeFileSync('src/data/globe-points.json', JSON.stringify(points));
console.log(points.length + ' points');
