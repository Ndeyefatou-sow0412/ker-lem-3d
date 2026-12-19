import type {
  ProductCatalogItem,
  ResponsiveAnchors,
  ResponsiveImageSet,
  SceneId,
} from '../types/kerLem';

/**
 * Registre centralisé des ressources — Kër Lem : La maison du quotidien.
 */
export const BRAND_IDENTITY = {
  name: 'Kër Lem',
  subtitle: 'La maison du quotidien',
  tagline: 'Le miel comme il devrait être.',
  origin: 'Tambacounda, Sénégal',
  promise:
    'Le miel pur de Tambacounda qui fait entrer la chaleur du vivant dans la maison du quotidien.',
  /** À personnaliser par la marque (format international sans signe '+'). */
  whatsappNumber: '221770000000',
  whatsappDisplay: 'WhatsApp direct',
  instagramHandle: '@kerlem.sn',
  email: 'contact@kerlem.sn',
  /** Emplacement optionnel réservé à un modèle GLB/GLTF validé (désactivé pour garder le rendu procédural). */
  customGlbModelUrl: undefined as string | undefined,
};

export const OFFICIAL_LOGO_URL = '/assets/aistudio/Fichier_7-100_645ee1d1.jpg';
export const BRAND_IDENTITY_SHEET_URL = '/assets/aistudio/Fichier_61000_3d341eba.jpg';
export const PRODUCT_TURNAROUND_URL =
  '/assets/aistudio/Vues_du_pot_de_miel_K_r_Lem_bce33952.png';
export const STORYBOARD_REF_URL =
  '/assets/aistudio/image.png_31e7c753_7c9f0857.jpg';

export const SCENE_IMAGES: Record<SceneId, ResponsiveImageSet> = {
  hero: {
    desktop: '/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg',
    tablet: '/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg',
    mobile: '/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg',
    alt: 'Coulée dorée de miel pur Kër Lem tombant d’une cuillère en bois',
    objectPosition: {
      desktop: '50% 42%',
      tablet: '50% 42%',
      mobile: '50% 38%',
    },
  },
  woman: {
    desktop: '/assets/aistudio/Adapting_image_for_desktop_format_e3140d79_7c12f6b3.jpg',
    tablet: '/assets/aistudio/Woman_pouring_honey_on_toast_a94c29e8_4c5a98e2.jpg',
    mobile: '/assets/aistudio/Woman_pouring_honey_on_toast_a94c29e8_4c5a98e2.jpg',
    alt: 'Jeune femme versant un filet de miel pur sur une salade fraîche à table',
    objectPosition: {
      desktop: '50% 38%',
      tablet: '50% 24%',
      mobile: '50% 22%',
    },
  },
  athlete: {
    desktop: '/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg',
    tablet: '/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg',
    mobile: '/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg',
    alt: 'Jeune sportif africain souriant après l’entraînement devant son bol au miel Kër Lem',
    objectPosition: {
      desktop: '50% 30%',
      tablet: '52% 28%',
      mobile: '54% 24%',
    },
  },
  family: {
    desktop: '/assets/aistudio/Adapt_image_for_desktop_format_443778f4_6b646a6a.jpg',
    tablet: '/assets/aistudio/Mother_and_daughter_baking_711ac164_7bb95ede.jpg',
    mobile: '/assets/aistudio/Mother_and_daughter_baking_711ac164_7bb95ede.jpg',
    alt: 'Mère et fille cuisinant ensemble dans une cuisine lumineuse avec le pot Kër Lem',
    objectPosition: {
      desktop: '50% 28%',
      tablet: '50% 22%',
      mobile: '50% 22%',
    },
  },
  explosion: {
    desktop: '/assets/aistudio/Adapte_et_optimise_l_image_fe54ce30_9c286013.jpg',
    tablet: '/assets/aistudio/K_r_Lem_honey_product_photography_289396d7_c08054ad.jpg',
    mobile: '/assets/aistudio/K_r_Lem_honey_product_photography_289396d7_c08054ad.jpg',
    alt: 'Vague dorée de miel pur en mouvement autour du pot Kër Lem intact',
    objectPosition: {
      desktop: '56% 50%',
      tablet: '50% 48%',
      mobile: '50% 45%',
    },
  },
  natural: {
    desktop: '/assets/aistudio/Adapt_image_for_desktop_format_d0a2be55_daf62ceb.jpg',
    tablet: '/assets/aistudio/Creating_gourmet_honey_packshot_06e38956_a8fca62e.jpg',
    mobile: '/assets/aistudio/Creating_gourmet_honey_packshot_06e38956_a8fca62e.jpg',
    alt: 'Pot ouvert Kër Lem avec couvercle en bois et coulée de miel doré sur une cuillère',
    objectPosition: {
      desktop: '50% 46%',
      tablet: '50% 42%',
      mobile: '50% 38%',
    },
  },
  welcome: {
    desktop: '/assets/aistudio/Optimize_image_for_desktop_format_6ecbd21c_18c29449.jpg',
    tablet: '/assets/aistudio/Cr_er_une_photographie_publicita__a3098d49_06249f70.jpg',
    mobile: '/assets/aistudio/Cr_er_une_photographie_publicita__a3098d49_06249f70.jpg',
    alt: 'Pot Kër Lem 500 g sur une table en bois avec yaourt au miel, pain artisanal et cuillère',
    objectPosition: {
      desktop: '50% 52%',
      tablet: '50% 48%',
      mobile: '50% 46%',
    },
  },
};

