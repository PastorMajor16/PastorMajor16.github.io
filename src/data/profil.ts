// ================================================================
//  MON PROFIL — c'est ici que je change mes informations.
//  Chaque texte existe en français (fr) et en anglais (en).
//  Source : mes CV (CV_PhD_ENGLISH_KABIR.pdf de nov. 2026 et CV FR d'oct. 2026).
//  Volontairement NON publiés : téléphone, adresse, références (données d'autres personnes).
// ================================================================

export const contact = {
	nomComplet: 'Cheick Abdoul-Kabir OUEDRAOGO',
	nomCourt: 'Cheick Abdoul-Kabir',
	email: 'c.a.kabirouedraogo@gmail.com',
	linkedin: 'https://www.linkedin.com/in/cheick-abdoul-kabir-ouedraogo-5b628a263',
	github: 'https://github.com/PastorMajor16',
	facebook: 'https://www.facebook.com/cheick.ouedraogo.925',
	tiktok: 'https://www.tiktok.com/@kstudy_ngi', // compte K-Study / NGI
	siteNgi: 'https://nebora-ngi.com',
	// WhatsApp : publiés à la demande de Kabir (2026-12-05), les deux numéros professionnels
	whatsapp: [
		{ pays: 'Burkina Faso', numero: '+226 66 16 60 39', lien: 'https://wa.me/22666166039' },
		{ pays: 'Chine', numero: '+86 131 5552 7541', lien: 'https://wa.me/8613155527541' },
	],
	photo: 'portrait-kabir.png', // fichier dans src/assets/ (optimisé par Astro)
	// Pour l'instant, un seul CV (anglais, version doctorat) pour les deux langues.
	cv: { fr: '/cv-kabir-ouedraogo-en.pdf', en: '/cv-kabir-ouedraogo-en.pdf' },
};

// Statut d'un exemple de projet : 'fait' (réalisé), 'encours' (en cours), 'prevu' (à venir dans mon programme).
export type Statut = 'fait' | 'encours' | 'prevu';

// Mes deux structures (je suis à leur initiative).
// Les photos (camions, voitures, machines, étudiants, conférences) viendront de medias-a-trier/.
export const structures = {
	fr: {
		titre: 'Mes structures',
		intro: 'J’ai créé et je pilote deux structures, qui me permettent de mettre en pratique la gestion de projet, la négociation et l’accompagnement sur le terrain.',
		liste: [
			{
				nom: 'NEBORA GLOBAL INVESTMENT (NGI) SARL',
				role: 'Fondation et direction commerciale · depuis 2024',
				texte: 'NGI accompagne les entreprises dans l’acquisition de matériel : recherche de fournisseurs à l’international, comparaison des offres, négociation, suivi des commandes et de la logistique.',
				points: ['Véhicules utilitaires : camions de transport', 'Machines-outils et outillage : tours, outils carbure, instruments de mesure', 'Équipement pédagogique pour les centres de formation (bancs électropneumatiques)', 'Bornes automatiques de nettoyage de casques', 'Achat en Chine, inspection, transport, dédouanement et livraison à Ouagadougou'],
			},
			{
				nom: 'K-Study, powered by NGI',
				role: 'Fondation · accompagnement des études en Chine',
				texte: 'K-Study accompagne les étudiants qui veulent étudier en Chine : analyse du profil, recherche de programmes, candidatures dans plusieurs universités, aide aux documents et suivi jusqu’au visa.',
				points: ['Plusieurs promotions d’étudiants accompagnées depuis 2025', 'Orientation et choix des programmes', 'Constitution des dossiers et suivi des candidatures', 'Conférences d’information pour les étudiants'],
			},
		],
	},
	en: {
		titre: 'My ventures',
		intro: 'I founded and run two ventures, where I put project management, negotiation and hands-on support into practice.',
		liste: [
			{
				nom: 'NEBORA GLOBAL INVESTMENT (NGI) SARL',
				role: 'Founder & Commercial Manager · since 2024',
				texte: 'NGI supports companies in acquiring equipment: international supplier search, comparison of offers, negotiation, order and logistics follow-up.',
				points: ['Commercial vehicles: cargo trucks', 'Machine tools and tooling: lathes, carbide tools, measuring instruments', 'Training equipment for vocational centres (electropneumatic kits)', 'Automatic helmet-cleaning stations', 'Purchasing in China, inspection, shipping, customs clearance and delivery to Ouagadougou'],
			},
			{
				nom: 'K-Study, powered by NGI',
				role: 'Founder · study support for China',
				texte: 'K-Study supports students who want to study in China: profile analysis, programme search, applications to several universities, help with documents and follow-up until the visa.',
				points: ['Several student intakes supported since 2025', 'Guidance and programme selection', 'Application files and follow-up', 'Information talks for students'],
			},
		],
	},
};

