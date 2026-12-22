// Facts for the homepage. Source: veon/client.json (B-F001…B-F010, company.contacts) and the object cards
// on the client's current site (address, customer, area, status exactly as published there).

export const NOTE = "Розділ у розробці";

export const contacts = {
  phoneMain: { label: "+38 067 500-999-5", href: "tel:+380675009995" },
  phoneCity: { label: "+38 (032) 232-56-57", href: "tel:+380322325657" },
  email: "office@gbg.lviv.ua",
  office: "м. Львів, вул. Рудненська, 34",
  officeShort: "вул. Рудненська, 34",
  routeHref: "https://www.google.com/maps/dir/?api=1&destination=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%20%D0%B2%D1%83%D0%BB.%20%D0%A0%D1%83%D0%B4%D0%BD%D0%B5%D0%BD%D1%81%D1%8C%D0%BA%D0%B0%2C%2034",
  sales: "вул. Зелена, 186",
  salesHours: "Пн–Пт 10:00–18:00",
  facebook: "https://www.facebook.com/gbglviv",
} as const;

export const mailto = (subject: string) =>
  `mailto:${contacts.email}?subject=${encodeURIComponent(subject)}`;

export const company = {
  name: "Галицька будівельна гільдія",
  legal: "ТОВ «Галицька будівельна гільдія»",
  edrpou: "37831898",
  founded: 2011,
  declaration: "021300/23",
};

export const portfolio = { total: 63, residential: 41, public: 12, industrial: 10, done: 35, building: 26 };

export type ObjType = "residential" | "public" | "industrial";
export const typeLabel: Record<ObjType, string> = {
  residential: "Житловий",
  public: "Громадський",
  industrial: "Промисловий",
};

export interface Img { base: string; widths: number[]; w: number; h: number; render: boolean; }
export interface Obj {
  id: string;
  name: string;
  type: ObjType;
  customer?: string;
  address?: string;
  area?: string;
  done: boolean;
  img?: Img;
}

export const lead: Obj = {
  id: "bmw",
  name: "Адміністративна будівля з автосалоном BMW",
  type: "public",
  customer: "ТзОВ «Баварія Львів»",
  address: "Львів, вул. Кульпарківська, 226",
  done: false,
  img: { base: "bmw-kulparkivska", widths: [640, 1000], w: 1000, h: 562, render: true },
};

export const pair: Obj[] = [
  {
    id: "uku-gurtozhytok",
    name: "Студентський гуртожиток Українського Католицького Університету",
    type: "public",
    customer: "УКУ",
    done: false,
    img: { base: "uku-gurtozhytok", widths: [480, 843], w: 843, h: 562, render: true },
  },
  {
    id: "protek-sklad-1",
    name: "Склад №1, СТО та адміністративно-побутовий корпус",
    type: "industrial",
    customer: "ТзОВ «Про Тек Вікна Україна»",
    address: "Рясне-Руська сільрада, Яворівський р-н",
    area: "18 000",
    done: true,
    img: { base: "protek-sklad-1", widths: [480, 670], w: 670, h: 447, render: false },
  },
];

export const rail: Obj[] = [
  {
    id: "uku-irc",
    name: "Інформаційно-ресурсний центр ім. митрополита Андрея Шептицького при УКУ",
    type: "public",
    customer: "УКУ",
    address: "м. Львів, вул. Стрийська",
    area: "6200",
    done: false,
    img: { base: "uku-irc", widths: [480, 792], w: 792, h: 528, render: true },
  },
  {
    id: "radekhiv",
    name: "Реконструкція Радехівського цукрового заводу",
    type: "industrial",
    customer: "ТзОВ «Радехівський цукор»",
    address: "с. Павлівка Львівської обл.",
    done: true,
  },
  {
    id: "zhk-novyi",
    name: "Наступна черга ЖК «Новий»",
    type: "residential",
    customer: "ТзОВ «Метгал»",
    address: "Львів, вул. Стрийська, 195",
    done: false,
    img: { base: "zhk-novyi", widths: [480, 825], w: 825, h: 550, render: true },
  },
  {
    id: "tc-vam",
    name: "Торговий центр «ВАМ»",
    type: "public",
    customer: "ТзОВ «Пам'ять»",
    address: "м. Львів, вул. Широка",
    area: "2600",
    done: true,
    img: { base: "tc-vam", widths: [480, 681], w: 681, h: 454, render: false },
  },
  {
    id: "zhk-mone",
    name: "Житловий комплекс «Моне»",
    type: "residential",
    customer: "Будівельна корпорація «Ріел»",
    address: "м. Львів, вул. Замарстинівська, 233",
    area: "7344",
    done: true,
    img: { base: "zhk-mone", widths: [480, 510], w: 510, h: 340, render: true },
  },
  {
    id: "malekhiv",
    name: "Складське приміщення в с. Малехів",
    type: "industrial",
    address: "с. Малехів, Львівська обл.",
    area: "1000",
    done: true,
  },
];

export const stages = [
  { id: "ozdoblennia", name: "Оздоблення", works: ["Внутрішнє та зовнішнє оздоблення будівель"] },
  { id: "obolonka", name: "Оболонка", works: ["Влаштування стін та дахів з сандвіч-панелей", "Влаштування м'яких покрівель з руберойду та ПВХ-мембрани"] },
  {
    id: "karkas",
    name: "Каркас",
    works: [
      "Влаштування монолітних залізобетонних конструкцій",
      "Монтаж збірних залізобетонних конструкцій",
      "Монтаж металоконструкцій",
      "Мурування стін з цегли, піно- та газоблоків",
    ],
  },
  { id: "nulovyi-tsykl", name: "Нульовий цикл", works: ["Земляні роботи"] },
];

export const housing: { name: string; place?: string; status?: string }[] = [
  { name: "Апарт-комплекс Kristal Plaza", place: "вул. Панаса Мирного", status: "зданий у II кв. 2023" },
  { name: "Житловий будинок клубного типу «Park Inn»", place: "вул. Ярославенка" },
  { name: "ЖК «Паркові вежі»", place: "вул. Торф'яна" },
  { name: "ЖК на вул. Городоцькій, 257" },
  { name: "Таунхауси «Міські вілли на Пасічній»" },
];

export const vacancies = [
  "електрик дільниці",
  "тесля-опалубник",
  "арматурник",
  "столяр",
  "зварювальник",
  "монтажник металоконструкцій",
  "муляр",
];

export const nav = [
  { href: "#obiekty", label: "Об'єкти" },
  { href: "#posluhy", label: "Послуги" },
  { href: "#kompaniia", label: "Компанія" },
  { href: "#zhytlo", label: "Житло" },
  { href: "#kontakty", label: "Контакти" },
];
