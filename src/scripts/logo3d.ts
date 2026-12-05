// ---------------------------------------------------------------------------
// LOGO C · A · K EN 3D (Three.js)
// Reconstruit le logo officiel (marque-kabir/logo-cak.svg) en volume :
//   • médaillon blanc épais (une « pièce ») ;
//   • anneau et C en métal ; A et K extrudés, avec la fente gravée ;
//   • le A est plus haut que le C et l'anneau : il passe PHYSIQUEMENT par-dessus.
// Chaque pièce sait s'« assembler » : elle part d'une position éclatée et rejoint sa place.
// Coordonnées : celles du SVG (carré de 400, y vers le bas), converties en unités 3D.
// ---------------------------------------------------------------------------
import {
	CylinderGeometry, ExtrudeGeometry, Group, MathUtils, Mesh, MeshStandardMaterial, Shape, SphereGeometry,
	TorusGeometry, Vector3, type Material,
} from 'three';

const E = 1 / 140; // échelle : 140 unités SVG = 1 unité 3D
const px = (x: number) => (x - 200) * E;
const py = (y: number) => -(y - 200) * E;

// Abscisse d'un point d'un segment (x1,y1)-(x2,y2) à la hauteur y (pour couper les jambes à la fente)
const xA = (x1: number, y1: number, x2: number, y2: number, y: number) => x1 + ((y - y1) / (y2 - y1)) * (x2 - x1);

function forme(points: [number, number][]) {
	const s = new Shape();
	points.forEach(([x, y], i) => (i ? s.lineTo(px(x), py(y)) : s.moveTo(px(x), py(y))));
	s.closePath();
	return s;
}

export function creerLogo3D() {
	const groupe = new Group();
	const bleuMetal = new MeshStandardMaterial({ color: '#1b2a4f', metalness: 0.75, roughness: 0.28 });
	const rougeMetal = new MeshStandardMaterial({ color: '#d90429', metalness: 0.55, roughness: 0.3 });
	const blanc = new MeshStandardMaterial({ color: '#c9d0de', metalness: 0, roughness: 0.7 });
	const materiaux: Material[] = [bleuMetal, rougeMetal, blanc];
	const extrusion = (profondeur: number) => ({ depth: profondeur, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2, curveSegments: 8 });

	const pieces: { mesh: Mesh; cible: Vector3; depart: Vector3; rotDepart: Vector3 }[] = [];
	const ajouter = (mesh: Mesh, z: number) => {
		mesh.position.z = z;
		const cible = mesh.position.clone();
		// position de départ « éclatée » : vers la caméra et sur les côtés, avec une rotation
		const depart = cible.clone().add(new Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2.5));
		const rotDepart = new Vector3((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
		groupe.add(mesh);
		pieces.push({ mesh, cible, depart, rotDepart });
	};

	// 1. Médaillon : une pièce blanche épaisse
	const disque = new Mesh(new CylinderGeometry(182 * E, 182 * E, 0.09, 96), blanc);
	disque.rotation.x = Math.PI / 2;
	ajouter(disque, -0.045);

	// 2. Anneau bleu nuit
	ajouter(new Mesh(new TorusGeometry(168 * E, 3 * E, 12, 160), bleuMetal), 0.03);

	// 3. Le C rouge : arc de tore ouvert à droite (environ 47° de chaque côté)
	const demiOuverture = MathUtils.degToRad(47);
	const c = new Mesh(new TorusGeometry(138 * E, 10 * E, 24, 220, Math.PI * 2 - demiOuverture * 2), rougeMetal);
	c.rotation.z = demiOuverture;
	ajouter(c, 0.06);
	// points bleu nuit au bout du C
	[demiOuverture, -demiOuverture].forEach((a) => {
		const p = new Mesh(new SphereGeometry(13 * E, 32, 16), bleuMetal);
		p.position.set(Math.cos(a) * 138 * E, Math.sin(a) * 138 * E, 0);
		ajouter(p, 0.08);
	});

	// 4. Le A et le K (bleu nuit), coupés par la fente gravée (y = 228 → 236)
	const hautFente = 228, basFente = 236;
	const gauche = (y: number) => xA(100, 330, 193, 30, y), droite = (y: number) => xA(132, 330, 207, 30, y);
	const lettres = [
		forme([[193, 30], [207, 30], [droite(hautFente), hautFente], [gauche(hautFente), hautFente]]), // jambe du A, partie haute
		forme([[gauche(basFente), basFente], [droite(basFente), basFente], [132, 330], [100, 330]]), // jambe du A, partie basse
		forme([[193, 30], [220, 30], [220, hautFente], [193, hautFente]]), // tige commune A/K, haut
		forme([[193, basFente], [220, basFente], [220, 292], [193, 292]]), // tige, bas
		forme([[220, 206], [271, 128], [304, 128], [252, 206]]), // bras haut du K
		forme([[220, 206], [252, 206], [296, 280], [264, 280]]), // bras bas du K
	];
	// le A (4 premières pièces) est plus épais : il passe au-dessus du C et de l'anneau
	lettres.forEach((s, i) => ajouter(new Mesh(new ExtrudeGeometry(s, extrusion(i < 4 ? 0.2 : 0.14)), bleuMetal), 0.02));

	return {
		groupe,
		/** a : 0 = éclaté, 1 = assemblé. Les pièces arrivent l'une après l'autre. */
		assembler(a: number) {
			pieces.forEach((p, i) => {
				const t = MathUtils.clamp(a * 1.7 - i * 0.07, 0, 1);
				const e = 1 - Math.pow(1 - t, 3);
				p.mesh.position.lerpVectors(p.depart, p.cible, e);
				p.mesh.rotation.x = (p.mesh === disque ? Math.PI / 2 : 0) + p.rotDepart.x * (1 - e);
				p.mesh.rotation.y = p.rotDepart.y * (1 - e);
				if (p.mesh !== c) p.mesh.rotation.z = p.rotDepart.z * (1 - e);
				else p.mesh.rotation.z = demiOuverture + p.rotDepart.z * (1 - e);
			});
		},
		opacite(o: number) {
			materiaux.forEach((m) => { m.transparent = o < 1; m.opacity = o; });
			groupe.visible = o > 0.01;
		},
	};
}