export const accueil = {
	fr: {
		bonjour: 'Bonjour, je suis',
		titre: 'Gestion de projet · Technologies numériques · Développement durable',
		intro:
			'Étudiant-entrepreneur entre le Burkina Faso et la Chine, je relie technologie, management de projet et impact. Ingénieur en réseaux et systèmes, spécialisé en réalité virtuelle, je pilote NGI et K-Study et je mets les données au service des projets de développement durable. Double champion national de débat, je sais porter une vision et fédérer autour d’elle.',
		boutonProjets: 'Voir mes projets',
		boutonContact: 'Me contacter',
		axesTitre: 'Mes domaines',
		axes: [
			{ titre: 'Réseaux & systèmes', texte: 'Cloud privé, portail captif, support et opérations IT : une base technique solide, construite sur le terrain.', exemples: [['Cloud privé en entreprise','fait'],['Portail captif chez CODEC','fait'],['Portail captif reconstruit en labo (pfSense)','encours'],['Supervision réseau Zabbix + Grafana','prevu'],['Audit et durcissement de sécurité','prevu']] },
			{ titre: 'IA, data & réalité virtuelle', texte: 'Système VR interactif de planification de trajectoire sous Unity, données et IA appliquées aux projets.', exemples: [['Système VR de planification de trajectoire (Master)','encours'],['Bibliothèque de prompts pour chef de projet','prevu'],['Tableau de bord d’impact 1CA','prevu'],['Agent IA de reporting','prevu']] },
			{ titre: 'Gestion de projet & suivi-évaluation', texte: 'Planification, coordination, indicateurs et aide à la décision, avec un cas réel : le projet de reboisement « Une Concession, Un Arbre ».', exemples: [['Projet de reboisement 1CA (AMP Sahel)','fait'],['« Ma Thèse en 180 secondes » 2023 (AUF)','fait'],['Cadre de suivi-évaluation 1CA','prevu'],['Outil d’aide à la décision multicritère (AHP)','prevu']] },
			{ titre: 'Art oratoire & leadership', texte: 'Champion national de débat, coach, formateur, jury et maître de cérémonie : je sais expliquer, convaincre et fédérer.', exemples: [['Champion national de débat et d’art oratoire','fait'],['Finale internationale de débat à Beyrouth','fait'],['Conférences pour étudiants dans plusieurs domaines','fait'],['Coaching, formations et jurys de prise de parole','encours'],['Vlogs et création de contenu','encours'],['Personal branding LinkedIn','prevu']] },
		],
		rolesPrefixe: 'Je suis',
		roles: ['étudiant-entrepreneur', 'ingénieur réseaux & systèmes', 'développeur en réalité virtuelle', 'manager de projet', 'double champion national de débat', 'promoteur de NGI et K-Study'],
		globeAlt: 'Globe terrestre en 3D reliant Ouagadougou à la Chine et à Beyrouth',
		globeLegende: 'Ouagadougou → Chine · Beyrouth : mon parcours en un coup d’œil. Faites tourner le globe !',
		villes: [
			{ etiquette: 'Ouagadougou', lat: 12.37, lon: -1.53, principale: true },
			{ etiquette: 'AHUT · Ma’anshan', lat: 31.67, lon: 118.51, place: 'haut' },
			{ etiquette: 'K-Study · Chengdu', lat: 30.66, lon: 104.06, place: 'gauche' },
			{ etiquette: 'NGI · Yiwu', lat: 29.31, lon: 120.08, place: 'bas' },
			{ etiquette: 'Beyrouth · finale 2022', lat: 33.89, lon: 35.5 },
		],
		bandeau: ['Gestion de projet', 'Suivi-évaluation', 'Aide à la décision', 'Réalité virtuelle', 'Réseaux & systèmes', 'Développement durable', 'Art oratoire', 'NGI · K-Study'],
		chiffresTitre: 'En quelques chiffres',
		chiffres: [
			{ valeur: '2', texte: 'Masters en cours : technologie + gestion de projet' },
			{ valeur: '330', texte: 'ménages touchés par le projet 1CA en 2025' },
			{ valeur: '686', texte: 'plants mis en terre avec 1CA en 2025' },
			{ valeur: '2022', texte: 'Prix de l’innovation Tech4Sahel / FRSIT' },
			{ valeur: '15 000', texte: 'abonnés sur Facebook, où je partage mes projets et conseils' },
		],
	},
	en: {
		bonjour: 'Hello, I am',
		titre: 'Project management · Digital technology · Sustainable development',
		intro:
			'Student entrepreneur between Burkina Faso and China, I connect technology, project management and impact. A networks and systems engineer specialising in virtual reality, I run NGI and K-Study and put data to work for sustainable development projects. A two-time national debate champion, I know how to carry a vision and rally people around it.',
		boutonProjets: 'See my projects',
		boutonContact: 'Contact me',
		axesTitre: 'My fields',
		axes: [
			{ titre: 'Networks & systems', texte: 'Private cloud, captive portal, IT support and operations: a solid technical foundation built in the field.', exemples: [['Private cloud for a company','fait'],['Captive portal at CODEC','fait'],['Captive portal rebuilt in a lab (pfSense)','encours'],['Network monitoring with Zabbix + Grafana','prevu'],['Security audit and hardening','prevu']] },
			{ titre: 'AI, data & virtual reality', texte: 'Interactive VR system for trajectory planning with Unity, data and AI applied to projects.', exemples: [['VR trajectory planning system (Master’s)','encours'],['Prompt library for project managers','prevu'],['1CA impact dashboard','prevu'],['AI reporting agent','prevu']] },
			{ titre: 'Project management & M&E', texte: 'Planning, coordination, indicators and decision support, with a real case: the “Une Concession, Un Arbre” (One Compound, One Tree) reforestation project.', exemples: [['1CA reforestation project (AMP Sahel)','fait'],['“Ma Thèse en 180 secondes” 2023 (AUF)','fait'],['1CA monitoring & evaluation framework','prevu'],['Multi-criteria decision support tool (AHP)','prevu']] },
			{ titre: 'Public speaking & leadership', texte: 'National debate champion, coach, trainer, jury member and master of ceremonies: I know how to explain, convince and unite.', exemples: [['National debate and public speaking champion','fait'],['International debate final in Beirut','fait'],['Talks for students in several fields','fait'],['Public speaking coaching, training and juries','encours'],['Vlogs and content creation','encours'],['LinkedIn personal branding','prevu']] },
		],
		rolesPrefixe: 'I am',
		roles: ['a student entrepreneur', 'a networks & systems engineer', 'a virtual reality developer', 'a project manager', 'a two-time national debate champion', 'the founder of NGI and K-Study'],
		globeAlt: '3D globe linking Ouagadougou to China and Beirut',
		globeLegende: 'Ouagadougou → China · Beirut: my journey at a glance. Spin the globe!',
		villes: [
			{ etiquette: 'Ouagadougou', lat: 12.37, lon: -1.53, principale: true },
			{ etiquette: 'AHUT · Ma’anshan', lat: 31.67, lon: 118.51, place: 'haut' },
			{ etiquette: 'K-Study · Chengdu', lat: 30.66, lon: 104.06, place: 'gauche' },
			{ etiquette: 'NGI · Yiwu', lat: 29.31, lon: 120.08, place: 'bas' },
			{ etiquette: 'Beirut · 2022 final', lat: 33.89, lon: 35.5 },
		],
		bandeau: ['Project management', 'Monitoring & evaluation', 'Decision support', 'Virtual reality', 'Networks & systems', 'Sustainable development', 'Public speaking', 'NGI · K-Study'],
		chiffresTitre: 'Key figures',
		chiffres: [
			{ valeur: '2', texte: 'Master’s degrees in progress: technology + project management' },
			{ valeur: '330', texte: 'households reached by the 1CA project in 2025' },
			{ valeur: '686', texte: 'seedlings planted with 1CA in 2025' },
			{ valeur: '2022', texte: 'Tech4Sahel / FRSIT innovation award' },
			{ valeur: '15,000', texte: 'Facebook followers following my projects and advice' },
		],
	},
};

