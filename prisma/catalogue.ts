/**
 * The range: one wall-hung design in four finishes, made to measure.
 *
 * `basePrice: 0` means "priced by size" and `sizes: []` means "any size". While
 * either is unset the site takes the request on WhatsApp. Set a real price (EGP)
 * and at least one size here, run `npm run db:seed`, and the cart opens by itself.
 */
export type CatalogueProduct = {
  slug: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  basePrice: number;
  finish: { key: string; label: string; labelAr: string; swatch: string };
  images: Array<{ url: string; alt: string; elevation?: boolean }>;
  sizes: Array<{ label: string; cm: number; priceDelta: number }>;
};

export const SHARED = {
  collection: "Wall-hung vanity",
  collectionAr: "وحدة حمام معلّقة",
  type: "vanity",
  materials:
    "Prodium, with a lifetime warranty on the material against water.",
  materialsAr: "بروديوم، وعليه ضمان مدى الحياة على الخامة ضد المية.",
  installation:
    "Send the width, the depth, the height of the drain and a photo of the wall. We agree delivery and installation with you before you confirm.",
  installationAr:
    "ابعت العرض والعمق وارتفاع الصرف وصورة للحيطة. التوصيل والتركيب بنتفق عليهم معاك قبل ما تأكد الطلب.",
  warranty:
    "Lifetime on the material against water, and 5 years on screws and fixings. Ask for the terms in writing with your order.",
  warrantyAr:
    "مدى الحياة على الخامة ضد المية، و٥ سنين على المسامير والتعليقات. واطلب الشروط مكتوبة مع الطلب.",
  specs: [
    { label: "Size", labelAr: "المقاس", value: "Made to measure", valueAr: "تفصيل على مقاسك" },
    { label: "Drawers", labelAr: "الأدراج", value: "Two, handleless", valueAr: "درجين من غير مقابض" },
    { label: "Basin", labelAr: "الحوض", value: "White, integrated", valueAr: "أبيض مدمج" },
    { label: "Mounting", labelAr: "التثبيت", value: "Wall-hung", valueAr: "معلّقة على الحيطة" },
    { label: "Material", labelAr: "الخامة", value: "Prodium", valueAr: "بروديوم" },
  ],
};

const BODY =
  "Two wide drawers with plain fronts and no handles, a white integrated basin, and a clear floor underneath. Made to the size of your space.";
const BODY_AR =
  "درجين واسعين بواجهة سادة من غير مقابض، وحوض أبيض مدمج، والأرض تحتها فاضية. وبتتفصّل على مقاس مكانك.";

export const catalogue: CatalogueProduct[] = [
  {
    slug: "sage-green",
    name: "Sage green vanity",
    nameAr: "وحدة أخضر زيتي",
    tagline: "A calm green that gives the room its character.",
    taglineAr: "أخضر هادي بيدي المكان شخصية.",
    description: BODY,
    descriptionAr: BODY_AR,
    basePrice: 0,
    finish: { key: "sage", label: "Sage green", labelAr: "أخضر زيتي", swatch: "#8f9572" },
    images: [
      { url: "/products/glara-sage-room.webp", alt: "Sage green wall-hung vanity under a round lit mirror" },
      { url: "/products/glara-sage-tiles.webp", alt: "Sage green vanity against small cream tiles" },
      { url: "/products/glara-sage-cut.webp", alt: "Sage green vanity, front view", elevation: true },
    ],
    sizes: [],
  },
  {
    slug: "light-oak",
    name: "Light oak vanity",
    nameAr: "وحدة خشب فاتح",
    tagline: "Warms up plain, cool tiles.",
    taglineAr: "بيدفّي السيراميك السادة والبارد.",
    description: BODY,
    descriptionAr: BODY_AR,
    basePrice: 0,
    finish: { key: "oak", label: "Light oak", labelAr: "خشب فاتح", swatch: "#d9b07c" },
    images: [
      { url: "/products/glara-oak-room.webp", alt: "Light oak wall-hung vanity under a round lit mirror" },
      { url: "/products/glara-oak-narrow.webp", alt: "Narrow light oak vanity between two walls" },
      { url: "/products/glara-oak-plants.webp", alt: "Light oak vanity with plants beside it" },
      { url: "/products/glara-oak-cut.webp", alt: "Light oak vanity, front view", elevation: true },
    ],
    sizes: [],
  },
  {
    slug: "walnut",
    name: "Walnut vanity",
    nameAr: "وحدة خشب جوزي",
    tagline: "Dark wood that draws the eye.",
    taglineAr: "خشب غامق بيشد العين للوحدة.",
    description: BODY,
    descriptionAr: BODY_AR,
    basePrice: 0,
    finish: { key: "walnut", label: "Walnut", labelAr: "خشب جوزي", swatch: "#5a3422" },
    images: [
      { url: "/products/glara-walnut-room.webp", alt: "Walnut wall-hung vanity under a round lit mirror" },
      { url: "/products/glara-walnut-drawer.webp", alt: "Walnut vanity with the top drawer open" },
      { url: "/products/glara-walnut-double.webp", alt: "Wide walnut vanity with two basins, wall to wall" },
      { url: "/products/glara-walnut-cut.webp", alt: "Walnut vanity, front view", elevation: true },
    ],
    sizes: [],
  },
  {
    slug: "gloss-white",
    name: "Gloss white vanity",
    nameAr: "وحدة أبيض لامع",
    tagline: "Quiet, so the tiles do the talking.",
    taglineAr: "هادي، والسيراميك هو اللي هيبان.",
    description: BODY,
    descriptionAr: BODY_AR,
    basePrice: 0,
    finish: { key: "white", label: "Gloss white", labelAr: "أبيض لامع", swatch: "#f3f2ef" },
    images: [
      { url: "/products/glara-white-room.webp", alt: "Gloss white wall-hung vanity under a round lit mirror" },
      { url: "/products/glara-white-dark-tiles.webp", alt: "Gloss white vanity against dark grey tiles" },
      { url: "/products/glara-white-small.webp", alt: "Gloss white vanity in a small bathroom" },
      { url: "/products/glara-white-cut.webp", alt: "Gloss white vanity, front view", elevation: true },
    ],
    sizes: [],
  },
];
