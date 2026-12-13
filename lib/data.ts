// بيانات تجريبية للمعاينة فقط

export type EventType = "زواج" | "ملكة" | "مناسبة عائلية" | "تخرج" | "تغطية رسمية" | "تصوير عقاري" | "أخرى";
export const EVENT_TYPES: EventType[] = ["زواج", "ملكة", "مناسبة عائلية", "تخرج", "تغطية رسمية", "تصوير عقاري", "أخرى"];

export type Stage = 0 | 1 | 2 | 3 | 4; // الطلب، التأكيد، يوم المناسبة، المونتاج، التسليم
export const STAGES = ["الحجز", "التأكيد", "يوم المناسبة", "المونتاج", "التسليم"];

export type Visibility = "عام" | "للعميل فقط" | "مخفي";

export interface Payment {
  label: string;
  amount: number;
  date: string;
}
export interface Expense {
  label: string;
  amount: number;
}
export interface Task {
  title: string;
  who: string; // team id
  done: boolean;
}

export interface Ev {
  id: string;
  title: string;
  publicTitle: string;
  type: EventType;
  date: string;
  time: string;
  city: string;
  venue: string;
  client: { name: string; phone: string };
  stage: Stage;
  packageId: string;
  price: number;
  payments: Payment[];
  expenses: Expense[];
  team: string[];
  tasks: Task[];
  deliverBy?: string;
  coverage?: string; // slug
  showInSchedule: boolean;
  notes?: string;
  img: string;
}

export const TEAM = [
  { id: "t0", name: "عبدالله", role: "صاحب الحساب", perm: "كل الصلاحيات" },
  { id: "t1", name: "سلمان", role: "مصور فيديو", perm: "المناسبات المسندة له" },
  { id: "t2", name: "عبدالرحمن", role: "مونتير", perm: "المونتاج والتسليم" },
  { id: "t3", name: "ياسر", role: "فوتوغراف ودرون", perm: "المناسبات المسندة له" },
];
export const teamName = (id: string) => TEAM.find((t) => t.id === id)?.name ?? "";

export const PACKAGES = [
  { id: "p1", name: "تغطية سناب مختصرة", price: 1800, items: ["تصوير بالجوال 20–30 دقيقة", "نشر في سناب", "مقطع ملخص"] },
  { id: "p2", name: "فيديو وفوتوغراف", price: 3200, items: ["مصور فيديو", "مصور فوتوغراف", "فيلم 5 دقائق", "ألبوم إلكتروني"] },
  { id: "p3", name: "الباقة الشاملة", price: 4500, items: ["فيديو وفوتوغراف ودرون", "تصميم الدعوة", "نشر وتغطية سناب", "فيلم كامل وريلز"] },
  { id: "p4", name: "التغطيات الرسمية", price: 6500, items: ["فريق 3 مصورين", "تغطية مباشرة", "فيلم الفعالية", "صور للنشر الإعلامي"] },
];
export const OUT_OF_TOWN_FEE = 500;

const base = (p: Partial<Ev> & Pick<Ev, "id" | "title" | "type" | "date" | "city" | "venue" | "stage" | "img">): Ev => ({
  publicTitle: `${p.type} — ${p.city}`,
  time: "9:00 م",
  client: { name: "", phone: "" },
  packageId: "p3",
  price: 4500,
  payments: [],
  expenses: [],
  team: ["t0", "t1"],
  tasks: [],
  showInSchedule: true,
  ...p,
});