export const aPropos = {
	fr: {
		intro:
			'Je viens des réseaux et des systèmes, je me forme à la réalité virtuelle et à la gestion de projet, et j’ai une solide expérience en coordination, en développement commercial et en communication. Mon objectif : un doctorat sur la gestion de projet, la gouvernance, le suivi-évaluation et l’aide à la décision dans le développement durable, avec la technologie comme outil.',
		rechercheTitre: 'Centres d’intérêt de recherche',
		recherche: ['Gestion de projet', 'Gouvernance', 'Développement durable', 'Aide à la décision', 'Suivi-évaluation', 'Transformation digitale'],
		formationTitre: 'Formation',
		formation: [
			{ periode: '2025 – 2027', titre: 'Master en gestion de projet', lieu: 'UMANIS Business School', texte: 'Planification et contrôle de projet, leadership, coordination d’équipe, analyse et évaluation de projet.' },
			{ periode: '2024 – 2027', titre: 'Master Computer Technology', lieu: 'Anhui University of Technology (AHUT), Chine', texte: 'Technologies informatiques et réalité virtuelle : conception de systèmes et d’environnements interactifs.' },
			{ periode: '2020 – 2023', titre: 'Licence et ingénieur des travaux en réseaux et systèmes informatiques', lieu: 'Institut Supérieur des Technologies (IST), Ouagadougou', texte: 'Dont un BTS en réseaux informatiques et télécommunications (2022).' },
			{ periode: '2020', titre: 'Baccalauréat scientifique, série C (mathématiques et sciences physiques)', lieu: 'Lycée Philippe Zinda Kaboré, Ouagadougou', texte: '' },
		],
		experienceTitre: 'Expériences professionnelles',
		experience: [
			{ periode: '2024 – aujourd’hui', titre: 'Associé et responsable commercial', lieu: 'NEBORA GLOBAL INVESTMENT (NGI) SARL', texte: 'Développement commercial, partenariats, sourcing international, négociation, suivi des achats et coordination clients-fournisseurs.' },
			{ periode: 'juin – août 2024', titre: 'Assistant administratif et marketing', lieu: 'UMANIS / IST, Ouagadougou', texte: 'Communication institutionnelle, prospection d’étudiants et organisation d’activités.' },
			{ periode: 'mars – août 2024', titre: 'Stagiaire en opérations IT (à distance)', lieu: 'Groupe FONDETEX', texte: 'Contenus digitaux, développement web, opérations IT et services numériques.' },
			{ periode: 'déc. 2023 – mai 2024', titre: 'Stagiaire marketing et communication', lieu: 'UMANIS, Ouagadougou', texte: 'Communication, promotion, organisation d’événements et suivi des activités.' },
			{ periode: 'août 2023 – fév. 2024', titre: 'Stagiaire opérations commerciales et relation client', lieu: 'Groupe FONDETEX, Ouagadougou', texte: 'Relation client, administration des ventes, coordination et suivi des projets du département.' },
			{ periode: 'juin – août 2023', titre: 'Stagiaire en gestion de projet numérique', lieu: 'Agence Universitaire de la Francophonie (AUF Burkina)', texte: 'Organisation et suivi des activités, notamment du concours « Ma Thèse en 180 secondes » 2023.' },
			{ periode: 'août – nov. 2022', titre: 'Stagiaire technicien supérieur en réseaux et systèmes informatiques', lieu: 'CODEC-Ouaga (Coopérative diocésaine d’épargne et de crédit)', texte: 'Projet « Étude et mise en place d’un portail captif avec un routeur pare-feu » : installation de pfSense, support utilisateurs, maintenance, configuration de postes et câblage réseau.' },
			{ periode: 'oct. 2021 – juin 2022', titre: 'Cours de soutien en mathématiques et physique', lieu: 'Ouagadougou', texte: 'Accompagnement d’élèves du secondaire.' },
		],
		realisationsTitre: 'Réalisations techniques',
		realisations: [
			'Mise en place d’un cloud privé pour résoudre les problèmes de gestion des ressources informatiques',
			'Mise en place d’un portail captif pour sécuriser la connexion au réseau d’une entreprise',
			'Projet de Master : système de réalité virtuelle interactif pour la planification de trajectoire (en cours)',
		],
		engagementTitre: 'Engagement environnemental et communautaire',
		engagement: [
			{ titre: 'AMP Sahel : membre actif depuis 2021', texte: 'Comités d’organisation, reboisement, campagnes de sensibilisation, formations, recyclage et interventions orales. Projet « Une Concession, Un Arbre » : 330 ménages et 686 plants en 2025.' },
			{ titre: 'AJPD-BF : membre depuis 2024', texte: 'Participation aux activités communautaires et associatives.' },
			{ titre: 'Club des jeunes citoyens leaders du Burkina Faso (CJCLB) : membre depuis 2020', texte: 'Engagement citoyen et leadership des jeunes.' },
		],
		oratoireTitre: 'Art oratoire et leadership',
		oratoire: [
			'2019 : vice-champion national et meilleur débatteur du Championnat national des débats et d’art oratoire (CNDAO), catégorie secondaire, avec le lycée Philippe Zinda Kaboré ; champion national de « 10 minutes pour convaincre »',
			'2020 : champion national et meilleur orateur de la 8e édition du CNDAO (catégorie secondaire)',
			'2021 : champion national de la 9e édition du CNDAO dans la catégorie supérieure et champion national SENACUB, avec l’Université Joseph KI-ZERBO ; champion inter-campus IST et champion de la Semaine mondiale de l’éducation aux médias',
			'2022 : finaliste du Championnat international francophone universitaire de débat (Université Saint-Joseph de Beyrouth, Liban), champion inter-filières de l’Université Joseph KI-ZERBO et champion de la classe présidentielle inter-campus IST',
			'2023 : vainqueur du concours Pecha Kucha sur la justice climatique, champion de la 1re édition du « Débat des leaders » et vice-champion des débats énergétiques de la région du Centre',
			'Président du club de lecture, de débats et d’art oratoire du campus IST Gounghin (2020 – 2023)',
			'Coach et formateur : élèves du Lycée des Techniques Avancées (janv. 2023), compétition CAOEC (fév. 2023), club de l’IST (mars 2023), formations sur la rhétorique à Ouahigouya et à Kaya (mai 2023), communication pour l’AEBM Oujda, Maroc (2024), formations co-animées, formation à l’Université Joseph KI-ZERBO, webinaire EAB-CPGE et masterclass Empreintia (2026)',
			'Membre du jury : Championnat national de débat et d’éloquence (2023 et 2024), finale inter-UFR et instituts de l’Université Joseph KI-ZERBO (2023), Université Saint Thomas d’Aquin (2024), concours de l’AEBM à Rabat (2026)',
			'Maître de cérémonie lors d’événements',
		],
		distinctionsTitre: 'Prix',
		distinctions: [
			'3e prix au Forum d’innovation académique des étudiants de troisième cycle de l’École d’informatique, Anhui University of Technology (Chine), pour mes travaux de Master sur la planification de trajectoires en 3D',
			'Prix de l’innovation Tech4Sahel au FRSIT 2022, pour un projet d’innovation technologique',
			'Plusieurs fois champion national de débat',
		],
		competencesTitre: 'Compétences',
		competences: ['Gestion et coordination de projet', 'Suivi des activités', 'Développement commercial', 'Négociation', 'Relation client', 'Sourcing international', 'Communication', 'Prise de parole en public', 'Leadership', 'Réseaux et systèmes informatiques', 'Support IT'],
		outilsTitre: 'Outils',
		outils: ['Microsoft Office', 'Microsoft Project', 'Notion', 'Canva', 'Photoshop', 'Illustrator', 'pfSense', 'Unity', 'Java', 'MySQL'],
		languesTitre: 'Langues',
		langues: ['Français : courant, niveau professionnel complet', 'Anglais : intermédiaire', 'Chinois : débutant'],
		loisirsTitre: 'Centres d’intérêt',
		loisirs: ['Lecture', 'Voyage', 'Sport'],
	},
	en: {
		intro:
			'I come from networks and systems, I am training in virtual reality and project management, and I have solid experience in coordination, business development and communication. My goal: a PhD on project management, governance, monitoring and evaluation, and decision support in sustainable development, with technology as a supporting tool.',
		rechercheTitre: 'Research interests',
		recherche: ['Project management', 'Governance', 'Sustainable development', 'Decision support', 'Monitoring & evaluation', 'Digital transformation'],
		formationTitre: 'Education',
		formation: [
			{ periode: '2025 – 2027', titre: 'Master in Project Management', lieu: 'UMANIS Business School', texte: 'Project planning and control, leadership, team coordination, project analysis and evaluation.' },
			{ periode: '2024 – 2027', titre: 'Master in Computer Technology', lieu: 'Anhui University of Technology (AHUT), China', texte: 'Computer technologies and virtual reality: design of systems and interactive environments.' },
			{ periode: '2020 – 2023', titre: 'Bachelor’s degree in Computer Networks and Systems', lieu: 'Institut Supérieur des Technologies (IST), Ouagadougou', texte: 'Including a Higher Technician Diploma (BTS) in Computer Networks and Telecommunications (2022).' },
			{ periode: '2020', titre: 'Scientific Baccalaureate, Series C (Mathematics and Physical Sciences)', lieu: 'Lycée Philippe Zinda Kaboré, Ouagadougou', texte: '' },
		],
		experienceTitre: 'Professional experience',
		experience: [
			{ periode: '2024 – present', titre: 'Partner & Commercial Manager', lieu: 'NEBORA GLOBAL INVESTMENT (NGI) SARL', texte: 'Business development, partnerships, international sourcing, negotiation, purchasing follow-up and client-supplier coordination.' },
			{ periode: 'Jun. – Aug. 2024', titre: 'Administrative & Marketing Assistant', lieu: 'UMANIS / IST, Ouagadougou', texte: 'Institutional communication, student outreach and activity organisation.' },
			{ periode: 'Mar. – Aug. 2024', titre: 'IT Operations Intern (remote)', lieu: 'FONDETEX Group', texte: 'Digital content, web development, IT operations and digital services.' },
			{ periode: 'Dec. 2023 – May 2024', titre: 'Marketing & Communication Intern', lieu: 'UMANIS, Ouagadougou', texte: 'Communication, promotion, event organisation and activity follow-up.' },
			{ periode: 'Aug. 2023 – Feb. 2024', titre: 'Commercial Operations & Client Relations Intern', lieu: 'FONDETEX Group, Ouagadougou', texte: 'Client relations, sales administration, coordination and follow-up of departmental projects.' },
			{ periode: 'Jun. – Aug. 2023', titre: 'Digital Project Management Intern', lieu: 'Agence Universitaire de la Francophonie (AUF Burkina)', texte: 'Organisation and monitoring of activities, notably the 2023 “Ma Thèse en 180 secondes” competition.' },
			{ periode: 'Aug. – Nov. 2022', titre: 'Networks & Systems Technician Intern', lieu: 'CODEC-Ouaga (diocesan savings and credit cooperative)', texte: 'Project “Study and deployment of a captive portal with a firewall router”: pfSense installation, user support, maintenance, workstation configuration and network cabling.' },
			{ periode: 'Oct. 2021 – Jun. 2022', titre: 'Mathematics and physics tutor', lieu: 'Ouagadougou', texte: 'Tutoring secondary-school students.' },
		],
		realisationsTitre: 'Technical achievements',
		realisations: [
			'Implementation of a private cloud to solve IT resource management issues',
			'Deployment of a captive portal to secure a company’s network access',
			'Master’s project: interactive virtual reality system for trajectory planning (ongoing)',
		],
		engagementTitre: 'Environmental & community engagement',
		engagement: [
			{ titre: 'AMP Sahel: active member since 2021', texte: 'Organising committees, reforestation, awareness campaigns, training, recycling and speaking activities. “Une Concession, Un Arbre” project: 330 households and 686 seedlings in 2025.' },
			{ titre: 'AJPD-BF: member since 2024', texte: 'Participation in community and association activities.' },
			{ titre: 'Young Citizen Leaders Club of Burkina Faso (CJCLB): member since 2020', texte: 'Civic engagement and youth leadership.' },
		],
		oratoireTitre: 'Public speaking & leadership',
		oratoire: [
			'2019: national runner-up and best debater at the National Debate and Public Speaking Championship (CNDAO), secondary category, with Lycée Philippe Zinda Kaboré; national champion of “10 minutes to convince”',
			'2020: national champion and best speaker of the 8th CNDAO (secondary category)',
			'2021: national champion of the 9th CNDAO in the higher-education category and national SENACUB champion, with Joseph KI-ZERBO University; IST inter-campus champion and World Media Education Week champion',
			'2022: finalist at the International Francophone University Debate Championship (Saint Joseph University, Beirut, Lebanon), inter-faculty champion at Joseph KI-ZERBO University and IST inter-campus presidential-class champion',
			'2023: winner of the Pecha Kucha contest on climate justice, champion of the first “Leaders’ Debate” and runner-up in the Centre region energy debates',
			'President of the reading, debate and public speaking club of the IST Gounghin campus (2020 – 2023)',
			'Coach and trainer: students of the Lycée des Techniques Avancées (Jan. 2023), CAOEC competition (Feb. 2023), IST club (Mar. 2023), rhetoric training in Ouahigouya and Kaya (May 2023), talk for AEBM Oujda, Morocco (2024), co-led training sessions, a workshop at Joseph KI-ZERBO University, an EAB-CPGE webinar and an Empreintia masterclass (2026)',
			'Jury member: National Debate and Eloquence Championship (2023 and 2024), inter-faculty final at Joseph KI-ZERBO University (2023), Saint Thomas Aquinas University (2024), AEBM competition in Rabat (2026)',
			'Master of ceremonies at events',
		],
		distinctionsTitre: 'Awards',
		distinctions: [
			'Third prize at the Graduate Academic Innovation Forum of the School of Computer Science, Anhui University of Technology (China), for my master’s research on 3D trajectory planning',
			'Tech4Sahel innovation award at FRSIT 2022, for a technological innovation project',
			'Several-time national debate champion',
		],
		competencesTitre: 'Skills',
		competences: ['Project management & coordination', 'Activity monitoring', 'Business development', 'Negotiation', 'Client relations', 'International sourcing', 'Communication', 'Public speaking', 'Leadership', 'Computer networks & systems', 'IT support'],
		outilsTitre: 'Tools',
		outils: ['Microsoft Office', 'Microsoft Project', 'Notion', 'Canva', 'Photoshop', 'Illustrator', 'pfSense', 'Unity', 'Java', 'MySQL'],
		languesTitre: 'Languages',
		langues: ['French: fluent, full professional proficiency', 'English: intermediate', 'Chinese: beginner'],
		loisirsTitre: 'Interests',
		loisirs: ['Reading', 'Travel', 'Sport'],
	},
};

