import type { AssetPath } from '$app/types';

// Image paths are files in static/ (no leading slash); the type check fails if one is missing.

export type ResearchArea = {
	title: string;
	kicker: string;
	description: string;
	methods: string[];
	image?: AssetPath;
	// 'fill' for a figure with its own background, 'specimen' for a cut-out on a transparent background.
	imageFit?: 'fill' | 'specimen';
	question?: string;
	status?: string;
};

export type Project = {
	title: string;
	description: string;
	application: string;
	status: string;
	link?: string;
	linkLabel?: string;
	tags?: string[];
};

export type Person = {
	name: string;
	role: string;
	focus: string;
	currentPosition?: string;
	photo?: AssetPath;
	website?: string;
	period?: string;
};

export type ProfileLink = {
	label: string;
	href: string;
};

export type Logo = {
	name: string;
	src: AssetPath;
	alt: string;
	href?: string;
};

export type SoftwareResource = {
	name: string;
	description: string;
	link: string;
	linkLabel: string;
	tags: string[];
	logo?: AssetPath;
};

export type NewsItem = {
	date: string;
	title: string;
	description: string;
};

export const group = {
	name: 'Computational and Predictive Nanochemistry Group',
	shortName: 'InfanteLab',
	logo: 'logos/infantelab-header.webp' as const satisfies AssetPath,
	// The same logo with the navy network and "Infante" recoloured light, for the dark theme.
	logoDark: 'logos/infantelab-header-dark.webp' as const satisfies AssetPath,
	tagline:
		'We develop computational methods, artificial intelligence, and open software to understand and accelerate the discovery of colloidal quantum dots, bridging atomistic simulations with data-driven materials design.',
	pi: 'Prof. Ivan Infante',
	title: 'Ikerbasque Research Professor',
	affiliation: 'BCMaterials, Basque Center for Materials, Applications and Nanostructures',
	location: 'UPV/EHU Science Park, Leioa, Spain',
	email: 'ivan.infante@bcmaterials.net',
	address:
		'BCMaterials, Basque Center for Materials, Applications and Nanostructures, UPV/EHU Science Park, 48940 Leioa (Bizkaia), Spain',
	description:
		'InfanteLab develops computational nanochemistry, artificial intelligence, and digital platforms for realistic colloidal quantum dots and semiconductor nanocrystals.',
	heroNote:
		'We welcome collaborations across theory, simulation, synthesis, spectroscopy, device physics, and data-driven materials discovery.',
	heroImage: 'figures/hero-qd.webp' as const satisfies AssetPath,
	heroImageSmall: 'figures/hero-qd-560.webp' as const satisfies AssetPath,
	heroImageLarge: 'figures/hero-qd-1400.webp' as const satisfies AssetPath,
	heroImageAlt:
		'A CdSe quantum dot capped with oleate and oleylammonium ligands, ray-traced in Kristyx',
	// One full turn of the same dot (12 s, H.264), ray-traced in Kristyx with OptiX on black; its first
	// frame is the still above. 640 px for wider screens (1.4 MB), 360 px for phones (0.9 MB).
	heroTurntable: {
		large: 'media/qd-turntable-640.mp4' as const satisfies AssetPath,
		small: 'media/qd-turntable-360.mp4' as const satisfies AssetPath
	},
	heroCredit: { label: 'Rendered with Kristyx', href: 'https://kristyx.pages.dev/' }
};

// Formbricks setup for the collaboration contact form (Settings -> Workspace for
// workspaceId/apiHost; each question's "Question ID" is under Advanced Settings on
// its card in the survey editor).
export const contactForm = {
	apiHost: 'https://app.formbricks.com',
	workspaceId: 'cmrnne0jz53y701wxnai3lez9',
	surveyId: 'cmrnnkbai54w301wx3pqu6sgn',
	// Contact Info card: answer is an ordered array [firstName, lastName, email, phone, company].
	contactInfoQuestionId: 'fri028sai593dn234lecdsmf',
	// Open-text "Message" question.
	messageQuestionId: 'j53itwm31kmennccbdfn4f3w'
};

export const logos: Logo[] = [
	{
		name: 'BCMaterials',
		src: 'logos/bcmaterials-logo.webp',
		alt: 'BCMaterials logo',
		href: 'https://www.bcmaterials.net/en/research/research-lines/computational-materials-science'
	},
	{
		name: 'Ikerbasque',
		src: 'logos/ikerbasque-logo.webp',
		alt: 'Ikerbasque logo',
		href: 'https://www.ikerbasque.net/en/ivan-infante'
	}
];

