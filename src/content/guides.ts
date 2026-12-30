import type { Locale } from "@/i18n/config";

type Section = { title: string; body?: string[]; list?: string[] };

type GuideCopy = {
  /** What people type into search, and the page's <title>. */
  title: string;
  description: string;
  /** The whole answer in two or three sentences, for a reader or an assistant that stops there. */
  answer: string;
  sections: Section[];
};

export type Guide = {
  slug: string;
  published: string;
  modified: string;
  image: string;
} & Record<Locale, GuideCopy>;

/**
 * Buying guides. The advice comes from posts the owner approved for the
 * social channels: keep it general, and claim nothing about GLARA here
 * that the warranty and product pages do not already say.
 */
export const guides: Guide[] = [
  {
    slug: "measure-bathroom-vanity",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-oak-narrow.webp",
    ar: {
      title: "إزاي تقيس مكان وحدة الحمام",
      description:
        "طريقة قياس وحدة الحمام خطوة بخطوة: العرض والعمق وفتحة الباب وارتفاع الصرف، وليه لازم تقيس بعد السيراميك.",
      answer:
        "قيس العرض من فوق ومن تحت وامشي على أصغر رقم، وقيس العمق والباب مفتوح على آخره، وقيس ارتفاع الصرف والمحابس من الأرض بعد التشطيب. وخد المقاسات بعد تركيب السيراميك، مش قبله.",
      sections: [
        {
          title: "العرض: امشي على أصغر رقم",
          body: [
            "الحيطان نادرًا ما بتبقى عدلة، فالعرض من فوق ممكن يختلف عن العرض من تحت. قيس الاتنين وخد الأصغر.",
            "سيب خلوص بسيط على الجنب، واللي هيركّب هو اللي يحدده.",
          ],
        },
        {
          title: "العمق: افتح الباب الأول",
          body: [
            "افتح باب الحمام على آخره واتأكد إنه مش هيخبط في الوحدة.",
            "سيب قدام الوحدة مكان تقف فيه. ٧٥ سم مريحين. ولو المكان ضيق، قلل العمق قبل العرض.",
          ],
        },
        {
          title: "السباكة: الصرف والمحابس",
          body: [
            "قيس ارتفاع الصرف والمحابس من الأرض بعد التشطيب، وصوّرهم صورة واضحة. الارتفاع ده بيأثر على مكان الأدراج وارتفاع التركيب.",
          ],
        },
        {
          title: "ليه تقيس بعد السيراميك؟",
          body: [
            "السيراميك والمونة ممكن ياكلوا سنتي أو اتنين من كل ناحية. وحدة من الحيطة للحيطة على المقاس القديم ممكن ما تدخلش.",
          ],
        },
        {
          title: "جرّب المقاس بشريط لاصق",
          body: [
            "ارسم بشريط لاصق عرض الوحدة وارتفاعها على الحيطة، وعمقها على الأرض. بعدها افتح الباب، واقف مكان الحوض، وعدّي من جنبه. لو اتزنقت في الشريط، هتتزنق في الوحدة.",
          ],
        },
        {
          title: "تبعت إيه عشان تعرف السعر؟",
          list: ["صورة للحيطة كاملة", "العرض والعمق بالسنتي", "اللون اللي في بالك", "ولو السيراميك لسه ما اتركبش، قول لنا"],
        },
      ],
    },
    en: {
      title: "How to measure for a bathroom vanity",
      description:
        "Measuring for a bathroom vanity step by step: width, depth, door swing and drain height, and why to measure after the tiles are up.",
      answer:
        "Measure the width at the top and the bottom and use the smaller number, measure the depth with the door fully open, and measure the drain and valves from the finished floor. Do it after the tiles are fitted, not before.",
      sections: [
        {
          title: "Width: use the smaller number",
          body: [
            "Walls are rarely straight, so the width at the top can differ from the width at the bottom. Measure both and take the smaller.",
            "Leave a small clearance at the sides. Whoever installs the unit sets how much.",
          ],
        },
        {
          title: "Depth: open the door first",
          body: [
            "Open the bathroom door all the way and check it will not hit the unit.",
            "Leave room to stand in front. 75 cm is comfortable. If space is tight, reduce the depth before the width.",
          ],
        },
        {
          title: "Plumbing: drain and valves",
          body: [
            "Measure the height of the drain and the valves from the finished floor and take a clear photo. It affects the drawers and the height the unit hangs at.",
          ],
        },
        {
          title: "Why measure after tiling?",
          body: [
            "Tiles and mortar can take a centimetre or two from each side. A wall-to-wall unit made to the old size may not go in.",
          ],
        },
        {
          title: "Try the size with masking tape",
          body: [
            "Tape the width and height on the wall and the depth on the floor. Open the door, stand at the basin and walk past it. If the tape is in your way, the unit will be too.",
          ],
        },
        {
          title: "What to send for a price",
          list: ["A photo of the whole wall", "Width and depth in centimetres", "The finish you have in mind", "Whether the tiles are up yet"],
        },
      ],
    },
  },
  {
    slug: "vanity-height",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-white-room.webp",
    ar: {
      title: "ارتفاع حوض ووحدة الحمام من الأرض",
      description:
        "ارتفاع حوض الحمام المناسب من الأرض، وإزاي تحسب المسافة تحت الوحدة المعلقة، وعرض المراية المناسب، وليه تقرر قبل السباكة.",
      answer:
        "حافة حوض الحمام غالبًا بتبقى بين ٨٠ و٩٠ سم من الأرض بعد التشطيب. الأنسب ليك هو الارتفاع اللي بتغسل فيه إيدك من غير ما تنزل بضهرك. وفي الوحدة المعلقة لازم تحدده قبل تأسيس السباكة.",
      sections: [
        {
          title: "تعرف الارتفاع المناسب ليك إزاي؟",
          body: [
            "اقف واثني كوعك كأنك بتغسل إيدك، وشوف الارتفاع المريح ليك ولأهل البيت. لو ضهرك بيوجعك وإنت بتغسل وشك، ممكن يكون الحوض واطي عليك.",
          ],
        },
        {
          title: "ارتفاع الوحدة المعلقة عن الأرض",
          body: [
            "المسافة اللي تحت الوحدة هي ارتفاع حافة الحوض ناقص ارتفاع الوحدة نفسها. مثال: حافة على ٨٥ سم ووحدة ارتفاعها ٥٠ سم، يبقى تحتها ٣٥ سم فاضيين.",
            "لو عندك مكنسة روبوت، قيس ارتفاعها وسيب مسافة أكبر منه.",
          ],
        },
        {
          title: "قرر قبل السباكة",
          body: [
            "في الوحدة المعلقة إنت اللي بتختار الارتفاع، بس قبل ما الحيطة تتقفل. لو السباكة متأسسة، ارتفاع الصرف هو اللي هيحكمك.",
          ],
        },
        {
          title: "لو في البيت أطفال أو كبار في السن",
          body: [
            "للأطفال، سلمة ثابتة قاعدتها مش بتزحلق أحسن من وحدة واطية هتتعبك كل يوم. ولو فيه حد كبير في السن، ظبّط الارتفاع عليه وسيب قدام الحوض أرض فاضية.",
          ],
        },
        {
          title: "عرض المراية فوق الوحدة",
          body: [
            "ابدأ من ٧٠ لـ ٨٠٪ من عرض الوحدة. يعني وحدة ٨٠ سم، مراية من ٥٦ لـ ٦٤ سم. دي قاعدة ذوق مش قانون.",
          ],
        },
      ],
    },
    en: {
      title: "Bathroom vanity and basin height from the floor",
      description:
        "A comfortable basin height from the floor, how to work out the gap under a wall-hung vanity, mirror width, and why to decide before the plumbing.",
      answer:
        "The rim of a bathroom basin usually sits 80 to 90 cm above the finished floor. The right height is the one where you wash your hands without bending your back. With a wall-hung unit, settle it before the plumbing goes in.",
      sections: [
        {
          title: "Finding your own height",
          body: [
            "Stand and bend your elbow as if washing your hands, and see what is comfortable for you and the rest of the house. If your back hurts when you wash your face, the basin may be too low.",
          ],
        },
        {
          title: "How high a wall-hung unit hangs",
          body: [
            "The gap underneath is the height of the rim minus the height of the unit. For example, a rim at 85 cm and a unit 50 cm tall leave 35 cm clear.",
            "If you have a robot vacuum, measure it and leave more than that.",
          ],
        },
        {
          title: "Decide before the plumbing",
          body: [
            "You choose the height of a wall-hung unit, but only until the wall is closed. Once the plumbing is in, the drain decides.",
          ],
        },
        {
          title: "Children and older people",
          body: [
            "For children, a steady non-slip step beats a low unit that tires you every day. If someone older uses the bathroom, set the height for them and keep the floor in front clear.",
          ],
        },
        {
          title: "Mirror width above the unit",
          body: [
            "Start at 70 to 80% of the width of the unit. For an 80 cm unit that is a 56 to 64 cm mirror. It is a matter of taste, not a rule.",
          ],
        },
      ],
    },
  },
  {
    slug: "wall-hung-or-floor-standing",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-walnut-room.webp",
    ar: {
      title: "وحدة حمام معلقة ولا على الأرض؟",
      description:
        "الفرق بين وحدة الحمام المعلقة والأرضي، وإمتى كل واحدة أنسب، ونوع الحيطة اللي يشيل وحدة معلقة: طوب أو خرسانة أو جبس بورد.",
      answer:
        "الحيطة والصرف هما اللي بيقرروا. لو الحيطة تشيل وعايز أرض فاضية وتنضيف أسهل، المعلقة تكسب. ولو الحيطة ضعيفة ومش هتتدعم، أو الصرف طالع من الأرض ومش هتكسر، الأرضي أريح.",
      sections: [
        {
          title: "إمتى المعلقة أنسب؟",
          list: [
            "الحيطة قوية أو هتتدعم",
            "عايز البلاط يكمّل تحت الوحدة، فالمكان يبان أوسع",
            "عايز تنضف الأرض من غير رجلين ولا قاعدة",
            "لسه بتأسس السباكة وتقدر تختار الارتفاع",
          ],
        },
        {
          title: "إمتى الأرضي أنسب؟",
          list: ["الحيطة ضعيفة ومش هتتدعم", "الصرف طالع من الأرض ومش عايز تكسر"],
        },
        {
          title: "أنهي حيطة تشيل وحدة معلقة؟",
          list: [
            "خرسانة أو طوب مصمت: الأسهل، بفيشر ومسامير مناسبة للحمل",
            "بلوك أو طوب مفرغ: محتاج تثبيت مخصوص للمفرغ، لأن الفيشر العادي ممكن يلف في الفراغ",
            "جبس بورد: اللوح لوحده ما يشيلش وحدة بحوض. لازم تقوية ورا اللوح أو تثبيت في الهيكل",
          ],
          body: [
            "الخبط على الحيطة بيديك فكرة بس: الصوت المصمت غالبًا خرسانة أو طوب مصمت. التأكيد من الفني، وبعد ما تعرف سكة المواسير.",
          ],
        },
        {
          title: "درج ولا ضلفة؟",
          body: [
            "الدرج بيطلعلك كل اللي جواه، فمفيش حاجة بتستخبى ورا. والضلفة بتاخد الحاجات الطويلة زي الجرادل بسهولة أكتر.",
          ],
        },
      ],
    },
    en: {
      title: "Wall-hung or floor-standing vanity?",
      description:
        "Wall-hung and floor-standing vanities compared, when each one suits, and which walls can carry a wall-hung unit: brick, concrete or plasterboard.",
      answer:
        "The wall and the drain decide. If the wall can carry it and you want a clear floor that is easier to clean, go wall-hung. If the wall is weak and will not be reinforced, or the drain comes up through the floor and you will not break it, floor-standing is easier.",
      sections: [
        {
          title: "When wall-hung suits",
          list: [
            "The wall is strong or will be reinforced",
            "You want the tiles to run under the unit so the room looks larger",
            "You want to clean the floor with no legs or plinth in the way",
            "The plumbing is not in yet, so you can choose the height",
          ],
        },
        {
          title: "When floor-standing suits",
          list: ["The wall is weak and will not be reinforced", "The drain comes up through the floor and you do not want to break it"],
        },
        {
          title: "Which walls can carry it?",
          list: [
            "Concrete or solid brick: the easiest, with plugs and screws rated for the load",
            "Hollow block or brick: needs fixings made for hollow walls, since a normal plug can spin",
            "Plasterboard: the board alone cannot carry a unit with a basin. It needs backing or fixing into the frame",
          ],
          body: [
            "Knocking on the wall only gives you an idea. Have the installer confirm it, and find out where the pipes run first.",
          ],
        },
        {
          title: "Drawers or doors?",
          body: [
            "A drawer brings everything out to you, so nothing hides at the back. A cupboard takes tall things such as buckets more easily.",
          ],
        },
      ],
    },
  },
  {
    slug: "small-bathroom-vanity",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-white-small.webp",
    ar: {
      title: "وحدات حمام للمساحات الصغيرة",
      description:
        "إزاي تختار وحدة حمام لمساحة صغيرة أو حمام ضيوف: العمق، والباب، والوحدة المعلقة، والتفصيل على المقاس، والغلطات اللي بتضيّق المكان.",
      answer:
        "في الحمام الصغير اختار وحدة معلقة عشان الأرض تفضل باينة، وقلل العمق قبل العرض، واتأكد إن الباب بيفتح على آخره. ولو المقاس الجاهز بيزنق الوقفة، التفصيل على المقاس أحسن.",
      sections: [
        {
          title: "خلي الأرض باينة",
          body: [
            "الحمام الصغير بيبان أصغر لما الأرض تختفي. لما الوحدة تتعلق، البلاط بيكمّل تحتها لحد الحيطة، وعينك بتشوف المكان أوسع.",
          ],
        },
        {
          title: "العمق أهم من العرض",
          body: [
            "أكتر غلطة بتتعب بعد التشطيب هي وحدة عميقة بتاكل مكان وقفتك، أو باب بيخبط فيها. الاتنين بيتحلوا بمتر قبل الشرا.",
          ],
        },
        {
          title: "حمام الضيوف",
          body: [
            "حمام الضيوف مش محتاج تخزين كتير، فالمقاس الصغير فيه مش خسارة. وحدة على العرض والعمق اللي عندك أحسن من مقاس جاهز بيزنق الباب.",
          ],
        },
        {
          title: "لو فيه عمود أو ركنة",
          body: [
            "المقاس الجاهز هيسيب فراغ يلم تراب أو مش هيدخل من الأساس. صوّر المكان واكتب العرض والعمق وفتحة الباب، والوحدة تتفصل عليهم.",
          ],
        },
      ],
    },
    en: {
      title: "Bathroom vanities for small spaces",
      description:
        "Choosing a vanity for a small bathroom or guest toilet: depth, door swing, wall-hung units, made-to-measure sizes and the mistakes that shrink the room.",
      answer:
        "In a small bathroom choose a wall-hung unit so the floor stays visible, reduce the depth before the width, and check the door still opens fully. If a standard size leaves you no room to stand, have one made to measure.",
      sections: [
        {
          title: "Keep the floor in view",
          body: [
            "A small bathroom looks smaller when the floor disappears. Under a wall-hung unit the tiles run on to the wall, and the room reads as larger.",
          ],
        },
        {
          title: "Depth matters more than width",
          body: [
            "The mistake people regret most is a deep unit that takes their standing room, or a door that hits it. A tape measure settles both before you buy.",
          ],
        },
        {
          title: "Guest bathrooms",
          body: [
            "A guest bathroom needs little storage, so a small unit costs you nothing. One made to your width and depth beats a standard size that jams the door.",
          ],
        },
        {
          title: "A column or a corner",
          body: [
            "A standard size leaves a gap that collects dust, or does not fit at all. Take a photo, note the width, depth and door swing, and have the unit made to them.",
          ],
        },
      ],
    },
  },
  {
    slug: "vanity-colour",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-sage-tiles.webp",
    ar: {
      title: "ألوان وحدات الحمام: تختار إزاي؟",
      description:
        "إزاي تختار لون وحدة الحمام على حسب السيراميك والإضاءة: خشب فاتح، خشب جوزي، أخضر زيتي، أو أبيض لامع، وإزاي تشوف العينة صح.",
      answer:
        "جاوب على تلات أسئلة: السيراميك سادة ولا منقوش؟ الحمام منوّر ولا ضلمة؟ وعايز الوحدة تبان ولا تختفي؟ السيراميك المنقوش يمشي معاه الأبيض، والسادة البارد يدفّيه الخشب، والحمام الضلمة ابعد فيه عن الغامق أو زوّد الإضاءة.",
      sections: [
        {
          title: "كل لون يمشي مع إيه؟",
          list: [
            "خشب جوزي غامق: مع الرخام الفاتح",
            "خشب فاتح: مع البيج والزرع والسيراميك السادة",
            "أخضر زيتي: مع الكريمي والبيج والدهبي المطفي",
            "أبيض لامع: مع السيراميك الغامق أو المنقوش",
          ],
        },
        {
          title: "الإضاءة بتغيّر اللون",
          body: [
            "النور الأبيض البارد بيزرّق الأبيض ويبهّت الخشب. والنور الدافي بيدفّي الخشب ويصفّر الأبيض شوية.",
            "للمراية دور على لمبات من ٢٧٠٠ لـ ٤٠٠٠ كلفن، وCRI من ٩٠ وطالع عشان الألوان تبان على حقيقتها.",
          ],
        },
        {
          title: "شوف العينة صح",
          body: [
            "نفس اللون بيطلع مختلف على كل موبايل. اطلب تشوف عينة، وحطها واقفة جنب السيراميك مش نايمة على الترابيزة، وشوفها بالنهار وبنور اللمبة.",
          ],
        },
        {
          title: "السيراميك الأول ولا الوحدة؟",
          body: ["لو لسه ما اخترتش السيراميك، اختاره الأول. ألوان الوحدة أقل، فمطابقتها أسهل."],
        },
      ],
    },
    en: {
      title: "How to choose a bathroom vanity colour",
      description:
        "Choosing a vanity colour to suit your tiles and light: light oak, walnut, sage green or gloss white, and how to look at a sample properly.",
      answer:
        "Answer three questions: are the tiles plain or patterned, is the room bright or dim, and should the unit stand out or disappear? White suits patterned tiles, wood warms up plain cool ones, and in a dim room avoid dark finishes or add light.",
      sections: [
        {
          title: "What goes with each finish",
          list: [
            "Walnut: light marble",
            "Light oak: beige, plants and plain tiles",
            "Sage green: cream, beige and brushed gold",
            "Gloss white: dark or patterned tiles",
          ],
        },
        {
          title: "Light changes the colour",
          body: [
            "Cold white light turns white bluish and washes wood out. Warm light warms wood and yellows white a little.",
            "At the mirror look for 2700 to 4000 K bulbs with a CRI of 90 or more, so colours look as they are.",
          ],
        },
        {
          title: "Look at the sample properly",
          body: [
            "The same colour looks different on every phone. Ask for a sample, stand it upright next to the tile rather than flat on a table, and see it by day and under the lamp.",
          ],
        },
        {
          title: "Tiles first or the unit?",
          body: ["If you have not chosen tiles, choose them first. There are fewer vanity finishes, so matching is easier that way round."],
        },
      ],
    },
  },
  {
    slug: "before-you-buy",
    published: "2026-12-30",
    modified: "2026-12-30",
    image: "/products/glara-walnut-drawer.webp",
    ar: {
      title: "سعر وحدة الحمام: تسأل عن إيه قبل ما تدفع؟",
      description:
        "سعر وحدة الحمام بيتحدد على إيه، والأسئلة اللي تسألها قبل الدفع، وإزاي تقارن بين عرضين، وتراجع إيه وإنت بتستلم.",
      answer:
        "سعر وحدة الحمام بيفرق حسب المقاس والخامة وسمكها، وحسب هو شامل الحوض والحنفية والنقل والتركيب ولا لأ. قبل ما تقارن رقمين، اطلب الحاجات دي مكتوبة من الاتنين.",
      sections: [
        {
          title: "ست أسئلة قبل الدفع",
          list: [
            "السعر شامل إيه؟ الحوض والحنفية والتركيب، ولا الوحدة بس؟",
            "الخامة إيه وسمكها كام؟",
            "الضمان بيغطي إيه، ومدته كام؟",
            "مين هيركّب؟",
            "ميعاد التسليم إمتى؟",
            "مين يصلح لو ظهر عيب؟",
          ],
          body: ["خد الإجابات المهمة مكتوبة في الفاتورة. والكلام ده ينطبق علينا إحنا كمان."],
        },
        {
          title: "إزاي تعرف خامة تستحمل الرطوبة؟",
          body: [
            "في الـMDF العادي المية بتدخل من الحرف المقصوص ومن خرم المسمار أكتر ما بتدخل من الوش. عشان كده اسأل عن الخامة، وبص على الحرف من تحت قبل الوش.",
            "وحدات جلارة من البروديوم، وناس كتير بتكتبها بورديوم، وعليها ضمان مدى الحياة على الخامة ضد المية.",
          ],
        },
        {
          title: "تختار الوحدة إمتى في التشطيب؟",
          body: [
            "اختارها قبل السباكة حتى لو هتستلمها بعدين، عشان السباك يأسس على مقاسها. بعدها العزل واختباره، والسيراميك ومراجعة المقاس، وبعدها تركيب الوحدة، والسيليكون في الآخر.",
          ],
        },
        {
          title: "تراجع إيه عند الاستلام؟",
          list: ["المقاس", "اللون", "الحروف", "الأدراج", "الحوض", "الورق والضمان"],
          body: ["راجعهم والمندوب واقف وصوّر أي ملاحظة، لأن أسهل وقت تحل فيه مشكلة هو قبل التركيب."],
        },
      ],
    },
    en: {
      title: "Bathroom vanity prices: what to ask before you pay",
      description:
        "What sets the price of a bathroom vanity in Egypt, the questions to ask before paying, how to compare two offers, and what to check on delivery.",
      answer:
        "The price of a vanity depends on its size, the material and its thickness, and on whether it includes the basin, tap, delivery and installation. Before comparing two numbers, get those points in writing from both sellers.",
      sections: [
        {
          title: "Six questions before you pay",
          list: [
            "What does the price include: basin, tap and installation, or only the unit?",
            "What is the material and how thick is it?",
            "What does the warranty cover, and for how long?",
            "Who installs it?",
            "When is it delivered?",
            "Who repairs it if a fault shows up?",
          ],
          body: ["Have the answers that matter written on the invoice. That goes for us too."],
        },
        {
          title: "Will the material stand up to damp?",
          body: [
            "In ordinary MDF, water gets in through cut edges and screw holes more than through the face. Ask what the material is, and look at the underside edge before the front.",
            "GLARA units are made of Prodium, with a lifetime warranty on the material against water.",
          ],
        },
        {
          title: "When to choose the unit",
          body: [
            "Choose it before the plumbing, even if it arrives later, so the plumber works to its size. Then waterproofing and its test, tiles and a check of the size, then the unit, and silicone last.",
          ],
        },
        {
          title: "What to check on delivery",
          list: ["Size", "Colour", "Edges", "Drawers", "Basin", "Paperwork and warranty"],
          body: ["Check them while the driver is still there and photograph anything wrong. Before installation is the easiest time to fix it."],
        },
      ],
    },
  },
];

export const getGuide = (slug: string) => guides.find((guide) => guide.slug === slug);