export const EVENTS: Ev[] = [
  // ——— قادمة
  base({
    id: "e20",
    title: "ملكة الشاب عبدالله",
    type: "ملكة",
    date: "2026-12-14",
    time: "8:30 م",
    city: "الطائف",
    venue: "استراحة الورود — الحوية",
    stage: 2,
    packageId: "p2",
    price: 3200,
    client: { name: "أبو عبدالله", phone: "05xxxxxxx1" },
    payments: [{ label: "عربون", amount: 1000, date: "2026-11-30" }],
    expenses: [{ label: "مصور مساعد", amount: 400 }],
    team: ["t0", "t3"],
    tasks: [
      { title: "تصوير الحفل", who: "t0", done: false },
      { title: "صور فوتوغراف", who: "t3", done: false },
    ],
    img: "c03",
  }),
  base({
    id: "e21",
    title: "حفل زواج الشاب فيصل",
    type: "زواج",
    date: "2026-12-17",
    city: "الطائف",
    venue: "قاعة الماسة",
    stage: 1,
    client: { name: "أبو فيصل", phone: "05xxxxxxx2" },
    payments: [{ label: "عربون", amount: 1500, date: "2026-11-20" }],
    expenses: [{ label: "درون", amount: 350 }],
    team: ["t0", "t1", "t3"],
    tasks: [
      { title: "تصميم الدعوة", who: "t0", done: true },
      { title: "تصوير فيديو", who: "t1", done: false },
      { title: "فوتوغراف ودرون", who: "t3", done: false },
    ],
    img: "c01",
  }),
  base({
    id: "e22",
    title: "حفل تكريم أبناء الأسرة",
    publicTitle: "مناسبة عائلية — تربة",
    type: "مناسبة عائلية",
    date: "2026-12-18",
    time: "4:00 م",
    city: "تربة",
    venue: "ميدان الاحتفالات",
    stage: 1,
    packageId: "p4",
    price: 6500,
    client: { name: "لجنة الحفل", phone: "05xxxxxxx3" },
    payments: [{ label: "عربون", amount: 3000, date: "2026-11-15" }],
    team: ["t0", "t1", "t3"],
    img: "c04",
  }),
  base({
    id: "e23",
    title: "حفل زواج الشاب سعد",
    type: "زواج",
    date: "2026-12-24",
    city: "الرياض",
    venue: "قاعة الأندلس",
    stage: 1,
    price: 5000,
    client: { name: "أبو سعد", phone: "05xxxxxxx4" },
    payments: [{ label: "عربون", amount: 1500, date: "2026-12-01" }],
    expenses: [{ label: "تنقل وسكن", amount: 700 }],
    notes: "شامل رسوم التنقل خارج الطائف",
    img: "c02",
  }),
  base({
    id: "e24",
    title: "افتتاح مقهى رواق",
    publicTitle: "تغطية رسمية — الطائف",
    type: "تغطية رسمية",
    date: "2026-12-25",
    time: "7:00 م",
    city: "الطائف",
    venue: "شارع شهار",
    stage: 1,
    packageId: "p2",
    price: 3200,
    client: { name: "مقهى رواق", phone: "05xxxxxxx5" },
    payments: [{ label: "دفعة كاملة", amount: 3200, date: "2026-12-05" }],
    img: "c05",
  }),
  base({
    id: "e25",
    title: "حفل زواج الشاب ماجد",
    type: "زواج",
    date: "2026-12-31",
    city: "الطائف",
    venue: "قاعة ليالي الطائف",
    stage: 1,
    client: { name: "أبو ماجد", phone: "05xxxxxxx6" },
    payments: [{ label: "عربون", amount: 1500, date: "2026-12-08" }],
    img: "c10",
  }),
  base({
    id: "e26",
    title: "حفل زواج الشاب نواف",
    type: "زواج",
    date: "2027-01-07",
    city: "الخرمة",
    venue: "قاعة الريم",
    stage: 1,
    client: { name: "أبو نواف", phone: "05xxxxxxx7" },
    payments: [],
    notes: "العربون ما وصل للحين",
    img: "c09",
  }),
  base({
    id: "e27",
    title: "ملتقى رواد الأعمال بالطائف",
    publicTitle: "تغطية رسمية — الطائف",
    type: "تغطية رسمية",
    date: "2027-01-14",
    time: "5:00 م",
    city: "الطائف",
    venue: "فندق إنتركونتيننتال",
    stage: 1,
    packageId: "p2",
    price: 7000,
    client: { name: "جمعية رواد", phone: "05xxxxxxx8" },
    payments: [{ label: "عربون", amount: 3500, date: "2026-12-10" }],
    img: "c08",
  }),
  // ——— انتهت وتنتظر التسليم
  base({
    id: "e10",
    title: "حفل زواج الشاب تركي",
    type: "زواج",
    date: "2026-12-10",
    city: "الطائف",
    venue: "قاعة ليالي الطائف",
    stage: 3,
    client: { name: "أبو تركي", phone: "05xxxxxxx9" },
    payments: [
      { label: "عربون", amount: 1500, date: "2026-11-10" },
      { label: "دفعة ليلة الحفل", amount: 2000, date: "2026-12-10" },
    ],
    expenses: [
      { label: "مصور مساعد", amount: 500 },
      { label: "درون", amount: 350 },
    ],
    deliverBy: "2026-12-13",
    team: ["t0", "t1", "t2"],
    tasks: [
      { title: "الفيلم الكامل", who: "t2", done: false },
      { title: "ريلز سناب 3 مقاطع", who: "t2", done: true },
      { title: "رفع الصور على درايف", who: "t1", done: true },
    ],
    coverage: "turki-wedding",
    img: "c02",
  }),
  base({
    id: "e11",
    title: "حفل عائلة آل سالم",
    publicTitle: "مناسبة عائلية — رنية",
    type: "مناسبة عائلية",
    date: "2026-12-11",
    time: "4:00 م",
    city: "رنية",
    venue: "ميدان رنية",
    stage: 3,
    packageId: "p4",
    price: 6500,
    client: { name: "لجنة الحفل", phone: "05xxxxxxx0" },
    payments: [
      { label: "عربون", amount: 3000, date: "2026-11-01" },
      { label: "الدفعة الثانية", amount: 3500, date: "2026-12-11" },
    ],
    expenses: [{ label: "تنقل", amount: 400 }, { label: "مصور إضافي", amount: 600 }],
    deliverBy: "2026-12-18",
    team: ["t0", "t1", "t3", "t2"],
    img: "c12",
  }),
  // ——— مكتملة
  base({
    id: "e06",
    title: "حفل زواج مسعد بن عبدالله الغرمول",
    publicTitle: "زواج — قاعة اليخت",
    type: "زواج",
    date: "2026-12-07",
    city: "—",
    venue: "قاعة اليخت للاحتفالات",
    stage: 4,
    price: 4500,
    payments: [{ label: "كامل المبلغ", amount: 4500, date: "2026-12-07" }],
    coverage: "ghormul-wedding",
    img: "c01",
  }),
  base({
    id: "e05",
    title: "ملكة الشاب ناصر",
    type: "ملكة",
    date: "2026-12-04",
    city: "الطائف",
    venue: "استراحة النخيل",
    stage: 4,
    packageId: "p2",
    price: 3200,
    payments: [{ label: "كامل المبلغ", amount: 3200, date: "2026-12-04" }],
    coverage: "nasser-malka",
    img: "c07",
  }),
  base({
    id: "e04",
    title: "حفل زواج الشاب سلطان",
    type: "زواج",
    date: "2026-12-03",
    city: "رنية",
    venue: "قاعة الوسام",
    stage: 4,
    payments: [{ label: "كامل المبلغ", amount: 5000, date: "2026-12-03" }],
    price: 5000,
    expenses: [{ label: "تنقل", amount: 400 }],
    coverage: "sultan-wedding",
    img: "c01",
  }),
  base({
    id: "e03",
    title: "افتتاح مطعم سنبلة",
    publicTitle: "تغطية رسمية — الطائف",
    type: "تغطية رسمية",
    date: "2026-11-27",
    time: "6:00 م",
    city: "الطائف",
    venue: "طريق الجنوب",
    stage: 4,
    packageId: "p2",
    price: 3200,
    payments: [{ label: "كامل المبلغ", amount: 3200, date: "2026-11-20" }],
    coverage: "sunbula-opening",
    img: "c11",
  }),
  base({
    id: "e02",
    title: "حفل زواج الشاب مشعل",
    type: "زواج",
    date: "2026-11-26",
    city: "الخرمة",
    venue: "قاعة الريم",
    stage: 4,
    payments: [{ label: "كامل المبلغ", amount: 4500, date: "2026-11-26" }],
    coverage: "mishal-wedding",
    img: "c09",
  }),
  base({
    id: "e01",
    title: "حفل تخرج دفعة 1448",
    type: "تخرج",
    date: "2026-11-20",
    time: "7:30 م",
    city: "الطائف",
    venue: "مسرح الجامعة",
    stage: 4,
    packageId: "p2",
    price: 4000,
    payments: [{ label: "كامل المبلغ", amount: 4000, date: "2026-11-20" }],
    coverage: "graduation-1448",
    img: "c07",
  }),
  base({
    id: "e00",
    title: "حفل زواج الشاب بندر",
    type: "زواج",
    date: "2026-11-19",
    city: "جدة",
    venue: "قاعة اللؤلؤة",
    stage: 4,
    price: 5000,
    payments: [{ label: "كامل المبلغ", amount: 5000, date: "2026-11-19" }],
    coverage: "bandar-wedding",
    img: "c10",
  }),
];