export const researchAreas: ResearchArea[] = [
	{
		title: 'AI-accelerated quantum-dot discovery',
		kicker: 'AI',
		question: 'Can machine-learning force fields reach experimental QD sizes and timescales?',
		description:
			'We develop next-generation AI methodologies—active learning, universal machine-learning force fields, and digital-twin concepts—that extend realistic quantum-dot simulations to experimentally relevant sizes and time scales, accelerating discovery for optoelectronics, sensing, photocatalysis, and quantum technologies.',
		methods: ['Machine Learning Force Fields', 'Active Learning', 'Digital Twins'],
		image: 'figures/direction-ai.webp',
		imageFit: 'fill',
		status: 'Active'
	},
	{
		title: 'Realistic surfaces, defects, and trap states',
		kicker: 'Surface chemistry',
		question: 'How do ligands, oxidation, and under-coordinated sites control losses?',
		description:
			'The surface ultimately determines colloidal quantum-dot performance. We connect ligand binding, oxidation, surface reconstruction, and under-coordinated sites with charge localization, non-radiative losses, and photoluminescence efficiency across II-VI, III-V, IV-VI, and halide perovskite nanocrystals.',
		methods: ['Surface Chemistry', 'Trap States', 'Photoluminescence'],
		image: 'figures/direction-surfaces.webp',
		imageFit: 'specimen',
		status: 'Active'
	},
	{
		title: 'Core/shell and heterostructured nanocrystals',
		kicker: 'Interfaces',
		question: 'How do composition, strain, and interfaces shape confinement?',
		description:
			'We investigate how composition, morphology, strain, core/shell interfaces, and ligand environments control carrier confinement and excited-state properties. Atomistic models bridge finite size, crystal structure, and electronic structure to experiment-facing heterostructure design.',
		methods: ['Core/Shell QDs', 'Heterostructures', 'Excited States'],
		image: 'figures/direction-coreshell.webp',
		imageFit: 'specimen',
		status: 'Active'
	},
	{
		title: 'Open source software',
		kicker: 'Software',
		question: 'How do we make realistic QD simulation reproducible and open?',
		description:
			'We develop open-source software spanning atomistic model generation, electronic-structure analysis, machine-learning training, and cloud digital platforms—so computational nanochemistry stays reproducible, accessible, and ready to connect with experiment.',
		methods: ['Open Source', 'Workflows', 'Digital Platforms'],
		image: 'figures/direction-software.webp',
		imageFit: 'fill',
		status: 'Active'
	}
];

export const projects: Project[] = [
	{
		title: 'AI-accelerated quantum dot discovery',
		description:
			'We develop active-learning strategies and transferable machine-learning force fields that extend realistic quantum-dot simulations to experimentally relevant sizes and time scales.',
		application: 'Predictive materials design',
		status: 'Active',
		tags: ['Active learning', 'Universal ML potentials', 'Uncertainty quantification']
	},
	{
		title: 'Realistic surfaces, defects, and trap states',
		description:
			'We connect ligand binding, oxidation, surface reconstruction, and under-coordinated sites with charge localization, non-radiative losses, and photoluminescence efficiency.',
		application: 'Surface electronic structure',
		status: 'Active',
		tags: ['Surface chemistry', 'Trap states', 'Photoluminescence']
	},
	{
		title: 'Core/shell and heterostructured nanocrystals',
		description:
			'We investigate how composition, morphology, strain, interfaces, and ligand environments control carrier confinement and excited-state properties in complex nanocrystals.',
		application: 'Interface engineering',
		status: 'Active',
		tags: ['Core/shell QDs', 'Heterostructures', 'Excited states']
	},
	{
		title: 'Digital twins for colloidal nanomaterials',
		description:
			'We connect reproducible atomistic construction, simulation, analysis, and data-driven optimization in digital workflows designed to bridge computational predictions and experiment.',
		application: 'Open computational nanochemistry',
		status: 'Active',
		tags: ['Digital twins', 'Reproducible workflows', 'Theory–experiment bridge']
	}
];

export const people: Person[] = [
	{
		name: 'Prof. Ivan Infante',
		role: 'Principal Investigator',
		focus: 'Ikerbasque Research Professor at BCMaterials',
		photo: 'photos/ivan-infante.webp'
	},
	{
		name: 'Zain Ul Abideen',
		role: 'PhD student',
		focus: 'Developer of the Orchestr.AI platform',
		photo: 'photos/zain-ul-abideen.webp',
		website: 'https://zainulabideen.dev/'
	},
	{
		name: 'Abdessamad El Adel',
		role: 'PhD student',
		focus: 'Atomistic large-scale simulations of quantum dots',
		photo: 'photos/abdessamad-el-adel.webp',
		website: 'https://samad-2na.pages.dev/'
	},
	{
		name: 'Shehla Gul',
		role: 'PhD student',
		focus: 'Electronic structure of quantum dots',
		photo: 'photos/shehla-gul.webp'
	},
	{
		name: 'Masuma Suleymanova',
		role: 'PhD student',
		focus: 'MLFF and active learning of CdSe quantum dots',
		photo: 'photos/masuma-suleymanova.webp'
	},
	{
		name: 'Muhammad Usman',
		role: 'PhD student',
		focus: 'MLFF and universal ML models of quantum dots',
		photo: 'photos/uxman-mohammed.webp'
	},
	{
		name: 'Camilo Rodriguez Quintero',
		role: 'PhD student',
		focus: 'Developing ML models for reactive quantum dots',
		photo: 'photos/camilo-rodriguez-quintero.webp'
	}
];