export const contactTextes = {
	fr: {
		intro: 'Un projet, une collaboration, une question sur mon parcours ou mon projet de doctorat ? Écrivez-moi.',
		email: 'E-mail',
		linkedin: 'LinkedIn',
		github: 'GitHub',
		cv: 'Télécharger mon CV (PDF, en anglais)',
		bientot: 'Bientôt disponible',
	},
	en: {
		intro: 'A project, a collaboration, a question about my background or my PhD plans? Get in touch.',
		email: 'Email',
		linkedin: 'LinkedIn',
		github: 'GitHub',
		cv: 'Download my CV (PDF)',
		bientot: 'Coming soon',
	},
};

// ---------------------------------------------------------------------------
// Galerie « Prix & distinctions » : photos dans src/assets/trophees/
// (le nom du fichier relie la photo au texte)
// ---------------------------------------------------------------------------
export const trophees = {
	fr: {
		titre: 'Prix & distinctions en images',
		groupe: { fichier: '00-tous-les-trophees', titre: 'Mes trophées' },
		intro: 'Quelques trophées et médailles reçus en art oratoire, en débat, en entrepreneuriat et pour mon engagement citoyen.',
		liste: [
			{ fichier: '02-ist-debats-inter-campus-2022-classe-presidentielle', titre: 'Débats d’art oratoire inter-campus IST', detail: '2e édition, 2022 · Vainqueur, classe présidentielle' },
			{ fichier: '05-s4s-2023-meilleur-orateur', titre: 'S4S – Student 4 Solution', detail: 'Compétition inter-universitaire en entrepreneuriat, 2023 · Meilleur orateur' },
			{ fichier: '07-championnat-inter-ufr-1er-prix', titre: 'Championnat inter-UFR et instituts', detail: '1re édition · 1er prix' },
			{ fichier: '03-debat-des-leaders-meilleure-equipe', titre: 'Débat des leaders', detail: '1re édition · Meilleure équipe' },
			{ fichier: '04-pecha-kucha-climatique-vainqueur', titre: 'Concours Pecha Kucha « Faire payer les pollueurs »', detail: 'Vainqueur' },
			{ fichier: '08-medaille-debats-oratoires-2020', titre: 'Les débats oratoires', detail: 'Médaille, 2020' },
			{ fichier: '06-cine-droit-libre-2019-vainqueur', titre: 'Ciné Droit Libre', detail: '2019 · Vainqueur de la finale des lycées et collèges' },
			{ fichier: '01-lions-prevention-diabete-2023-2024', titre: 'Lions Club', detail: '2023-2024 · Reconnaissance pour l’engagement dans la prévention du diabète au Burkina Faso' },
		],
	},
	en: {
		titre: 'Awards in pictures',
		groupe: { fichier: '00-tous-les-trophees', titre: 'My trophies' },
		intro: 'A selection of trophies and medals received for public speaking, debate, entrepreneurship and civic engagement.',
		liste: [
			{ fichier: '02-ist-debats-inter-campus-2022-classe-presidentielle', titre: 'IST Inter-campus Public Speaking Debates', detail: '2nd edition, 2022 · Winner, presidential class' },
			{ fichier: '05-s4s-2023-meilleur-orateur', titre: 'S4S – Student 4 Solution', detail: 'Inter-university entrepreneurship competition, 2023 · Best speaker' },
			{ fichier: '07-championnat-inter-ufr-1er-prix', titre: 'Inter-faculty and institutes championship', detail: '1st edition · First prize' },
			{ fichier: '03-debat-des-leaders-meilleure-equipe', titre: 'Leaders’ Debate', detail: '1st edition · Best team' },
			{ fichier: '04-pecha-kucha-climatique-vainqueur', titre: 'Pecha Kucha contest “Make polluters pay”', detail: 'Winner' },
			{ fichier: '08-medaille-debats-oratoires-2020', titre: 'Public debate tournament', detail: 'Medal, 2020' },
			{ fichier: '06-cine-droit-libre-2019-vainqueur', titre: 'Ciné Droit Libre', detail: '2019 · Winner of the high-school final' },
			{ fichier: '01-lions-prevention-diabete-2023-2024', titre: 'Lions Club', detail: '2023-2024 · Recognition for diabetes prevention work in Burkina Faso' },
		],
	},
};

