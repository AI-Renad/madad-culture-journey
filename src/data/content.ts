import alulaImg     from "@/assets/regions/region-alula.jpg";
import diriyahImg   from "@/assets/regions/region-diriyah.jpg";
import asirImg      from "@/assets/regions/region-asir.jpg";
import jeddahImg    from "@/assets/regions/region-jeddah.jpg";
import taifImg      from "@/assets/regions/region-taif.jpg";
import riyadhImg    from "@/assets/regions/region-riyadh.jpg";
import ahsaImg      from "@/assets/regions/region-ahsa.jpg";
import najranImg    from "@/assets/regions/region-najran.jpg";
import northernImg  from "@/assets/regions/region-northern.jpg";
import easternImg   from "@/assets/regions/region-eastern.jpg";

import evtPottery       from "@/assets/events/event-pottery.jpg";
import evtSadu          from "@/assets/events/event-sadu.jpg";
import evtCoffee        from "@/assets/events/event-coffee.jpg";
import evtStorytelling  from "@/assets/events/event-storytelling.jpg";

export type Region = {
  slug: string;
  name: string;
  tagline: string;
  experiences: number;
  stamp: string;
  image: string;
  /** Optional dedicated route. Defaults to /alula until per-region pages exist. */
  href?: string;
};

export const regions: Region[] = [
  { slug: "riyadh",   name: "الرياض",          tagline: "قلب المملكة وتراث العمارة النجدية الأصيلة وقصور الطين.",  experiences: 12, stamp: "ختم العمارة النجدية", image: riyadhImg },
  { slug: "alula",    name: "العلا",            tagline: "رحلة عبر الزمن بين الجبال ومقابر الحجر النبطية الشامخة.",  experiences: 10, stamp: "ختم مدائن صالح",     image: alulaImg,  href: "/alula" },
  { slug: "asir",     name: "عسير",             tagline: "ألوان وهوية وفنون شعبية وقرى ملوّنة على جبال السروات.",    experiences: 9,  stamp: "ختم رجال ألمع",      image: asirImg },
  { slug: "eastern",  name: "المنطقة الشرقية",  tagline: "تراث بحري وسفن خشبية على ضفاف الخليج العربي.",            experiences: 9,  stamp: "ختم البحر",          image: easternImg },
  { slug: "jeddah",   name: "جدة التاريخية",    tagline: "رواشين خشبية وبيوت مرجانية تحفظ ذاكرة المكان.",            experiences: 8,  stamp: "ختم الرواشين",       image: jeddahImg },
  { slug: "taif",     name: "الطائف",           tagline: "ورد طائفي ومزارع وحكايات في عبق جبال الحجاز.",             experiences: 7,  stamp: "ختم ورد الطائف",     image: taifImg },
  { slug: "diriyah",  name: "الدرعية",          tagline: "مهد الدولة السعودية وحكاية الطين الذهبي في حي الطريف.",     experiences: 8,  stamp: "ختم الطريف",         image: diriyahImg },
  { slug: "ahsa",     name: "الأحساء",          tagline: "أكبر واحة نخيل في العالم وعيون متدفقة وقصر إبراهيم.",      experiences: 7,  stamp: "ختم الواحات",        image: ahsaImg },
  { slug: "najran",   name: "نجران",            tagline: "قصور طينية شامخة وحضارة الأخدود وبساتين النخيل.",          experiences: 6,  stamp: "ختم نجران",          image: najranImg },
  { slug: "northern", name: "الحدود الشمالية",  tagline: "قلاع تاريخية وامتداد الصحراء على درب الحجاج القديم.",       experiences: 5,  stamp: "ختم نادر",           image: northernImg },
];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  place: string;
  stamp: string;
  image: string;
};

export const featuredEvents: EventItem[] = [
  {
    slug: "pottery",
    title: "ورشة صناعة الفخار النجدي",
    date: "31 مايو 2026",
    place: "الدرعية - الرياض",
    stamp: "ختم الحرف التقليدية",
    image: evtPottery,
  },
  {
    slug: "sadu",
    title: "ورشة السدو المعاصر",
    date: "14 يونيو 2026",
    place: "مركز الحرف - أبها",
    stamp: "ختم النسيج التقليدي",
    image: evtSadu,
  },
  {
    slug: "saudi-coffee",
    title: "تجربة القهوة السعودية",
    date: "24 مايو 2026",
    place: "متحف القهوة - الرياض",
    stamp: "ختم القهوة السعودية",
    image: evtCoffee,
  },
  {
    slug: "storytelling",
    title: "ليلة الحكاية النجدية",
    date: "21 يونيو 2026",
    place: "مجلس الدرعية التراثي",
    stamp: "ختم الرواية الشفوية",
    image: evtStorytelling,
  },
];
