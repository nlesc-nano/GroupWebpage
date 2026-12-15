// Turns the full-size originals in assets/ into the small web images in static/.
//
//     npm run assets:build
//
// Each picture is sized to about twice the largest size the site shows it at (sharp on high-density
// screens), saved as WebP, and stripped of its metadata (camera, GPS). Add a new photo or logo to
// assets/, add a line below, run the command and commit both files.
import { mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

import sharp from 'sharp';

/** fit 'inside': fits in width x height; fit 'outside': covers width x height (for round avatars). */
const images = [
	// Member photos: shown as 84 px circles (52 px for alumni).
	...[
		'abdessamad-el-adel',
		'camilo-rodriguez-quintero',
		'ivan-infante',
		'jordi-llusar',
		'juliette-zito',
		'mario-fernandez-pendas',
		'masuma-suleymanova',
		'roberta-pascazio',
		'shehla-gul',
		'stephanie-ten-brinck',
		'uxman-mohammed',
		'vikas-kumar',
		'zain-ul-abideen'
	].map((name) => ({
		source: `assets/photos/${name}.jpg`,
		output: `static/photos/${name}.webp`,
		width: 256,
		height: 256,
		fit: 'outside'
	})),

	// Research direction cards: shown up to about 360 px wide.
	...['direction-ai', 'direction-coreshell', 'direction-software', 'direction-surfaces'].map((name) => ({
		source: `assets/figures/${name}.png`,
		output: `static/figures/${name}.webp`,
		width: 720,
		height: 720
	})),

	// Home page hero: a CdSe quantum dot with oleate and oleylammonium, rendered in Kristyx (OptiX), shown up to 740 px tall.
	{
		source: 'assets/figures/hero-qd-kristyx.png',
		output: 'static/figures/hero-qd.webp',
		width: 1000,
		height: 1000,
		quality: 86
	},
	// The same at 1400 px for large high-density screens and at 560 px for small or ordinary ones (the page picks with srcset).
	{
		source: 'assets/figures/hero-qd-kristyx.png',
		output: 'static/figures/hero-qd-1400.webp',
		width: 1400,
		height: 1400,
		quality: 84
	},
	{
		source: 'assets/figures/hero-qd-kristyx.png',
		output: 'static/figures/hero-qd-560.webp',
		width: 560,
		height: 560,
		quality: 86
	},

	// Software logos: shown at 54 px. qdex.png is rendered from qdex.svg with Inkscape (see assets/source-logos/README.md).
	...['quantumdotspace', 'kristyx', 'orchestrai', 'qd-builder', 'qdex', 'auto-fox', 'mini-cat'].map(
		(name) => ({
			source: `assets/source-logos/${name}.png`,
			output: `static/logos/${name}-web.webp`,
			width: 192,
			height: 192
		})
	),

	// Affiliation logos: shown up to 70 px tall; the InfanteLab logo 72 px tall in the header.
	{ source: 'assets/source-logos/bcmaterials-logo.png', output: 'static/logos/bcmaterials-logo.webp', width: 1000, height: 160 },
	{ source: 'assets/source-logos/ikerbasque-logo.png', output: 'static/logos/ikerbasque-logo.webp', width: 1000, height: 160 },
	{ source: 'assets/source-logos/infantelab-header.png', output: 'static/logos/infantelab-header.webp', width: 1000, height: 148 }
];

async function size(path) {
	return Math.round((await stat(path)).size / 1024);
}

for (const image of images) {
	await mkdir(dirname(resolve(image.output)), { recursive: true });
	await sharp(resolve(image.source))
		.rotate()
		.resize({
			width: image.width,
			height: image.height,
			fit: image.fit ?? 'inside',
			withoutEnlargement: true
		})
		.webp({ quality: image.quality ?? 80, alphaQuality: 90, effort: 6, smartSubsample: true })
		.toFile(resolve(image.output));
	console.log(`${image.output}  ${await size(image.source)} KB -> ${await size(image.output)} KB`);
}

// The browser-tab icon stays a PNG: every browser and the iOS home screen read it.
await sharp(resolve('assets/source-logos/infantelab-favicon.png'))
	.resize(192, 192, { fit: 'inside' })
	.png({ compressionLevel: 9, effort: 10 })
	.toFile(resolve('static/logos/infantelab-favicon.png'));
console.log(`static/logos/infantelab-favicon.png  ${await size('static/logos/infantelab-favicon.png')} KB`);