export const eventById = (id: string) => EVENTS.find((e) => e.id === id);
export const paid = (e: Ev) => e.payments.reduce((s, p) => s + p.amount, 0);
export const remaining = (e: Ev) => Math.max(0, e.price - paid(e));
export const spent = (e: Ev) => e.expenses.reduce((s, x) => s + x.amount, 0);

export interface Coverage {
  slug: string;
  eventId: string;
  title: string;
  type: EventType;
  date: string;
  city: string;
  img: string;
  photos: string[];
  video: string; // عنوان الفيديو (يوتيوب)
  youtube?: string; // معرّف فيديو يوتيوب حقيقي
  real?: boolean;
  views: number;
  visibility: Visibility;
  publishAt?: string;
  summary: string;
}

const photoSet = (start: number) => Array.from({ length: 9 }, (_, i) => `c${String(((start + i * 5) % 12) + 1).padStart(2, "0")}`);

export const COVERAGES: Coverage[] = [
  {
    slug: "ghormul-wedding",
    eventId: "e06",
    title: "حفل زواج مسعد بن عبدالله الغرمول",
    type: "زواج",
    date: "2026-12-07",
    city: "قاعة اليخت للاحتفالات",
    img: "c01",
    photos: photoSet(5),
    video: "فيلم الحفل — من قناة عبدالله بن مبارك",
    youtube: "WAi5P_fEJZ4",
    real: true,
    views: 0,
    visibility: "عام",
    summary: "تغطية حفل زواج مسعد بن عبدالله الغرمول في قاعة اليخت للاحتفالات. الفيديو يعرض مباشرة من يوتيوب، والصور تُسلّم لأصحاب الحفل من مجلد قوقل درايف.",
  },
  {
    slug: "turki-wedding",
    eventId: "e10",
    title: "حفل زواج الشاب تركي",
    type: "زواج",
    date: "2026-12-10",
    city: "الطائف",
    img: "c02",
    photos: photoSet(1),
    video: "فيلم الحفل — 6 دقائق",
    views: 0,
    visibility: "للعميل فقط",
    publishAt: "2026-12-16",
    summary: "ليلة زواج الشاب تركي في قاعة ليالي الطائف، بحضور الأهل والجماعة.",
  },
  {
    slug: "nasser-malka",
    eventId: "e05",
    title: "ملكة الشاب ناصر",
    type: "ملكة",
    date: "2026-12-04",
    city: "الطائف",
    img: "c07",
    photos: photoSet(6),
    video: "ملخص الملكة — دقيقتين",
    views: 1840,
    visibility: "عام",
    summary: "عقد قران الشاب ناصر في استراحة النخيل، تغطية فيديو وفوتوغراف.",
  },
  {
    slug: "sultan-wedding",
    eventId: "e04",
    title: "حفل زواج الشاب سلطان",
    type: "زواج",
    date: "2026-12-03",
    city: "رنية",
    img: "c01",
    photos: photoSet(0),
    video: "فيلم الحفل — 8 دقائق",
    views: 5320,
    visibility: "عام",
    summary: "زواج الشاب سلطان في قاعة الوسام برنية، بالعرضة والقصائد واستقبال الضيوف.",
  },
  {
    slug: "sunbula-opening",
    eventId: "e03",
    title: "افتتاح مطعم سنبلة",
    type: "تغطية رسمية",
    date: "2026-11-27",
    city: "الطائف",
    img: "c11",
    photos: photoSet(10),
    video: "إعلان الافتتاح — 45 ثانية",
    views: 12800,
    visibility: "عام",
    summary: "تغطية افتتاح مطعم سنبلة: قص الشريط، جولة المطبخ، وآراء أول الزوار.",
  },
  {
    slug: "mishal-wedding",
    eventId: "e02",
    title: "حفل زواج الشاب مشعل",
    type: "زواج",
    date: "2026-11-26",
    city: "الخرمة",
    img: "c09",
    photos: photoSet(8),
    video: "فيلم الحفل — 7 دقائق",
    views: 4100,
    visibility: "عام",
    summary: "ليلة الشاب مشعل في الخرمة، تغطية شاملة مع درون.",
  },
  {
    slug: "graduation-1448",
    eventId: "e01",
    title: "حفل تخرج دفعة 1448",
    type: "تخرج",
    date: "2026-11-20",
    city: "الطائف",
    img: "c07",
    photos: photoSet(4),
    video: "لحظات التخرج — 3 دقائق",
    views: 2650,
    visibility: "عام",
    summary: "حفل تخرج دفعة 1448، لحظات التكريم ورمي القبعات.",
  },
  {
    slug: "bandar-wedding",
    eventId: "e00",
    title: "حفل زواج الشاب بندر",
    type: "زواج",
    date: "2026-11-19",
    city: "جدة",
    img: "c10",
    photos: photoSet(3),
    video: "فيلم الحفل — 6 دقائق",
    views: 3900,
    visibility: "عام",
    summary: "زواج الشاب بندر في قاعة اللؤلؤة بجدة.",
  },
  {
    slug: "tribal-raniyah",
    eventId: "e11",
    title: "حفل عائلة آل سالم",
    type: "مناسبة عائلية",
    date: "2026-12-11",
    city: "رنية",
    img: "c12",
    photos: photoSet(2),
    video: "العرضة كاملة — 12 دقيقة",
    views: 0,
    visibility: "مخفي",
    summary: "حفل عائلي في رنية، تغطية فيديو وفوتوغراف.",
  },
];

