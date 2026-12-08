import { asset } from '@/lib/asset'

export type Category = 'scarves' | 'cardigans' | 'home'

export type ProductImage = {
  src: string
  /** Alt text per language. */
  alt: { ar: string; en: string }
  /** 'flat' is the burgundy studio shot used on the card, 'mannequin' the worn shot. */
  kind: 'flat' | 'mannequin'
}

export type Product = {
  id: string
  name: string
  category: Category
  price: number
  oldPrice?: number
  /** Transparent cut-out used by the hero rail. Absent for home pieces, which never hang. */
  cutout?: string
  /** Short brand line shown in the product modal. */
  blurb: { ar: string; en: string }
  images: ProductImage[]
}

/**
 * The order here is the order on the site. Prices are in EGP.
 * Flat studio shots keep their burgundy background on the cards;
 * `cutout` is the keyed-out version for the rail only.
 */
export const products: Product[] = [
  {
    id: 'odd',
    name: 'The Oddly Knitted Cardigan',
    category: 'cardigans',
    price: 949,
    oldPrice: 1299,
    cutout: asset('/images/cutouts/odd.png'),
    blurb: {
      ar: 'كارديجان جراني سكوير متعمول بالإيد، كل مربع فيه لونه وحكايته.',
      en: 'A granny-square cardigan worked by hand, every square with its own colour and its own story.',
    },
    images: [
      {
        src: asset('/images/products/odd-flat.jpg'),
        alt: { ar: 'كارديجان جراني سكوير عنابي مفرود على خلفية عنابي', en: 'Burgundy granny-square cardigan laid flat on a burgundy backdrop' },
        kind: 'flat',
      },
      {
        src: asset('/images/products/odd-mannequin.jpg'),
        alt: { ar: 'كارديجان جراني سكوير عنابي على المانيكان', en: 'The burgundy granny-square cardigan worn on a mannequin' },
        kind: 'mannequin',
      },
    ],
  },
  {
    id: 'marigold',
    name: 'Marigold',
    category: 'cardigans',
    price: 999,
    oldPrice: 1299,
    cutout: asset('/images/cutouts/marigold.png'),
    blurb: {
      ar: 'كارديجان كريمي بمربعات جراني سكوير برتقالي وبنفسجي، مربوط من الوسط.',
      en: 'A cream cardigan with orange and violet granny squares, tied at the waist.',
    },
    images: [
      {
        src: asset('/images/products/marigold-flat.jpg'),
        alt: { ar: 'كارديجان مارِيجولد كريمي مفرود على خلفية عنابي', en: 'The cream Marigold cardigan laid flat on a burgundy backdrop' },
        kind: 'flat',
      },
      {
        src: asset('/images/products/marigold-mannequin.jpg'),
        alt: { ar: 'كارديجان مارِيجولد على المانيكان', en: 'The Marigold cardigan worn on a mannequin' },
        kind: 'mannequin',
      },
    ],
  },
  {
    id: 'shadow',
    name: 'Shadow',
    category: 'scarves',
    price: 449,
    oldPrice: 599,
    cutout: asset('/images/cutouts/shadow.png'),
    blurb: {
      ar: 'وشاح رمادي مقلوب بحواف مضلعة وشرابة على الطرفين.',
      en: 'A grey ribbed scarf with a soft fringe on both ends.',
    },
    images: [
      {
        src: asset('/images/products/shadow-flat.jpg'),
        alt: { ar: 'وشاح رمادي ملفوف على خلفية عنابي', en: 'A grey scarf, coiled, on a burgundy backdrop' },
        kind: 'flat',
      },
      {
        src: asset('/images/products/shadow-mannequin.jpg'),
        alt: { ar: 'وشاح شادو الرمادي على المانيكان', en: 'The Shadow scarf worn on a mannequin' },
        kind: 'mannequin',
      },
    ],
  },
  {
    id: 'rouge',
    name: 'Rouge',
    category: 'scarves',
    price: 449,
    oldPrice: 599,
    cutout: asset('/images/cutouts/rouge.png'),
    blurb: {
      ar: 'وشاح عنابي بنقشة كروشيه وشرابة، دافي وخفيف في نفس الوقت.',
      en: 'A burgundy crochet scarf with a fringed edge, warm and light at once.',
    },
    images: [
      {
        src: asset('/images/products/rouge-flat.jpg'),
        alt: { ar: 'وشاح عنابي كروشيه ملفوف على خلفية عنابي', en: 'A burgundy crochet scarf, coiled, on a burgundy backdrop' },
        kind: 'flat',
      },
      {
        src: asset('/images/products/rouge-mannequin.jpg'),
        alt: { ar: 'وشاح روج العنابي على المانيكان', en: 'The Rouge scarf worn on a mannequin' },
        kind: 'mannequin',
      },
    ],
  },
  {
    id: 'flory',
    name: 'Flory',
    category: 'home',
    price: 249,
    blurb: {
      ar: 'قطعة للبيت — سجادة كروشيه دايرية بحواف ورد، بتقعد على الترابيزة أو جنب السرير.',
      en: 'A home piece — a round crochet mat with rose edges, for a table or the side of a bed.',
    },
    images: [
      {
        src: asset('/images/products/flory.jpg'),
        alt: { ar: 'سجادة كروشيه دايرية كريمي بحواف ورد على رخام', en: 'A round cream crochet mat with rose edges on a marble surface' },
        kind: 'flat',
      },
    ],
  },
]

export const productById = (id: string) => products.find((p) => p.id === id)
