import {
  AppWindow,
  Armchair,
  Brush,
  Bug,
  Droplets,
  Flame,
  Grid2x2,
  Hammer,
  PaintRoller,
  Satellite,
  Snowflake,
  Sparkles,
  WashingMachine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  /** Unique id (any short English word, used as the React key). */
  id: string;
  /** Arabic service name. It is also inserted into the WhatsApp message. */
  name: string;
  /** Short, practical description shown on the card. */
  description: string;
  /** Icon from https://lucide.dev (import it above). */
  icon: LucideIcon;
}

/**
 * ============================================================
 *  قائمة الخدمات  |  SERVICES LIST
 * ============================================================
 * To ADD a service: copy one block, change id / name / description / icon.
 * To REMOVE a service: delete its block.
 * To RENAME a service: edit its `name` (the WhatsApp message updates itself).
 */
export const services: Service[] = [
  {
    id: "plumbing",
    name: "سباكة",
    description: "إصلاح التسريبات وتركيب الحنفيات والأحواض وتسليك المجاري.",
    icon: Droplets,
  },
  {
    id: "electrical",
    name: "كهرباء",
    description: "تأسيس وإصلاح الأسلاك والمفاتيح واللمبات ولوحات الكهرباء.",
    icon: Zap,
  },
  {
    id: "carpentry",
    name: "نجارة",
    description: "إصلاح وتركيب الأبواب والشبابيك والدواليب والأعمال الخشبية.",
    icon: Hammer,
  },
  {
    id: "paints",
    name: "دهانات",
    description: "دهان الحوائط والأسقف والأبواب بأنواع الدهانات المناسبة.",
    icon: PaintRoller,
  },
  {
    id: "air-conditioning",
    name: "تكييف",
    description: "تركيب وصيانة وتنظيف وشحن غاز التكييفات بمختلف أنواعها.",
    icon: Snowflake,
  },
  {
    id: "appliances",
    name: "صيانة الأجهزة المنزلية",
    description: "إصلاح الغسالات والثلاجات والبوتاجازات وباقي الأجهزة المنزلية.",
    icon: WashingMachine,
  },
  {
    id: "cleaning",
    name: "نظافة",
    description: "تنظيف الشقق والفلل والمكاتب بعد التشطيب أو بشكل دوري.",
    icon: Sparkles,
  },
  {
    id: "pest-control",
    name: "مكافحة الحشرات",
    description: "مكافحة النمل والصراصير والبق والقوارض بمواد آمنة.",
    icon: Bug,
  },
  {
    id: "plastering",
    name: "نقاشة",
    description: "معجون وتأسيس وتجهيز الحوائط وأعمال الديكور والورق.",
    icon: Brush,
  },
  {
    id: "ceramic",
    name: "تركيب السيراميك",
    description: "تركيب وتغيير السيراميك والبورسلين للأرضيات والحوائط.",
    icon: Grid2x2,
  },
  {
    id: "aluminum-glass",
    name: "ألوميتال وزجاج",
    description: "تركيب وإصلاح شبابيك وأبواب الألوميتال والزجاج والسيكوريت.",
    icon: AppWindow,
  },
  {
    id: "furniture-assembly",
    name: "تجميع الأثاث",
    description: "فك وتركيب وتجميع غرف النوم والمطابخ والأثاث الجاهز.",
    icon: Armchair,
  },
  {
    id: "water-heaters",
    name: "صيانة السخانات",
    description: "إصلاح وتركيب السخانات الكهرباء والغاز واستبدال قطع الغيار.",
    icon: Flame,
  },
  {
    id: "satellite-internet",
    name: "تركيب الدش والإنترنت",
    description: "تركيب وضبط الدش والريسيفر وتوصيلات الإنترنت والراوتر.",
    icon: Satellite,
  },
  {
    id: "general-maintenance",
    name: "صيانة منزلية عامة",
    description: "أي أعمال صيانة وإصلاحات منزلية متنوعة في مكان واحد.",
    icon: Wrench,
  },
];