export const coverageBySlug = (s: string) => COVERAGES.find((c) => c.slug === s);
export const publicCoverages = () => COVERAGES.filter((c) => c.visibility === "عام");

export type ReqStatus = "جديد" | "تواصلت" | "مؤكد" | "اعتذرت";
export interface BookingRequest {
  id: string;
  name: string;
  phone: string;
  type: EventType;
  date: string;
  city: string;
  venue: string;
  notes: string;
  source: "نموذج الموقع" | "واتساب مباشر" | "إضافة يدوية";
  createdAt: string; // نص نسبي
  status: ReqStatus;
  local?: boolean;
}

export const REQUESTS: BookingRequest[] = [
  {
    id: "r1",
    name: "أبو سعود",
    phone: "05xxxxxx11",
    type: "زواج",
    date: "2026-12-24",
    city: "الطائف",
    venue: "قاعة الماسة",
    notes: "الحفل من 9 لين 1 الليل، نبي درون",
    source: "نموذج الموقع",
    createdAt: "قبل ساعتين",
    status: "جديد",
  },
  {
    id: "r2",
    name: "خالد",
    phone: "05xxxxxx12",
    type: "ملكة",
    date: "2027-01-02",
    city: "الطائف",
    venue: "البيت",
    notes: "تغطية سناب بس",
    source: "واتساب مباشر",
    createdAt: "أمس",
    status: "جديد",
  },
  {
    id: "r3",
    name: "جمعية نماء",
    phone: "05xxxxxx13",
    type: "تغطية رسمية",
    date: "2027-01-20",
    city: "الطائف",
    venue: "مركز الملك فهد الثقافي",
    notes: "يبون عرض سعر رسمي باسم الجمعية",
    source: "نموذج الموقع",
    createdAt: "قبل 3 أيام",
    status: "تواصلت",
  },
  {
    id: "r4",
    name: "محمد",
    phone: "05xxxxxx14",
    type: "زواج",
    date: "2027-01-28",
    city: "الرياض",
    venue: "لم تحدد",
    notes: "",
    source: "نموذج الموقع",
    createdAt: "قبل 4 أيام",
    status: "تواصلت",
  },
  {
    id: "r5",
    name: "أبو ريان",
    phone: "05xxxxxx15",
    type: "زواج",
    date: "2026-12-17",
    city: "الطائف",
    venue: "قاعة الوسام",
    notes: "",
    source: "واتساب مباشر",
    createdAt: "قبل أسبوع",
    status: "اعتذرت",
  },
];

