import type { AllergenDef, Lang } from './types';

/**
 * The 14 allergens the EU requires on labels (Regulation 1169/2011, Annex II).
 * They are exactly the allergen tags Open Food Facts uses. An allergen counts as found when its
 * `offTag` is present OR a keyword appears in the ingredient text. Both always run, because crowdsourced
 * tags are often incomplete and a missed allergen is worse than an extra warning. The `exclude`
 * phrases keep that text search from flagging look-alikes such as cocoa butter.
 * Keywords are normalized (lowercase, no diacritics, đ written as d) and cover common Croatian word forms.
 */
export const ALLERGENS: AllergenDef[] = [
  {
    id: 'gluten',
    offTag: 'en:gluten',
    name: { en: 'Gluten (cereals)', hr: 'Gluten (žitarice)' },
    stems: [
      'gluten', 'wheat', 'barley', 'rye', 'oat', 'spelt', 'kamut', 'semolina', 'durum', 'couscous', 'bulgur',
      'psenic', 'jecm', 'jecam', 'razen', 'zob', 'pirov', 'pirn', 'krupic', 'sladn',
    ],
    words: ['malt', 'raz', 'razi', 'pir', 'pira', 'pirom', 'griz', 'slad'],
    exclude: [],
  },
  {
    id: 'crustaceans',
    offTag: 'en:crustaceans',
    name: { en: 'Crustaceans', hr: 'Rakovi' },
    stems: [
      'crustacean', 'shrimp', 'prawn', 'crab', 'lobster', 'crayfish', 'langoustine',
      'rakov', 'racic', 'kozic', 'skamp', 'jastog',
    ],
    words: ['rak', 'raka', 'hlap', 'hlapa'],
    exclude: [],
  },
  {
    id: 'eggs',
    offTag: 'en:eggs',
    name: { en: 'Eggs', hr: 'Jaja' },
    stems: ['egg', 'ovalbumin', 'lysozyme', 'mayonnaise', 'jaj', 'bjelanj', 'zumanj', 'majonez', 'lizozim'],
    words: ['e1105'],
    exclude: ['eggplant'],
  },
  {
    id: 'fish',
    offTag: 'en:fish',
    name: { en: 'Fish', hr: 'Riba' },
    stems: [
      'fish', 'anchov', 'salmon', 'sardin', 'mackerel', 'tuna', 'pollock', 'haddock',
      'riblj', 'tunj', 'losos', 'bakalar', 'srdel', 'incun', 'skus', 'oslic',
    ],
    words: ['cod', 'riba', 'ribe', 'ribu', 'ribi', 'ribom', 'ribama'],
    exclude: [],
  },
  {
    id: 'peanuts',
    offTag: 'en:peanuts',
    name: { en: 'Peanuts', hr: 'Kikiriki' },
    stems: ['peanut', 'groundnut', 'arachis', 'kikirik'],
    words: [],
    exclude: [],
  },
  {
    id: 'soybeans',
    offTag: 'en:soybeans',
    name: { en: 'Soy', hr: 'Soja' },
    stems: ['soy', 'soja', 'soje', 'soji', 'sojin', 'edamame', 'tofu'],
    words: [],
    exclude: [],
  },
  {
    id: 'milk',
    offTag: 'en:milk',
    name: { en: 'Milk', hr: 'Mlijeko' },
    stems: [
      'milk', 'lactos', 'whey', 'casein', 'butter', 'cheese', 'yogurt', 'yoghurt', 'ghee', 'lactalbumin',
      'lactoglobulin', 'mlijek', 'mlijec', 'laktoz', 'sirutk', 'kazein', 'maslac', 'vrhnj', 'jogurt', 'kefir',
      'skut', 'mlacenic', 'kajmak', 'pavlak', 'sirn',
    ],
    words: ['cream', 'creme', 'curd', 'sir', 'sira', 'siru', 'sirom', 'sireva'],
    exclude: [
      'coconut milk', 'almond milk', 'oat milk', 'soy milk', 'soya milk', 'rice milk',
      'cocoa butter', 'shea butter', 'peanut butter', 'nut butter', 'butternut', 'buttercup',
      'cream of tartar', 'lactic acid',
      'kokos mlijek', 'kokosov mlijek', 'bademov mlijek', 'zoben mlijek', 'sojin mlijek', 'rizin mlijek',
      'kakao maslac', 'kakaov maslac', 'maslac od kikirik', 'kikiriki maslac', 'mlijecn kiselin',
    ],
  },
  {
    id: 'nuts',
    offTag: 'en:nuts',
    name: { en: 'Tree nuts', hr: 'Orašasti plodovi' },
    stems: [
      'almond', 'hazelnut', 'walnut', 'cashew', 'pecan', 'pistachio', 'macadamia', 'brazil nut',
      'badem', 'ljesnja', 'lijesnja', 'oras', 'oraha', 'pistac', 'makadamij', 'pekan',
    ],
    words: ['nut', 'nuts', 'orah'],
    exclude: ['muskatn orascic', 'kokos orah', 'kokos oras'],
  },
  {
    id: 'celery',
    offTag: 'en:celery',
    name: { en: 'Celery', hr: 'Celer' },
    stems: ['celery', 'celeriac', 'celer'],
    words: [],
    exclude: [],
  },
  {
    id: 'mustard',
    offTag: 'en:mustard',
    name: { en: 'Mustard', hr: 'Gorušica (senf)' },
    stems: ['mustard', 'senf', 'gorusic'],
    words: [],
    exclude: [],
  },
  {
    id: 'sesame',
    offTag: 'en:sesame-seeds',
    name: { en: 'Sesame', hr: 'Sezam' },
    stems: ['sesame', 'tahini', 'tahina', 'sezam', 'tahin'],
    words: [],
    exclude: [],
  },
  {
    id: 'sulphites',
    offTag: 'en:sulphur-dioxide-and-sulphites',
    name: { en: 'Sulphites', hr: 'Sulfiti' },
    stems: [
      'sulphite', 'sulfite', 'sulphur dioxid', 'sulfur dioxid', 'metabisulph', 'metabisulf', 'bisulph', 'bisulf',
      'sulfit', 'disulfit', 'sumporn dioksid', 'sumporov dioksid',
    ],
    words: ['e220', 'e221', 'e222', 'e223', 'e224', 'e225', 'e226', 'e227', 'e228'],
    exclude: [],
  },
  {
    id: 'lupin',
    offTag: 'en:lupin',
    name: { en: 'Lupin', hr: 'Lupina' },
    stems: ['lupin', 'vucj bob'],
    words: [],
    exclude: [],
  },
  {
    id: 'molluscs',
    offTag: 'en:molluscs',
    name: { en: 'Molluscs', hr: 'Mekušci' },
    stems: [
      'mollus', 'squid', 'octopus', 'mussel', 'oyster', 'clam', 'scallop', 'snail', 'cuttlefish', 'calamar',
      'mekus', 'lignj', 'hobotnic', 'dagnj', 'kamenic', 'skoljk', 'puzev', 'sipin',
    ],
    words: ['puz', 'sipa', 'sipe', 'sipu'],
    exclude: [],
  },
];

const byId = new Map(ALLERGENS.map((a) => [a.id, a]));
const byTag = new Map(ALLERGENS.map((a) => [a.offTag, a]));

export function allergenById(id: string): AllergenDef | undefined {
  return byId.get(id);
}

/** Readable label for any Open Food Facts allergen tag, translated when it is one of the 14. */
export function tagLabel(tag: string, lang: Lang): string {
  const known = byTag.get(tag);
  if (known) return known.name[lang];
  const bare = tag.includes(':') ? tag.slice(tag.indexOf(':') + 1) : tag;
  return bare.replace(/-/g, ' ');
}
