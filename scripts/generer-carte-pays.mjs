// Génère les cartes de la Chine et du Burkina Faso pour le globe « Mes trajets ».
// Source : world-atlas (Natural Earth, 1:50 M). À lancer : node scripts/generer-carte-pays.mjs
//   → src/data/carte-pays.json
//   { contours: { chine: [[[lon,lat],…],…], burkina: [...] }, points: { chine: [[lat,lon],…], burkina: [...] } }
// Vérifie aussi que chaque ville de villes.json tombe bien dans son pays.
import fs from 'fs';
import { feature } from 'topojson-client';

const dossier = 'src/data';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
const pays = feature(topo, topo.objects.countries).features;
const polygones = (noms) => pays.filter((f) => noms.includes(f.properties.name))
  .flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates));

const CHINE = polygones(['China', 'Hong Kong', 'Macao']);
const BURKINA = polygones(['Burkina Faso']);

function dansAnneau([x, y], anneau) {
  let dedans = false;
  for (let i = 0, j = anneau.length - 1; i < anneau.length; j = i++) {
    const [xi, yi] = anneau[i], [xj, yj] = anneau[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dedans = !dedans;
  }
  return dedans;
}
const dans = (p, polys) => polys.some(([ext, ...trous]) => dansAnneau(p, ext) && !trous.some((t) => dansAnneau(p, t)));

// Points réguliers à l'intérieur du pays (pour « remplir » la carte)
function remplir(polys, pas) {
  const lons = polys.flatMap(([e]) => e.map((p) => p[0])), lats = polys.flatMap(([e]) => e.map((p) => p[1]));
  const res = [];
  for (let lat = Math.min(...lats); lat <= Math.max(...lats); lat += pas) {
    const pasLon = pas / Math.cos((lat * Math.PI) / 180);
    for (let lon = Math.min(...lons); lon <= Math.max(...lons); lon += pasLon)
      if (dans([lon, lat], polys)) res.push([+lat.toFixed(3), +lon.toFixed(3)]);
  }
  return res;
}
// Contours : anneaux extérieurs (on ignore les îlots minuscules)
const contours = (polys, min) => polys.map(([e]) => e).filter((e) => e.length >= min).map((e) => e.map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]));

const sortie = {
  contours: { chine: contours(CHINE, 12), burkina: contours(BURKINA, 3) },
  points: { chine: remplir(CHINE, 0.75), burkina: remplir(BURKINA, 0.16) },
};
fs.writeFileSync(`${dossier}/carte-pays.json`, JSON.stringify(sortie));
console.log(`Chine : ${sortie.points.chine.length} points, ${sortie.contours.chine.length} contours · Burkina : ${sortie.points.burkina.length} points`);

// Vérification des villes
const villes = JSON.parse(fs.readFileSync(`${dossier}/villes.json`, 'utf8'));
const horsBF = villes.burkina.filter(([, la, lo]) => !dans([lo, la], BURKINA)).map(([n]) => n);
const toutesChine = Object.values(villes.chine).flat();
const horsCN = toutesChine.filter(([, la, lo]) => !dans([lo, la], CHINE)).map(([n]) => n);
console.log(`Villes : Burkina ${villes.burkina.length}, Chine ${toutesChine.length}`);
console.log('Hors du Burkina :', horsBF.join(', ') || 'aucune');
console.log('Hors de la Chine :', horsCN.join(', ') || 'aucune');