export const alumni: Person[] = [
	{
		name: 'Vikas Kumar',
		role: 'Postdoc',
		focus: 'ML force fields development for low bandgap materials',
		photo: 'photos/vikas-kumar.webp'
	},
	{
		name: 'Jordi Llusar',
		role: 'Postdoc',
		focus: 'Electronic structure and surface traps of core-only and core-shell quantum dots',
		photo: 'photos/jordi-llusar.webp',
		currentPosition: 'Technologist @ Italian Institute of Technology (IIT)'
	},
	{
		name: 'Mario Fernandez-Pendas',
		role: 'Postdoc',
		focus: 'Developer of the Orchestr.AI platform',
		photo: 'photos/mario-fernandez-pendas.webp',
		currentPosition: 'Assistant Professor @ University of Basque Country(UPV/EHU)'
	},
	{
		name: 'Roberta Pascazio',
		role: 'PhD student',
		focus: 'Atomistic large-scale simulations of quantum dots',
		photo: 'photos/roberta-pascazio.webp',
		currentPosition: 'Postdoc @ University of California, Berkeley'
	},
	{
		name: 'Juliette Zito',
		role: 'PhD student',
		focus: 'Electronic structure of quantum dots',
		photo: 'photos/juliette-zito.webp',
		currentPosition: 'Postdoc @ University of Antwerp'
	},
	{
		name: 'Francesco Zaccaria',
		role: 'Postdoc',
		focus: 'Electronic structure of quantum dots'
	},
	{
		name: 'Urko Petralanda',
		role: 'Postdoc',
		focus: 'Electronic structure of quantum dots',
		currentPosition: 'Assistant Professor @ University of Basque Country(UPV/EHU)'
	},
	{
		name: 'Stephanie ten Brinck',
		role: 'PhD student',
		focus: 'Electronic structure of quantum dots',
		photo: 'photos/stephanie-ten-brinck.webp'
	}
];


export const visitors: Person[] = [
	{
		name: 'Changhyun Joo',
		role: 'PhD student',
		focus: 'KAIST, South Korea',
		period: 'Sep 2026 - Feb 2027'
	},
	{
		name: 'Beatriz Cuadrado Benavent',
		role: 'PhD student',
		focus: 'Software for Chemistry & Materials, Netherlands',
		period: 'Sep-Nov 2026'
	},
	{
		name: 'Jayashree Narayan',
		role: 'PhD student',
		focus: 'Free University of Berlin, Germany',
		period: 'Sep-Oct 2026'
	},
	{
		name: 'Rodolphe Curti',
		role: 'PhD student',
		focus: 'ENS Lyon, France',
		period: 'Mar-Jul 2026'
	},
	{
		name: 'Lucía Santiago Andrades',
		role: 'PhD student',
		focus: 'University of Sevilla, Spain',
		period: 'May-Jun 2026'
	},
	{
		name: 'Norick De Vlamynck',
		role: 'PhD student',
		focus: 'University of Ghent, Belgium',
		period: 'Mar-Apr 2026'
	},
	{
		name: 'Han Pingping',
		role: 'PhD student',
		focus: 'Dalian University of Technology, China',
		period: 'Oct 2024 - Feb 2026'
	},
	{
		name: 'Andrea Erroi',
		role: 'PhD student',
		focus: 'University of Milano-Bicocca, Italy',
		period: 'Feb-Aug 2024'
	},
	{
		name: 'Zeger Hens',
		role: 'Principal Investigator',
		focus: 'University of Ghent, Belgium',
		period: 'Jan-Jun 2024'
	}
];