// ---------------------------------------------------------------------------
// Galerie « Formations & coaching » : photos dans src/assets/formations/
// Légendes sans date : Kabir ne connaît plus le lieu ni l’année exacts (2026-12-05)
// ---------------------------------------------------------------------------
export const formations = {
	fr: {
		titre: 'Formations & coaching en images',
		intro: 'J’anime des formations et des ateliers en prise de parole, débat et leadership, pour des étudiants et des jeunes professionnels.',
		groupe: { fichier: 'groupe-bneuf-auf', titre: 'Avec les participants, à la Bibliothèque numérique de l’espace universitaire francophone (AUF)' },
		liste: [
			{ fichier: 'formation-salle-01', titre: 'Atelier de prise de parole', detail: 'Animation devant un groupe de participants' },
			{ fichier: 'formation-salle-03', titre: 'Formation en débat et argumentation', detail: 'Session interactive avec des étudiants' },
			{ fichier: 'formation-salle-02', titre: 'Exercices pratiques', detail: 'Mise en situation debout, en groupe' },
			{ fichier: 'formation-salle-04', titre: 'Conférence-formation', detail: 'Présentation en salle, avec support projeté' },
		],
	},
	en: {
		titre: 'Training & coaching in pictures',
		intro: 'I run training sessions and workshops on public speaking, debate and leadership for students and young professionals.',
		groupe: { fichier: 'groupe-bneuf-auf', titre: 'With participants at the Francophone University Digital Library (AUF)' },
		liste: [
			{ fichier: 'formation-salle-01', titre: 'Public speaking workshop', detail: 'Leading a session with a group of participants' },
			{ fichier: 'formation-salle-03', titre: 'Debate and argumentation training', detail: 'Interactive session with students' },
			{ fichier: 'formation-salle-02', titre: 'Hands-on exercises', detail: 'Standing role-play, in groups' },
			{ fichier: 'formation-salle-04', titre: 'Training talk', detail: 'Classroom presentation with slides' },
		],
	},
};

// ---------------------------------------------------------------------------
// Page « Projets » : libellés + feuille de route (projets à venir du programme)
// Les fiches détaillées sont dans src/content/projets/ (une par projet).
// ---------------------------------------------------------------------------
export const pageProjets = {
	fr: {
		titre: 'Projets',
		intro: 'Mes réalisations, celles en cours et la suite de mon programme d’apprentissage. Fil conducteur : la technologie au service de la gestion de projet, du suivi-évaluation et du développement durable.',
		tous: 'Tous',
		domaines: { reseaux: 'Réseaux & systèmes', 'ia-data-vr': 'IA, data & réalité virtuelle', 'gestion-se': 'Gestion de projet & suivi-évaluation', communication: 'Communication & contenus' },
		statuts: { fait: 'Réalisé', encours: 'En cours', prevu: 'À venir' },
		voir: 'Voir la fiche',
		retour: '← Tous les projets',
		contexte: 'Contexte',
		realise: 'Ce que j’ai fait',
		resultats: 'Résultats et suite',
		outils: 'Outils',
		periode: 'Période',
		feuilleTitre: 'Feuille de route 2027',
		feuilleIntro: 'Les prochains projets de mon programme. Chacun aura sa fiche ici une fois réalisé.',
		feuille: [
			{ phase: 'Décembre → janvier', projets: ['Cloud privé reconstruit en labo', 'Bibliothèque de prompts pour chef de projet', 'Mon programme géré en Scrum (Notion)', 'Personal branding LinkedIn'] },
			{ phase: 'Février → avril', projets: ['Cadre de suivi-évaluation 1CA', 'Base de données de suivi 1CA + KoboToolbox', 'Tableau de bord d’impact 1CA', 'Agent IA de reporting', 'Workflow automatisé (n8n)', 'Dossier projet complet 1CA (MS Project)', 'Kit de communication 1CA'] },
			{ phase: 'Mai → août', projets: ['Déploiement dans le cloud public (Docker)', 'Audit et durcissement du labo réseau', 'Supervision réseau (Zabbix + Grafana)', 'Modèle de prédiction (machine learning) sur les données 1CA'] },
			{ phase: 'Septembre → fin du Master', projets: ['Visite VR de sensibilisation environnementale', 'Outil d’aide à la décision multicritère (AHP)', 'Bilan du programme : prévu et réalisé'] },
		],
	},
	en: {
		titre: 'Projects',
		intro: 'What I have done, what I am working on, and what comes next in my learning programme. Common thread: technology serving project management, monitoring & evaluation and sustainable development.',
		tous: 'All',
		domaines: { reseaux: 'Networks & systems', 'ia-data-vr': 'AI, data & virtual reality', 'gestion-se': 'Project management & M&E', communication: 'Communication & content' },
		statuts: { fait: 'Done', encours: 'Ongoing', prevu: 'Coming soon' },
		voir: 'View project',
		retour: '← All projects',
		contexte: 'Context',
		realise: 'What I did',
		resultats: 'Results and next steps',
		outils: 'Tools',
		periode: 'Period',
		feuilleTitre: '2027 roadmap',
		feuilleIntro: 'The next projects in my programme. Each one will get its own page here once completed.',
		feuille: [
			{ phase: 'December → January', projets: ['Private cloud rebuilt in a lab', 'Prompt library for project managers', 'My programme run with Scrum (Notion)', 'LinkedIn personal branding'] },
			{ phase: 'February → April', projets: ['1CA monitoring & evaluation framework', '1CA monitoring database + KoboToolbox', '1CA impact dashboard', 'AI reporting agent', 'Automated workflow (n8n)', 'Full 1CA project file (MS Project)', '1CA communication kit'] },
			{ phase: 'May → August', projets: ['Public cloud deployment (Docker)', 'Network lab audit and hardening', 'Network monitoring (Zabbix + Grafana)', 'Prediction model (machine learning) on 1CA data'] },
			{ phase: 'September → end of master’s', projets: ['Environmental awareness VR tour', 'Multi-criteria decision-support tool (AHP)', 'Programme review: planned vs. achieved'] },
		],
	},
};

