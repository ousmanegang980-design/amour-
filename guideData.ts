export interface SituationItem {
  id: string;
  title: string;
  description: string;
  chapterRef: string;
}

export interface StepPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  chapters: string[];
  accentTone: string;
}

export interface ChapterInfo {
  number: number;
  stepId: string;
  stepLabel: string;
  title: string;
  pageStart: number;
  exerciseTitle: string;
}

export interface PreviewPageItem {
  pageNumber: number;
  label: string;
  category: string;
  description: string;
}

export interface JournalPhase {
  id: string;
  daysLabel: string;
  title: string;
  sampleDay: string;
  samplePage: number;
  samplePrompt: string;
  followUpOne: string;
  followUpTwo: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GUIDE_STATS = [
  { value: '66', label: 'Pages de lecture et de réflexion' },
  { value: '12', label: 'Chapitres progressifs en 4 étapes' },
  { value: '21 j', label: 'Démarche facultative et adaptable' },
  { value: '30 j', label: 'Journal de bord guidé inclus' },
];

export const SITUATIONS: SituationItem[] = [
  {
    id: 'jugement',
    title: 'Douter de son propre jugement',
    description:
      'Se demander sans cesse « est-ce que j’exagère ? », avoir besoin d’une confirmation extérieure pour des choix simples, ou perdre de vue ce que l’on ressentait avant.',
    chapterRef: 'Chapitre 1 & Chapitre 8',
  },
  {
    id: 'culpabilite',
    title: 'Se sentir coupable de poser des limites',
    description:
      'Anticiper la réaction, la colère ou le silence de l’autre au point de modifier ses décisions avant même qu’une remarque ne soit formulée.',
    chapterRef: 'Chapitre 1 & Chapitre 6',
  },
  {
    id: 'repenser',
    title: 'Repenser sans cesse à certaines situations',
    description:
      'Rejouer des scènes contradictoires où la tendresse côtoyait le contrôle, et chercher un fil clair pour distinguer les faits de la confusion.',
    chapterRef: 'Chapitre 2 & Chapitre 3',
  },
  {
    id: 'confiance',
    title: 'Avoir du mal à retrouver confiance en soi',
    description:
      'Avoir mis de côté ses amitiés, son repos ou ses goûts, et ne plus savoir par quelle petite décision commencer pour reprendre sa place.',
    chapterRef: 'Chapitre 4 & Chapitre 10',
  },
];

export const FOUR_STEPS: StepPillar[] = [
  {
    id: 'comprendre',
    number: '01',
    title: 'COMPRENDRE',
    subtitle: 'Des faits avant des étiquettes',
    description:
      'Observer les schémas concrets sans poser de diagnostic : repérer quand l’attention devient contrainte, comprendre pourquoi partir peut être difficile et identifier ce qui a été mis de côté.',
    chapters: ['Chapitres 1 à 4', 'Pages 4 à 12'],
    accentTone: '#7A2945',
  },
  {
    id: 'distance',
    number: '02',
    title: 'PRENDRE DE LA DISTANCE',
    subtitle: 'Choisir ce qui te protège réellement',
    description:
      'Explorer une démarche facultative de 21 jours adaptable à ta réalité, formuler des limites courtes sans devoir convaincre et préparer un temps de pause si l’autre personne revient.',
    chapters: ['Chapitres 5 à 7', 'Pages 13 à 19'],
    accentTone: '#8C4359',
  },
  {
    id: 'reconstruire',
    number: '03',
    title: 'RECONSTRUIRE',
    subtitle: 'De petites décisions qui te ressemblent',
    description:
      'Réapprendre à croire son discernement par des choix du quotidien, alléger le brouillard mental et réinvestir à son rythme des liens sûrs et des projets personnels.',
    chapters: ['Chapitres 8 à 10', 'Pages 20 à 26'],
    accentTone: '#6F3B4A',
  },
  {
    id: 'proteger',
    number: '04',
    title: 'SE PROTÉGER',
    subtitle: 'Des repères, pas une armure',
    description:
      'Reconnaître les comportements observables qui dérangent comme les signes de respect, poser un engagement souple envers soi-même et garder des formulations concrètes à portée de main.',
    chapters: ['Chapitres 11 à 12 & Bonus', 'Pages 27 à 33'],
    accentTone: '#5A4542',
  },
];

export const CHAPTERS: ChapterInfo[] = [
  {
    number: 1,
    stepId: 'comprendre',
    stepLabel: '01 · Comprendre',
    title: 'Quand l’attention devient une contrainte',
    pageStart: 5,
    exerciseTitle: 'Exercice — Décrire sans conclure trop vite',
  },
  {
    number: 2,
    stepId: 'comprendre',
    stepLabel: '01 · Comprendre',
    title: 'Un questionnaire de réflexion, pas un diagnostic',
    pageStart: 7,
    exerciseTitle: 'Exercice — Une photographie de la situation',
  },
  {
    number: 3,
    stepId: 'comprendre',
    stepLabel: '01 · Comprendre',
    title: 'Pourquoi partir peut être difficile',
    pageStart: 9,
    exerciseTitle: 'Exercice — Les obstacles réels',
  },
  {
    number: 4,
    stepId: 'comprendre',
    stepLabel: '01 · Comprendre',
    title: 'Ce que tu as peut-être mis de côté',
    pageStart: 11,
    exerciseTitle: 'Exercice — La carte de ce qui compte',
  },
  {
    number: 5,
    stepId: 'distance',
    stepLabel: '02 · Prendre de la distance',
    title: 'Une démarche de 21 jours, adaptable',
    pageStart: 14,
    exerciseTitle: 'Exercice — Mon plan adaptable',
  },
  {
    number: 6,
    stepId: 'distance',
    stepLabel: '02 · Prendre de la distance',
    title: 'Poser une limite sans devoir convaincre',
    pageStart: 16,
    exerciseTitle: 'Exercice — Une phrase à moi',
  },
  {
    number: 7,
    stepId: 'distance',
    stepLabel: '02 · Prendre de la distance',
    title: 'Si l’autre personne revient',
    pageStart: 18,
    exerciseTitle: 'Exercice — Mon temps de pause',
  },
  {
    number: 8,
    stepId: 'reconstruire',
    stepLabel: '03 · Reconstruire',
    title: 'Réapprendre à croire ton jugement',
    pageStart: 21,
    exerciseTitle: 'Exercice — Trois décisions ordinaires',
  },
  {
    number: 9,
    stepId: 'reconstruire',
    stepLabel: '03 · Reconstruire',
    title: 'Retrouver un peu de clarté',
    pageStart: 23,
    exerciseTitle: 'Exercice — Ce qui m’aide vraiment',
  },
  {
    number: 10,
    stepId: 'reconstruire',
    stepLabel: '03 · Reconstruire',
    title: 'Réinvestir tes liens et tes projets',
    pageStart: 25,
    exerciseTitle: 'Exercice — Une semaine possible',
  },
  {
    number: 11,
    stepId: 'proteger',
    stepLabel: '04 · Se protéger',
    title: 'Reconnaître les comportements qui te dérangent',
    pageStart: 28,
    exerciseTitle: 'Exercice — Mes repères personnels',
  },
  {
    number: 12,
    stepId: 'proteger',
    stepLabel: '04 · Se protéger',
    title: 'Un engagement souple envers toi-même',
    pageStart: 30,
    exerciseTitle: 'Exercice — Ma déclaration provisoire',
  },
];

export const GUIDE_FEATURES = [
  {
    title: '66 pages structurées avec clarté',
    detail:
      'Une mise en page aérée, pensée pour être lue calmement sur téléphone, tablette ou ordinateur, quelques pages à la fois.',
    meta: 'Format PDF · Lecture mobile',
  },
  {
    title: '12 chapitres et 12 exercices guidés',
    detail:
      'Chaque chapitre associe un éclairage concret, une section « Pour aller plus loin » et un exercice pratique sans jugement.',
    meta: 'Pages 5 à 31',
  },
  {
    title: 'Démarche facultative de 21 jours',
    detail:
      'Un cadre modulable en trois périodes pour observer les canaux de contact, préparer des alternatives et protéger ta sécurité.',
    meta: 'Chapitre 5 · Sans obligation',
  },
  {
    title: 'Journal de réflexion de 30 jours',
    detail:
      'Trente pages dédiées avec des questions d’observation quotidiennes à suivre dans l’ordre ou librement, sans pression.',
    meta: 'Pages 34 à 64',
  },
  {
    title: 'Formulations pratiques pour tes limites',
    detail:
      'Des phrases courtes et neutres à adapter pour poser un cadre sans avoir à te justifier interminablement.',
    meta: 'Chapitre 6 & Bonus p. 32',
  },
  {
    title: 'Checklist de retour aux faits',
    detail:
      'Un outil concret pour ralentir lorsqu’un doute ou une envie de reprendre contact survient, et revenir aux faits observables.',
    meta: 'Bonus · Page 32',
  },
];

// Curated authentic pages rendered directly from the real PDF
export const PREVIEW_PAGES: PreviewPageItem[] = [
  {
    pageNumber: 1,
    label: 'Couverture',
    category: 'Page 1 sur 66',
    description: 'Couverture officielle de « Ce n’était pas de l’amour, c’était du contrôle ».',
  },
  {
    pageNumber: 2,
    label: 'Avant de commencer',
    category: 'Page 2 sur 66',
    description: 'Introduction, cadre non clinique et priorités de sécurité.',
  },
  {
    pageNumber: 4,
    label: '01 · Comprendre',
    category: 'Page 4 sur 66',
    description: 'Ouverture de la première étape : des faits avant des étiquettes.',
  },
  {
    pageNumber: 5,
    label: 'Chapitre 1',
    category: 'Page 5 sur 66',
    description: 'Quand l’attention devient une contrainte : repérer les schémas.',
  },
  {
    pageNumber: 13,
    label: '02 · Distance',
    category: 'Page 13 sur 66',
    description: 'Ouverture de la deuxième étape : choisir ce qui te protège réellement.',
  },
  {
    pageNumber: 14,
    label: 'Démarche 21 jours',
    category: 'Page 14 sur 66',
    description: 'Chapitre 5 : un cadre adaptable, jamais une épreuve ni une règle rigide.',
  },
  {
    pageNumber: 16,
    label: 'Poser une limite',
    category: 'Page 16 sur 66',
    description: 'Chapitre 6 : poser une limite courte sans devoir convaincre.',
  },
  {
    pageNumber: 32,
    label: 'Bonus & Formulations',
    category: 'Page 32 sur 66',
    description: 'Checklist de retour aux faits et formulations possibles à adapter.',
  },
  {
    pageNumber: 34,
    label: 'Parcours 30 jours',
    category: 'Page 34 sur 66',
    description: 'Présentation du journal facultatif : observer sans se mesurer.',
  },
  {
    pageNumber: 35,
    label: 'Journal · Jour 01',
    category: 'Page 35 sur 66',
    description: 'Première fiche du journal de bord : une invitation, pas une épreuve.',
  },
];

export const JOURNAL_PHASES: JournalPhase[] = [
  {
    id: 'phase-1',
    daysLabel: 'Jours 01 à 07',
    title: 'Comprendre',
    sampleDay: 'Jour 01',
    samplePage: 35,
    samplePrompt: 'Quelle situation aimerais-tu comprendre avec plus de douceur ?',
    followUpOne: 'Une chose dont j’ai besoin aujourd’hui',
    followUpTwo: 'Un appui possible / une petite décision',
    note: 'Les sept premiers jours accompagnent la mise en mots des faits sans jugement.',
  },
  {
    id: 'phase-2',
    daysLabel: 'Jours 08 à 15',
    title: 'Prendre de la distance',
    sampleDay: 'Jour 09',
    samplePage: 43,
    samplePrompt: 'Quelle limite serait possible et sûre pour toi ?',
    followUpOne: 'Une chose dont j’ai besoin aujourd’hui',
    followUpTwo: 'Un appui possible / une petite décision',
    note: 'Observer les canaux de contact qui pèsent et identifier des appuis concrets.',
  },
  {
    id: 'phase-3',
    daysLabel: 'Jours 16 à 25',
    title: 'Reconstruire',
    sampleDay: 'Jour 16',
    samplePage: 50,
    samplePrompt: 'Quelle petite décision as-tu prise pour toi ?',
    followUpOne: 'Une chose dont j’ai besoin aujourd’hui',
    followUpTwo: 'Un appui possible / une petite décision',
    note: 'Retrouver l’élan des choix ordinaires, du repos et des liens qui apaisent.',
  },
  {
    id: 'phase-4',
    daysLabel: 'Jours 26 à 30',
    title: 'Se protéger',
    sampleDay: 'Jour 29',
    samplePage: 63,
    samplePrompt: 'Quelle phrase aimerais-tu te rappeler quand tu doutes ?',
    followUpOne: 'Une chose dont j’ai besoin aujourd’hui',
    followUpTwo: 'Un appui possible / une petite décision',
    note: 'Consolider tes repères personnels et garder ce qui t’aide vraiment.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'format',
    question: 'Quel est le format du guide ?',
    answer:
      'Le guide est un ebook numérique au format PDF haute lisibilité, pensé dès sa conception pour une lecture confortable sur smartphone, tablette ou ordinateur. Tu peux aussi imprimer uniquement les fiches d’exercices ou les pages du journal qui t’intéressent.',
  },
  {
    id: 'pages',
    question: 'Combien de pages contient-il ?',
    answer:
      'L’ouvrage complet compte 66 pages : une introduction sur la sécurité et l’usage du guide, 12 chapitres répartis en 4 grandes étapes avec leurs exercices, une section bonus d’outils et de formulations, ainsi qu’un journal de réflexion de 30 jours.',
  },
  {
    id: 'reception',
    question: 'Comment recevoir le PDF après paiement ?',
    answer:
      'Une fois le règlement validé sur la plateforme choisie (Payhip ou Chariow), l’accès au téléchargement du fichier PDF est délivré directement via la page de confirmation et par e-mail de reçu envoyé à l’adresse indiquée lors de la commande.',
  },
  {
    id: 'parcours-21',
    question: 'Le parcours de 21 jours est-il obligatoire ?',
    answer:
      'Non. Comme le précise le chapitre 5, la démarche de 21 jours est entièrement facultative et adaptable. Ce n’est ni un test de volonté, ni une durée universelle, ni une règle rigide : tu es libre de la suivre, de l’ajuster ou de la laisser de côté selon ta situation et ta sécurité.',
  },
  {
    id: 'accompagnement',
    question: 'Le guide remplace-t-il un accompagnement professionnel ?',
    answer:
      'Non. « Ce n’était pas de l’amour, c’était du contrôle » est un guide d’information et de réflexion personnelle. Il ne pose aucun diagnostic et ne remplace en aucun cas un accompagnement psychologique, médical, juridique ou une aide d’urgence. En cas de danger immédiat, contacte les services compétents ou les urgences de ton pays.',
  },
];
