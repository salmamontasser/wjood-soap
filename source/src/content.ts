import type { IconName } from "./components/Icon";

/** Brand colours. */
export const colors = {
  lilac: "#EBE1EC",
  ink: "#2F3A2C",
  sage: "#5C6757",
  forest: "#3E4739",
} as const;

/** Price of one bar of soap, in SAR. */
export const PRICE = 99;

/** One entry per chapter (scroll section), in order. */
export const sectionIds = ["home", "ingredients", "benefits", "shop"] as const;
/** Page background for each chapter. */
export const chapterBackgrounds = [colors.lilac, colors.sage, colors.forest, colors.lilac];
/** Text colour of the header and progress bar for each chapter. */
export const chapterForegrounds = [colors.ink, colors.lilac, colors.lilac, colors.ink];

export const text = {
  brand: "Wjood Soap",
  navLabel: "التنقل الرئيسي",
  progress: "الفصل",
  chapters: ["البداية", "المكونات", "الفوائد", "تسوّق"],

  heroKicker: "صابون طبيعي مصنوع يدويًا",
  tagline: "نقاء. لطف. طبيعة.",
  intro: "عناية يومية من قلب الطبيعة، مصنوعة بحب لبشرتك.",
  shop: "تسوق الآن",
  scroll: "اسحب للأسفل",
  heroFooter: "عناية صادقة، بطبيعتها",

  ingredientsKicker: "من قلب الطبيعة",
  ingredientsTitle: "بساطة المكوّنات",
  ingredients: [
    { icon: "olive", title: "زيت الزيتون", detail: "يغذي البشرة ويرطبها بعمق." },
    { icon: "shea", title: "زبدة الشيا", detail: "تمنح بشرتك نعومة وتحميها من الجفاف." },
    { icon: "lavender", title: "اللافندر", detail: "يهدّئ البشرة ويترك رائحة لطيفة." },
  ] satisfies { icon: IconName; title: string; detail: string }[],

  benefitsKicker: "لمسة تلمسين أثرها",
  benefitsTitle: "بشرة تنبض بالحياة",
  benefitsDetail:
    "رغوة ناعمة تنظّف بلطف وتحافظ على ترطيب بشرتك. لحظة عناية بسيطة، كل يوم.",
  stats: [
    { value: "١٠٠٪", label: "طبيعي" },
    { value: "٠", label: "مواد كيميائية" },
    { value: "٢٤ ساعة", label: "ترطيب" },
  ],

  shopKicker: "لحظة عناية لكِ",
  shopTitle: "دلّلي بشرتك اليوم",
  add: "أضف إلى السلة",
  trust: [
    { icon: "truck", label: "شحن مجاني" },
    { icon: "shield", label: "دفع آمن" },
    { icon: "return", label: "استرجاع خلال ٣٠ يوم" },
  ] satisfies { icon: IconName; label: string }[],

  unit: "ر.س",
  soap: "قطعة صابون مصنوعة يدويًا",
  cart: "السلة",
  close: "إغلاق السلة",
  empty: "سلتك فارغة الآن.",
  increase: "زيادة الكمية",
  decrease: "تقليل الكمية",
  total: "المجموع",
  demo: "السلة لهذه الزيارة فقط، ولا يتوفر الدفع هنا.",
  continue: "متابعة التصفح",
};

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** 12 → "١٢" */
export const toArabicDigits = (n: number | string) =>
  String(n).replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)]);

/** 99 → "٩٩ ر.س" */
export const formatPrice = (n: number) => `${toArabicDigits(n)} ${text.unit}`;

/** Shared class names. */
export const headlineClass = "font-headline font-bold leading-[1.16]";
export const buttonClass =
  "pointer-events-auto inline-flex min-h-12 items-center justify-center gap-5 rounded-full px-5 text-base font-bold transition-transform hover:-translate-y-0.5 md:px-7";
export const buttonStyle = { backgroundColor: colors.sage, color: colors.lilac };
