import type { Locale } from "@/i18n/config";

type Copy = { title: string; description: string; pairs: string[] };

/** What sets each finish apart, by product slug: search copy and what it goes with. */
export const finishCopy: Record<string, Record<Locale, Copy>> = {
  "sage-green": {
    ar: {
      title: "وحدة حمام معلقة أخضر زيتي، بروديوم",
      description:
        "وحدة حمام معلقة لون أخضر زيتي من البروديوم (بورديوم)، درجين من غير مقابض وحوض أبيض مدمج، تفصيل على مقاسك. ضمان مدى الحياة على الخامة ضد المية.",
      pairs: [
        "الأخضر الهادي بيمشي مع الكريمي والبيج والدهبي المطفي والخشب الفاتح.",
        "ابعد عن لون تاني قوي جنبه. ولو قلقان من اللون، ابدأ بالوحدة بس وسيب الحيطان هادية.",
      ],
    },
    en: {
      title: "Sage green wall-hung bathroom vanity",
      description:
        "A sage green wall-hung vanity in Prodium: two handleless drawers, a white integrated basin, made to your size. Lifetime warranty on the material against water.",
      pairs: [
        "Soft green sits well with cream, beige, brushed gold and light wood.",
        "Keep other strong colours away from it. If you are unsure, start with the unit alone and leave the walls quiet.",
      ],
    },
  },
  "light-oak": {
    ar: {
      title: "وحدة حمام معلقة خشب فاتح، بروديوم",
      description:
        "وحدة حمام معلقة لون خشب فاتح من البروديوم (بورديوم)، درجين من غير مقابض وحوض أبيض مدمج، تفصيل على مقاسك. ضمان مدى الحياة على الخامة ضد المية.",
      pairs: [
        "الخشب الفاتح بيمشي مع البيج والزرع، وبيدفّي السيراميك السادة والبارد.",
        "النور الأبيض البارد بيبهّت الخشب، والنور الدافي بيبيّنه. شوف العينة في نور حمامك.",
      ],
    },
    en: {
      title: "Light oak wall-hung bathroom vanity",
      description:
        "A light oak wall-hung vanity in Prodium: two handleless drawers, a white integrated basin, made to your size. Lifetime warranty on the material against water.",
      pairs: [
        "Light oak goes with beige and plants, and warms up plain, cool tiles.",
        "Cold white light washes wood out and warm light brings it back. Look at the sample in your own bathroom's light.",
      ],
    },
  },
  walnut: {
    ar: {
      title: "وحدة حمام معلقة خشب جوزي غامق، بروديوم",
      description:
        "وحدة حمام معلقة لون خشب جوزي غامق من البروديوم (بورديوم)، درجين من غير مقابض وحوض أبيض مدمج، تفصيل على مقاسك. ضمان مدى الحياة على الخامة ضد المية.",
      pairs: [
        "الخشب الغامق بيمشي مع الرخام الفاتح: الرخام فيه عروق وحركة، والوحدة هي الجزء الهادي.",
        "لو الحمام ضلمة، زوّد الإضاءة أو اختار لون أفتح. وخلي المعدن لون واحد في الحمام كله.",
      ],
    },
    en: {
      title: "Walnut wall-hung bathroom vanity",
      description:
        "A dark walnut wall-hung vanity in Prodium: two handleless drawers, a white integrated basin, made to your size. Lifetime warranty on the material against water.",
      pairs: [
        "Dark wood suits light marble: the marble has the movement and the unit stays calm.",
        "In a dim bathroom add light or choose a lighter finish. Keep all the metal in the room one colour.",
      ],
    },
  },
  "gloss-white": {
    ar: {
      title: "وحدة حمام معلقة أبيض لامع، بروديوم",
      description:
        "وحدة حمام معلقة بيضا لامعة من البروديوم (بورديوم)، درجين من غير مقابض وحوض أبيض مدمج، تفصيل على مقاسك. ضمان مدى الحياة على الخامة ضد المية.",
      pairs: [
        "الأبيض بيمشي مع السيراميك الغامق أو المنقوش، وبيسيب السيراميك هو اللي يبان.",
        "في الحمام الغامق بيرجّع جزء من النور. وزوّد إضاءة المراية، لأن نور السقف لوحده مش بيكفي.",
      ],
    },
    en: {
      title: "Gloss white wall-hung bathroom vanity",
      description:
        "A gloss white wall-hung vanity in Prodium: two handleless drawers, a white integrated basin, made to your size. Lifetime warranty on the material against water.",
      pairs: [
        "White works with dark or patterned tiles and lets them do the talking.",
        "In a dark bathroom it gives some light back. Add light at the mirror too, a ceiling light alone is not enough.",
      ],
    },
  },
};

/** Arabic descriptions of the photos. The catalogue stores the English ones. */
const altAr: Record<string, string> = {
  "/products/glara-sage-room.webp": "وحدة حمام معلقة أخضر زيتي تحت مراية مدورة منوّرة",
  "/products/glara-sage-tiles.webp": "وحدة حمام أخضر زيتي مع سيراميك كريمي صغير",
  "/products/glara-sage-cut.webp": "وحدة حمام أخضر زيتي من قدام",
  "/products/glara-oak-room.webp": "وحدة حمام معلقة خشب فاتح تحت مراية مدورة منوّرة",
  "/products/glara-oak-narrow.webp": "وحدة حمام خشب فاتح في مكان ضيق بين حيطتين",
  "/products/glara-oak-plants.webp": "وحدة حمام خشب فاتح وجنبها زرع",
  "/products/glara-oak-cut.webp": "وحدة حمام خشب فاتح من قدام",
  "/products/glara-walnut-room.webp": "وحدة حمام معلقة خشب جوزي تحت مراية مدورة منوّرة",
  "/products/glara-walnut-drawer.webp": "وحدة حمام خشب جوزي والدرج اللي فوق مفتوح",
  "/products/glara-walnut-double.webp": "وحدة حمام خشب جوزي عريضة بحوضين من الحيطة للحيطة",
  "/products/glara-walnut-cut.webp": "وحدة حمام خشب جوزي من قدام",
  "/products/glara-white-room.webp": "وحدة حمام معلقة أبيض لامع تحت مراية مدورة منوّرة",
  "/products/glara-white-dark-tiles.webp": "وحدة حمام بيضا مع سيراميك رمادي غامق",
  "/products/glara-white-small.webp": "وحدة حمام بيضا في حمام صغير",
  "/products/glara-white-cut.webp": "وحدة حمام أبيض لامع من قدام",
};

export function imageAlt(url: string, english: string, locale: Locale): string {
  return locale === "ar" ? (altAr[url] ?? english) : english;
}