export const SECONDARY_MEDIA = {
  macroFlowing: '/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg',
  tastingRitual: '/assets/aistudio/Honey_pot_tasting_ritual_5c7e1ee7_adc29046.jpg',
  floatingEditorial:
    '/assets/aistudio/Cr_er_photographie_publicitaire___c4dc09e5_2K_22a96a8c.jpg',
  familyCake: '/assets/aistudio/Woman_and_children_baking_cake_f09b592b_c45e052f.jpg',
};

/**
 * Points d'ancrage calibrés sur l'emplacement exact du pot dans chaque photographie réelle.
 */
export const PHOTO_JAR_ANCHORS: Record<Exclude<SceneId, 'hero'>, ResponsiveAnchors> = {
  woman: {
    desktop: { xPct: 0.452, yPct: 0.85, heightPct: 0.19, rotY: 0.06, rotZ: 0 },
    tablet: { xPct: 0.515, yPct: 0.84, heightPct: 0.19, rotY: 0.05, rotZ: 0 },
    mobile: { xPct: 0.515, yPct: 0.84, heightPct: 0.19, rotY: 0.05, rotZ: 0 },
  },
  athlete: {
    desktop: { xPct: 0.805, yPct: 0.71, heightPct: 0.53, rotY: -0.14, rotZ: 0 },
    tablet: { xPct: 0.805, yPct: 0.71, heightPct: 0.52, rotY: -0.14, rotZ: 0 },
    mobile: { xPct: 0.8, yPct: 0.71, heightPct: 0.5, rotY: -0.12, rotZ: 0 },
  },
  family: {
    desktop: { xPct: 0.587, yPct: 0.835, heightPct: 0.215, rotY: 0.05, rotZ: 0 },
    tablet: { xPct: 0.675, yPct: 0.785, heightPct: 0.19, rotY: 0.05, rotZ: 0 },
    mobile: { xPct: 0.675, yPct: 0.785, heightPct: 0.19, rotY: 0.05, rotZ: 0 },
  },
  explosion: {
    desktop: { xPct: 0.689, yPct: 0.538, heightPct: 0.615, rotY: -0.08, rotZ: 0 },
    tablet: { xPct: 0.5, yPct: 0.54, heightPct: 0.46, rotY: -0.05, rotZ: 0 },
    mobile: { xPct: 0.5, yPct: 0.52, heightPct: 0.42, rotY: -0.05, rotZ: 0 },
  },
  natural: {
    desktop: { xPct: 0.5, yPct: 0.65, heightPct: 0.48, rotY: 0.04, rotZ: 0 },
    tablet: { xPct: 0.5, yPct: 0.64, heightPct: 0.44, rotY: 0.04, rotZ: 0 },
    mobile: { xPct: 0.5, yPct: 0.62, heightPct: 0.4, rotY: 0.04, rotZ: 0 },
  },
  welcome: {
    desktop: { xPct: 0.41, yPct: 0.58, heightPct: 0.425, rotY: 0.02, rotZ: 0 },
    tablet: { xPct: 0.46, yPct: 0.58, heightPct: 0.38, rotY: 0.02, rotZ: 0 },
    mobile: { xPct: 0.46, yPct: 0.56, heightPct: 0.36, rotY: 0.02, rotZ: 0 },
  },
};