// ---------------------------------------------------------------------------
// Galerie « Conférences & interventions » : src/assets/conferences/
// ---------------------------------------------------------------------------
export const conferences = {
	fr: {
		titre: 'Conférences & interventions',
		intro: 'Formations, webinaires et masterclass où j’interviens comme formateur ou conférencier.',
		liste: [
			{ fichier: '2026-10-31-masterclass-empreintia', titre: 'Masterclass « De l’intention à l’action »', detail: 'Empreintia, en ligne · 31 octobre 2026 · organisation, gestion du temps et discipline' },
			{ fichier: '2026-09-27-webinaire-eab-cpge', titre: 'Webinaire « Compétences techniques et culture entrepreneuriale »', detail: 'Association EAB-CPGE, en ligne · 27 septembre 2026' },
			{ fichier: '2023-05-27-formation-rhetorique-kaya', titre: 'Formation sur la rhétorique', detail: 'Conseil régional de la jeunesse de Kaya · 27–28 mai 2023' },
			{ fichier: '2023-05-20-formation-rhetorique-ouahigouya', titre: 'Formation sur la rhétorique', detail: 'Centre d’écoute et de dialogue pour la jeunesse de Ouahigouya · 20–21 mai 2023' },
			{ fichier: 'prise-de-parole-2ie-2024', titre: 'Prise de parole en public', detail: 'Soirée d’intégration 2iE · 2024' },
		],
	},
	en: {
		titre: 'Talks & sessions',
		intro: 'Training sessions, webinars and masterclasses where I speak as a trainer or guest speaker.',
		liste: [
			{ fichier: '2026-10-31-masterclass-empreintia', titre: 'Masterclass “From intention to action”', detail: 'Empreintia, online · 31 October 2026 · organisation, time management and discipline' },
			{ fichier: '2026-09-27-webinaire-eab-cpge', titre: 'Webinar “Technical skills and entrepreneurial culture”', detail: 'EAB-CPGE association, online · 27 September 2026' },
			{ fichier: '2023-05-27-formation-rhetorique-kaya', titre: 'Rhetoric training', detail: 'Kaya Regional Youth Council · 27–28 May 2023' },
			{ fichier: '2023-05-20-formation-rhetorique-ouahigouya', titre: 'Rhetoric training', detail: 'Youth listening and dialogue centre, Ouahigouya · 20–21 May 2023' },
			{ fichier: 'prise-de-parole-2ie-2024', titre: 'Public speaking', detail: '2iE welcome evening · 2024' },
		],
	},
};

// ---------------------------------------------------------------------------
// Galerie NGI « Exemples de matériel sourcé » : src/assets/ngi/
// (aucun nom de client ni prix)
// ---------------------------------------------------------------------------
export const galerieNgi = {
	fr: {
		titre: 'NGI : exemples de matériel sourcé en Chine',
		intro: 'Quelques équipements recherchés, inspectés et achetés pour des clients : véhicules, poids lourds, pièces et machines.',
		groupe: { fichier: 'ngi-visite-fournisseur', titre: 'Visite chez un fournisseur partenaire en Chine' },
		liste: [
			{ fichier: 'ngi-bus', titre: 'Bus de transport de voyageurs' },
			{ fichier: 'ngi-camion-citerne', titre: 'Camion-citerne' },
			{ fichier: 'ngi-tracteur-routier', titre: 'Tracteur routier' },
			{ fichier: 'ngi-pick-up', titre: 'Pick-up' },
			{ fichier: 'ngi-suv', titre: 'SUV' },
			{ fichier: 'ngi-moteur', titre: 'Moteur neuf (pièces détachées)' },
			{ fichier: 'ngi-machine-alveoles', titre: 'Machine de fabrication d’alvéoles à œufs' },
			{ fichier: 'ngi-table-repassage', titre: 'Table de repassage industrielle (pressing)' },
		],
	},
	en: {
		titre: 'NGI: examples of equipment sourced in China',
		intro: 'Some of the equipment searched for, inspected and purchased for clients: vehicles, heavy trucks, parts and machinery.',
		groupe: { fichier: 'ngi-visite-fournisseur', titre: 'Visit to a partner supplier in China' },
		liste: [
			{ fichier: 'ngi-bus', titre: 'Passenger coach' },
			{ fichier: 'ngi-camion-citerne', titre: 'Tanker truck' },
			{ fichier: 'ngi-tracteur-routier', titre: 'Tractor unit' },
			{ fichier: 'ngi-pick-up', titre: 'Pick-up truck' },
			{ fichier: 'ngi-suv', titre: 'SUV' },
			{ fichier: 'ngi-moteur', titre: 'New engine (spare parts)' },
			{ fichier: 'ngi-machine-alveoles', titre: 'Egg-tray making machine' },
			{ fichier: 'ngi-table-repassage', titre: 'Industrial ironing table (dry cleaning)' },
		],
	},
};