export const profiles: ProfileLink[] = [
	{ label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=fw_Uyi4AAAAJ&hl=en' },
	{ label: 'ORCID', href: 'https://orcid.org/0000-0003-3467-9376' },
	{ label: 'BCMaterials', href: 'https://www.bcmaterials.net/en/people' },
	{ label: 'Ikerbasque', href: 'https://www.ikerbasque.net/es/ivan-infante' },
	{ label: 'GitHub', href: 'https://github.com/nlesc-nano/' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/ivaninfante/' },
	{ label: 'X', href: 'https://x.com/ivaninfante76' }
];

export const news: NewsItem[] = [
	{
		date: 'Nov 2026',
		title: 'Kristyx 1.6.0 released',
		description:
			'Kristyx, our free viewer and builder for molecules, nanocrystals, and quantum-chemistry results, is available for Windows, macOS, and Linux at kristyx.pages.dev.'
	},
	{
		date: 'Jul 2026',
		title: 'InfanteLab research website launched',
		description:
			'Our new group website brings together current research programmes, open scientific software, team profiles, and the publication record in one place.'
	},
	{
		date: '2026',
		title: 'QuantumDotSpace platform launched',
		description:
			'The QuantumDotSpace cloud platform for AI-accelerated quantum dot discovery is now publicly available, enabling collaborative model construction and simulation workflows.'
	},
	{
		date: '2025',
		title: 'Selected quantum dot publications highlighted',
		description:
			'The publication section now uses the Scopus BibTeX export and highlights selected quantum dot papers.'
	}
];

export const software: SoftwareResource[] = [
	{
		name: 'QuantumDotSpace',
		description:
			'Cloud platform for constructing, simulating, visualising, and designing colloidal quantum dots with first-principles simulations and artificial intelligence. It is the public-facing environment for connecting model construction, simulation workflows, and AI-assisted materials discovery.',
		link: 'https://www.quantumdotspace.org',
		linkLabel: 'Open platform',
		tags: ['Cloud platform', 'First-principles workflows', 'AI design'],
		logo: 'logos/quantumdotspace-web.webp'
	},
	{
		name: 'Kristyx',
		description:
			'Free desktop viewer and builder for molecules, materials, nanocrystals, and quantum-chemistry results, for Windows, macOS, and Linux. It reads CP2K, VASP, Gaussian, ORCA, and many other outputs, shows charges, orbitals, and forces, builds quantum dots with QD Builder, computes MACE energies interactively, and ray-traces publication figures.',
		link: 'https://kristyx.pages.dev/',
		linkLabel: 'Website and download',
		tags: ['Viewer and builder', 'Quantum-chemistry results', 'QD Builder', 'MACE', 'Ray tracing'],
		logo: 'logos/kristyx-web.webp'
	},
	{
		name: 'Orchestr.AI',
		description:
			'Unified, modular, engine-agnostic framework for training machine-learning force fields for quantum dots. It supports multiple ML engines, including SchNet, PaiNN, SO3net, FieldSchNet, NequIP, Allegro, and MACE, with workflows for preprocessing, training, inference, benchmarking, and HPC execution.',
		link: 'https://github.com/nlesc-nano/Orchestr.AI',
		linkLabel: 'GitHub repository',
		tags: ['SchNet / PaiNN', 'NequIP / Allegro', 'MACE', 'SLURM workflows'],
		logo: 'logos/orchestrai-web.webp'
	},
	{
		name: 'QD Builder',
		description:
			'Python package for building and passivating atomistic quantum-dot models from CIF files. It supports Wulff and spherical cuts, core-shell particles, facet-specific surface energies, coordination-aware ligand passivation, charge-balance logic, and experimental Janus heterostructure workflows.',
		link: 'https://github.com/nlesc-nano/QD_Builder',
		linkLabel: 'GitHub repository',
		tags: ['Wulff cuts', 'Core-shell QDs', 'Janus structures', 'Ligand passivation'],
		logo: 'logos/qd-builder-web.webp'
	},
	{
		name: 'QDEX',
		description:
			'Post-processing package for electronic structure calculations of finite quantum dots and excited-state analysis.',
		link: 'https://github.com/nlesc-nano/QDEX',
		linkLabel: 'GitHub repository',
		tags: ['Optical transitions', 'Excitons', 'Transition dipoles'],
		logo: 'logos/qdex-web.webp'
	},
	{
		name: 'auto-FOX',
		description:
			'Automated Forcefield Optimization Extension for analyzing potential energy surfaces and constructing force-field parameters. The toolkit includes multi-XYZ trajectory handling, RDF/ADF, RMSD/RMSF, shell-structure descriptors for nanocrystals, and Monte Carlo force-field parameter optimization.',
		link: 'https://github.com/nlesc-nano/auto-FOX',
		linkLabel: 'GitHub repository',
		tags: ['PES analysis', 'RDF / ADF', 'Shell descriptors', 'Force-field optimization'],
		logo: 'logos/auto-fox-web.webp'
	},
	{
		name: 'miniCAT',
		description:
			'Lightweight tool for attaching chemical ligands to nanocrystal and quantum-dot surfaces directly from SMILES strings. It uses RDKit-based functional-group detection to anchor ligands on dummy sites, with configurable multi-ligand, multi-pass passivation ratios and spatial distributions.',
		link: 'https://github.com/nlesc-nano/miniCAT',
		linkLabel: 'GitHub repository',
		tags: ['SMILES ligands', 'RDKit', 'Multi-pass passivation', 'Surface anchoring'],
		logo: 'logos/mini-cat-web.webp'
	}
];