export const SCENE_META: Array<{ id: SceneId; index: string; label: string; dark?: boolean }> = [
  { id: 'hero', index: '01', label: 'Accueil' },
  { id: 'woman', index: '02', label: 'Le rituel' },
  { id: 'athlete', index: '03', label: 'L’énergie' },
  { id: 'family', index: '04', label: 'Le partage' },
  { id: 'explosion', index: '05', label: 'L’éclat', dark: true },
  { id: 'natural', index: '06', label: 'La richesse' },
  { id: 'welcome', index: '07', label: 'Bienvenue' },
];

export const PRODUCTS: ProductCatalogItem[] = [
  {
    id: 'miel-pur-500g',
    name: 'Miel Pur — Pot en verre',
    format: '500 g',
    description:
      'Le pot emblématique Kër Lem, avec son couvercle en bois tourné et son bandeau de fermeture.',
    image: SCENE_IMAGES.welcome.desktop,
    details: ['100 % naturel', 'Non chauffé', 'Origine Tambacounda'],
  },
  {
    id: 'rituel-degustation',
    name: 'Format dégustation et table',
    format: 'Format quotidien',
    description:
      'Idéal pour accompagner les petits-déjeuners, salades et pauses sucrées du quotidien.',
    image: SECONDARY_MEDIA.tastingRitual,
    details: ['Sans additifs', 'Sans sucre ajouté', 'Récolte locale'],
  },
  {
    id: 'attention-partage',
    name: 'Offrir la douceur Kër Lem',
    format: 'Sur commande',
    description:
      'Un pot authentique de Tambacounda à partager lors des repas de famille et occasions spéciales.',
    image: SCENE_IMAGES.natural.desktop,
    details: ['Pot en verre ambré', 'Couvercle en bois', 'Préparation soignée'],
  },
];

export const BRAND_COMMITMENTS = [
  {
    number: '01',
    title: 'Origine Tambacounda',
    text: 'Récolté avec soin par les apiculteurs locaux au cœur de la nature sénégalaise.',
  },
  {
    number: '02',
    title: 'Pureté respectée',
    text: 'Miel 100 % naturel, non chauffé, sans additifs et sans sucre ajouté.',
  },
  {
    number: '03',
    title: 'Conseils de conservation',
    text: 'À conserver dans un endroit frais et sec, à l’abri de la lumière et de la chaleur.',
  },
];

export const PRIORITY_PRELOAD_URLS: string[] = [
  OFFICIAL_LOGO_URL,
  SCENE_IMAGES.hero.desktop,
  SCENE_IMAGES.woman.desktop,
  SCENE_IMAGES.athlete.desktop,
  SCENE_IMAGES.family.desktop,
  SCENE_IMAGES.explosion.desktop,
  SCENE_IMAGES.natural.desktop,
  SCENE_IMAGES.welcome.desktop,
];

export function formatOptionalPrice(priceFcfa?: number): string {
  if (typeof priceFcfa === 'number') {
    return `${new Intl.NumberFormat('fr-FR').format(priceFcfa)} FCFA`;
  }
  return 'Tarif sur demande';
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