export const REVIEWS = [
  { name: "أبو فيصل", event: "زواج", text: "تعامل راقي وتسليم قبل الموعد، والفيلم طلع أحلى من المتوقع.", stars: 5 },
  { name: "مطعم سنبلة", event: "تغطية رسمية", text: "الإعلان جاب لنا زحمة أول أسبوع. شغل مرتب ومواعيد مضبوطة.", stars: 5 },
  { name: "أبو سالم", event: "مناسبة عائلية", text: "الصور والفيديو وصلت للأهل كلهم من رابط واحد. شغل مرتب.", stars: 5 },
  { name: "أبو سلطان", event: "زواج", text: "صفحة الحفل والروابط سهلت علينا نوزع الصور على الأهل.", stars: 4 },
];

export const PARTNERS = [
  { name: "قاعة الماسة", kind: "قاعة", code: "" },
  { name: "مراسم الطائف للضيافة", kind: "ضيافة", code: "MUBARAK10" },
  { name: "ورود السحاب", kind: "تنسيق ورد", code: "" },
  { name: "مطبعة الكرت", kind: "دعوات وطباعة", code: "BM15" },
];

export const STATS = {
  coverages: 1248,
  cities: 23,
  thisYear: 186,
  years: 9,
  byType: [
    { label: "زواجات", n: 742 },
    { label: "مناسبات عائلية", n: 214 },
    { label: "ملكات", n: 168 },
    { label: "تغطيات رسمية وعقارية", n: 124 },
  ],
  topCities: [
    { label: "الطائف", n: 690 },
    { label: "تربة", n: 162 },
    { label: "رنية", n: 118 },
    { label: "الخرمة", n: 104 },
    { label: "الرياض", n: 71 },
  ],
};

export const VISITS = {
  week: [
    { d: "السبت", v: 412 },
    { d: "الأحد", v: 380 },
    { d: "الاثنين", v: 455 },
    { d: "الثلاثاء", v: 520 },
    { d: "الأربعاء", v: 690 },
    { d: "الخميس", v: 1120 },
    { d: "الجمعة", v: 980 },
  ],
  sources: [
    { label: "سناب شات", n: 58 },
    { label: "واتساب", n: 21 },
    { label: "قوقل", n: 12 },
    { label: "تيك توك", n: 9 },
  ],
  funnel: { visits: 4557, formOpened: 312, sent: 64, confirmed: 19 },
};

export const MONTHS = [
  { label: "جمادى الأولى", income: 28400, expense: 4100 },
  { label: "جمادى الآخرة", income: 36900, expense: 5200 },
  { label: "رجب (حتى الآن)", income: 18200, expense: 2300 },
];

export const GENERAL_EXPENSES = [
  { label: "اشتراك أدوبي", amount: 260, date: "2026-12-01" },
  { label: "بطاريات وذواكر", amount: 640, date: "2026-12-06" },
  { label: "صيانة الدرون", amount: 450, date: "2026-12-09" },
];