// ---------------------------------------------------------------------------
// Page « Version doctorat » (/doctorat et /en/phd)
// Pensée pour un futur directeur de thèse : recherche d'abord, preuves ensuite.
// Les pistes de recherche sont des DIRECTIONS, pas un sujet figé.
// ---------------------------------------------------------------------------
export const doctorat = {
	fr: {
		surtitre: 'Candidature doctorale',
		titre: 'Mieux piloter les projets de développement durable grâce aux données et à l’aide à la décision',
		intro: 'Je prépare deux Masters, en Computer Technology (Chine) et en gestion de projet, et je cherche un doctorat à la croisée de la gestion de projet, du suivi-évaluation, de la gouvernance et de l’aide à la décision, avec la technologie comme outil au service des projets à impact.',
		boutonCv: 'Télécharger mon CV académique (PDF, en anglais)',
		boutonContact: 'Me contacter',
		faitsTitre: 'En bref',
		faits: [
			{ valeur: '2 Masters', texte: 'Computer Technology (AHUT, Chine) et gestion de projet (UMANIS) · fin en 2027' },
			{ valeur: '3e prix', texte: 'Forum d’innovation académique des étudiants de 3e cycle, École d’informatique de l’AHUT' },
			{ valeur: '330 / 686', texte: 'ménages touchés et plants mis en terre en 2025 avec le projet de terrain 1CA' },
			{ valeur: 'FR · EN · 中文', texte: 'Français courant, anglais intermédiaire, chinois débutant' },
		],
		positionTitre: 'Mon positionnement',
		position: [
			'Mon parcours relie trois mondes qui se parlent rarement : l’ingénierie (réseaux, systèmes, réalité virtuelle), la gestion de projet et le terrain associatif du développement durable au Burkina Faso.',
			'Sur le terrain, j’ai vu des projets utiles manquer de données fiables pour mesurer leurs effets et décider de la suite. C’est ce problème que je veux étudier : comment des outils numériques simples et adaptés peuvent renforcer le suivi-évaluation, la redevabilité et la qualité des décisions dans les projets de développement durable.',
		],
		pistesTitre: 'Pistes de recherche',
		pistesIntro: 'Des directions que j’aimerais approfondir, à ajuster avec un directeur de thèse et un laboratoire d’accueil.',
		pistes: [
			{ titre: 'Suivi-évaluation fondé sur les données', texte: 'Concevoir et tester des dispositifs de suivi-évaluation (indicateurs, collecte mobile, tableaux de bord) pour les projets communautaires de développement durable, en partant du cas réel de « Une Concession, Un Arbre ».' },
			{ titre: 'Aide à la décision multicritère', texte: 'Utiliser des méthodes comme l’AHP pour aider les organisations à choisir et prioriser leurs projets à impact de façon transparente et argumentée.' },
			{ titre: 'Gouvernance et transformation digitale des projets', texte: 'Étudier comment les outils numériques (données, IA, simulation et réalité virtuelle) changent le pilotage, la participation des acteurs et la redevabilité des projets.' },
		],
		rechercheTitre: 'Expérience de recherche et de terrain',
		recherche: [
			{ titre: 'Projet de Master : réalité virtuelle et planification de trajectoires en 3D', lieu: 'Anhui University of Technology, Chine · 2024 – 2027 · en cours', texte: 'Conception d’un système interactif en réalité virtuelle sous Unity. Travaux présentés au Forum d’innovation académique des étudiants de troisième cycle de l’École d’informatique, où ils ont obtenu le 3e prix.' },
			{ titre: 'Projet de reboisement « Une Concession, Un Arbre » (1CA)', lieu: 'AMP Sahel, Burkina Faso · 2025', texte: 'Organisation, sensibilisation et mobilisation communautaire : 330 ménages touchés et 686 plants mis en terre. Ce projet sert de cas d’étude à mon programme : cadre de suivi-évaluation, base de données et tableau de bord d’impact (à venir).' },
			{ titre: '« Ma Thèse en 180 secondes » 2023', lieu: 'Agence universitaire de la Francophonie (AUF Burkina) · 2023', texte: 'Préparation, organisation, suivi et évaluation des activités du concours, au contact de doctorants qui présentent leur recherche au grand public.' },
		],
		enseignementTitre: 'Communication scientifique et enseignement',
		enseignementIntro: 'Transmettre est une passion : je souhaite enseigner à l’université après ma thèse.',
		enseignement: [
			'Conférencier : webinaire EAB-CPGE « Compétences techniques et culture entrepreneuriale » (2026), masterclass Empreintia « De l’intention à l’action » (2026)',
			'Formateur en prise de parole : rhétorique à Ouahigouya et à Kaya (2023), élèves du Lycée des Techniques Avancées (2023), étudiants de l’Université Joseph KI-ZERBO, AEBM Oujda au Maroc (2024)',
			'Membre de jury de compétitions nationales et internationales de débat (2023 – 2026)',
			'Champion national de débat et finaliste du championnat international francophone universitaire de débat (Beyrouth, 2022) : savoir argumenter et défendre une position',
		],
		competencesTitre: 'Compétences méthodologiques',
		competences: [
			{ titre: 'Gestion de projet', items: ['Planification et contrôle', 'MS Project', 'Coordination d’équipe', 'Analyse et évaluation de projet'] },
			{ titre: 'Suivi-évaluation et data', items: ['Indicateurs et cadre logique (en apprentissage)', 'MySQL', 'Collecte mobile KoboToolbox (prévu)', 'Tableaux de bord (prévu)'] },
			{ titre: 'Technologie', items: ['Réalité virtuelle (Unity)', 'Réseaux et systèmes', 'IA générative appliquée (en cours)'] },
			{ titre: 'Communication', items: ['Rédaction et présentation', 'Animation d’ateliers', 'Travail en contexte international (Chine, Burkina Faso)'] },
		],
		distinctionsTitre: 'Distinctions',
		distinctions: [
			'3e prix, Forum d’innovation académique des étudiants de troisième cycle, École d’informatique, Anhui University of Technology',
			'Prix de l’innovation Tech4Sahel au FRSIT 2022, pour un projet d’innovation technologique',
			'Champion national de débat et d’art oratoire (2020, 2021) et finaliste international (Beyrouth, 2022)',
		],
		documentsTitre: 'Documents',
		documents: 'CV académique en téléchargement ci-dessus. Relevés de notes, lettre de motivation et références académiques et professionnelles sur demande.',
		voirProjets: 'Voir tous mes projets',
	},
	en: {
		surtitre: 'PhD applications',
		titre: 'Better steering of sustainable development projects through data and decision support',
		intro: 'I am completing two Master’s degrees, in Computer Technology (China) and in Project Management, and I am looking for a PhD at the crossroads of project management, monitoring and evaluation, governance and decision support, with technology as a tool serving impact projects.',
		boutonCv: 'Download my academic CV (PDF)',
		boutonContact: 'Contact me',
		faitsTitre: 'At a glance',
		faits: [
			{ valeur: '2 Master’s', texte: 'Computer Technology (AHUT, China) and Project Management (UMANIS) · completion in 2027' },
			{ valeur: '3rd prize', texte: 'Graduate Academic Innovation Forum, School of Computer Science, AHUT' },
			{ valeur: '330 / 686', texte: 'households reached and seedlings planted in 2025 with the 1CA field project' },
			{ valeur: 'FR · EN · 中文', texte: 'Fluent French, intermediate English, beginner Chinese' },
		],
		positionTitre: 'My positioning',
		position: [
			'My background connects three worlds that rarely talk to each other: engineering (networks, systems, virtual reality), project management, and grassroots sustainable development work in Burkina Faso.',
			'In the field, I have seen useful projects lack reliable data to measure their effects and decide what comes next. This is the problem I want to study: how simple, well-adapted digital tools can strengthen monitoring and evaluation, accountability and the quality of decisions in sustainable development projects.',
		],
		pistesTitre: 'Research directions',
		pistesIntro: 'Directions I would like to explore further, to be refined with a supervisor and a host lab.',
		pistes: [
			{ titre: 'Data-driven monitoring and evaluation', texte: 'Design and test M&E systems (indicators, mobile data collection, dashboards) for community-based sustainable development projects, starting from the real case of “Une Concession, Un Arbre”.' },
			{ titre: 'Multi-criteria decision support', texte: 'Use methods such as AHP to help organisations select and prioritise impact projects in a transparent, well-argued way.' },
			{ titre: 'Governance and digital transformation of projects', texte: 'Study how digital tools (data, AI, simulation and virtual reality) change project steering, stakeholder participation and accountability.' },
		],
		rechercheTitre: 'Research and field experience',
		recherche: [
			{ titre: 'Master’s project: virtual reality and 3D trajectory planning', lieu: 'Anhui University of Technology, China · 2024 – 2027 · ongoing', texte: 'Design of an interactive virtual reality system with Unity. The work was presented at the Graduate Academic Innovation Forum of the School of Computer Science, where it won third prize.' },
			{ titre: '“Une Concession, Un Arbre” (1CA) reforestation project', lieu: 'AMP Sahel, Burkina Faso · 2025', texte: 'Organisation, awareness-raising and community mobilisation: 330 households reached and 686 seedlings planted. This project is the case study of my programme: M&E framework, database and impact dashboard (coming).' },
			{ titre: '“Ma Thèse en 180 secondes” 2023', lieu: 'Agence universitaire de la Francophonie (AUF Burkina) · 2023', texte: 'Preparation, organisation, monitoring and evaluation of the competition, working with doctoral students presenting their research to a general audience.' },
		],
		enseignementTitre: 'Science communication and teaching',
		enseignementIntro: 'Sharing knowledge is a passion: I would like to teach at university after my PhD.',
		enseignement: [
			'Guest speaker: EAB-CPGE webinar “Technical skills and entrepreneurial culture” (2026), Empreintia masterclass “From intention to action” (2026)',
			'Public speaking trainer: rhetoric training in Ouahigouya and Kaya (2023), students of the Lycée des Techniques Avancées (2023), Joseph KI-ZERBO University students, AEBM Oujda in Morocco (2024)',
			'Jury member for national and international debate competitions (2023 – 2026)',
			'National debate champion and finalist of the International Francophone University Debate Championship (Beirut, 2022): building arguments and defending a position',
		],
		competencesTitre: 'Methodological skills',
		competences: [
			{ titre: 'Project management', items: ['Planning and control', 'MS Project', 'Team coordination', 'Project analysis and evaluation'] },
			{ titre: 'M&E and data', items: ['Indicators and logical framework (learning)', 'MySQL', 'KoboToolbox mobile data collection (planned)', 'Dashboards (planned)'] },
			{ titre: 'Technology', items: ['Virtual reality (Unity)', 'Networks and systems', 'Applied generative AI (ongoing)'] },
			{ titre: 'Communication', items: ['Writing and presenting', 'Running workshops', 'Working internationally (China, Burkina Faso)'] },
		],
		distinctionsTitre: 'Awards',
		distinctions: [
			'Third prize, Graduate Academic Innovation Forum, School of Computer Science, Anhui University of Technology',
			'Tech4Sahel innovation award at FRSIT 2022, for a technological innovation project',
			'National debate and public speaking champion (2020, 2021) and international finalist (Beirut, 2022)',
		],
		documentsTitre: 'Documents',
		documents: 'Academic CV available for download above. Transcripts, cover letter and academic and professional references available on request.',
		voirProjets: 'See all my projects',
	},
};

// ---------------------------------------------------------------------------
// Section « En vidéo » (page À propos) : fichiers dans public/videos/
// (l'image de couverture a le même nom en .jpg)
// ---------------------------------------------------------------------------
export const videos = {
	fr: {
		titre: 'En vidéo',
		liste: [
			{ fichier: '/videos/eleve-terminale-c-discours.mp4', titre: 'Mes débuts à l’oral', detail: 'Élève en terminale C au lycée Philippe Zinda Kaboré, Ouagadougou', format: 'paysage' },
			{ fichier: '/videos/k-study-arrivee-etudiant.mp4', titre: 'K-Study : accompagner un étudiant jusqu’en Chine', detail: 'De l’accueil à l’aéroport jusqu’à l’installation à l’université', format: 'portrait' },
		],
	},
	en: {
		titre: 'On video',
		liste: [
			{ fichier: '/videos/eleve-terminale-c-discours.mp4', titre: 'Where it all started', detail: 'Final-year science student (série C) at Lycée Philippe Zinda Kaboré, Ouagadougou', format: 'paysage' },
			{ fichier: '/videos/k-study-arrivee-etudiant.mp4', titre: 'K-Study: supporting a student all the way to China', detail: 'From the airport welcome to settling in at university', format: 'portrait' },
		],
	},
};

// ---------------------------------------------------------------------------
// « Mon parcours » (accueil) : l'histoire année par année, en défilement horizontal
// ---------------------------------------------------------------------------
export const parcours = {
	fr: {
		titre: 'Mon parcours',
		sousTitre: 'De la tribune des débats aux laboratoires en Chine.',
		etapes: [
			{ annee: '2018', titre: 'Premiers pas à l’oral', texte: 'Club de débat et d’art oratoire du lycée Philippe Zinda Kaboré, avec mon coach et mentor.' },
			{ annee: '2019', titre: 'Meilleur débatteur national', texte: 'Vice-champion national de débat (catégorie secondaire) et champion de « 10 minutes pour convaincre ».' },
			{ annee: '2020', titre: 'Champion national', texte: 'Champion et meilleur orateur du championnat national. Bac C (mathématiques et sciences physiques).' },
			{ annee: '2021', titre: 'Champion à l’université', texte: 'Champion national en catégorie supérieure et champion SENACUB avec l’Université Joseph KI-ZERBO.' },
			{ annee: '2022', titre: 'Beyrouth et premier prix tech', texte: 'Finaliste du championnat international francophone de débat, BTS réseaux, prix Tech4Sahel au FRSIT, stage portail captif.' },
			{ annee: '2023', titre: 'Ingénieur et formateur', texte: 'Ingénieur des travaux en réseaux et systèmes, stage en gestion de projet à l’AUF (MT180), formations en rhétorique.' },
			{ annee: '2024', titre: 'Cap sur la Chine', texte: 'Master Computer Technology à l’AHUT (réalité virtuelle) et associé de NGI, l’entreprise d’acquisition de matériel.' },
			{ annee: '2025', titre: 'Impact sur le terrain', texte: 'Master en gestion de projet, projet 1CA (330 ménages, 686 plants) et lancement de K-Study pour les études en Chine.' },
			{ annee: '2026', titre: 'Recherche et transmission', texte: '3e prix au forum d’innovation de l’AHUT, webinaires et masterclass, et ce portfolio.' },
			{ annee: '2027', titre: 'Et ensuite : le doctorat', texte: 'Fin des deux Masters et doctorat en gestion de projet, suivi-évaluation et aide à la décision.' },
		],
	},
	en: {
		titre: 'My journey',
		sousTitre: 'From the debate podium to research labs in China.',
		etapes: [
			{ annee: '2018', titre: 'First steps in public speaking', texte: 'Debate and public speaking club at Lycée Philippe Zinda Kaboré, with my coach and mentor.' },
			{ annee: '2019', titre: 'National best debater', texte: 'National runner-up in debate (secondary category) and champion of “10 minutes to convince”.' },
			{ annee: '2020', titre: 'National champion', texte: 'Champion and best speaker of the national championship. Science baccalaureate (série C).' },
			{ annee: '2021', titre: 'University champion', texte: 'National champion in the higher-education category and SENACUB champion with Joseph KI-ZERBO University.' },
			{ annee: '2022', titre: 'Beirut and a first tech award', texte: 'Finalist at the international Francophone debate championship, networks diploma, Tech4Sahel award at FRSIT, captive portal internship.' },
			{ annee: '2023', titre: 'Engineer and trainer', texte: 'Networks and systems engineer, project management internship at AUF (MT180), rhetoric training sessions.' },
			{ annee: '2024', titre: 'Heading to China', texte: 'Master’s in Computer Technology at AHUT (virtual reality) and partner at NGI, an equipment sourcing company.' },
			{ annee: '2025', titre: 'Impact in the field', texte: 'Master’s in Project Management, 1CA project (330 households, 686 seedlings) and launch of K-Study for studies in China.' },
			{ annee: '2026', titre: 'Research and sharing', texte: 'Third prize at the AHUT innovation forum, webinars and masterclasses, and this portfolio.' },
			{ annee: '2027', titre: 'Next: the PhD', texte: 'Completion of both Master’s degrees and a PhD in project management, M&E and decision support.' },
		],
	},
};

// Grand appel final de l'accueil
export const appelFinal = {
	fr: { defile: 'Travaillons ensemble', texte: 'Un projet, une collaboration, une candidature de doctorat ? Parlons-en.', bouton: 'Me contacter' },
	en: { defile: 'Let’s work together', texte: 'A project, a collaboration, a PhD position? Let’s talk.', bouton: 'Contact me' },
};
