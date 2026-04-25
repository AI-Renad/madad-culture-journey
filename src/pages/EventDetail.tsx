import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Clock, Star, Check, Award, Stamp } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import potteryImg from "@/assets/events/event-pottery.jpg";
import sealPalm from "@/assets/stamps/seal-palm.png";

const includes = [
  "جلسة تعريفية بتاريخ الفخار النجدي",
  "ورشة عملية على دولاب الفخار",
  "قطعة فخارية من تصميمكِ تأخذينها معكِ",
  "ختم رقمي حصري في جوازكِ الثقافي",
  "ضيافة من القهوة السعودية والتمر",
];

const EventDetail = () => {
  return (
    <Layout>
      {/* Cover */}
      <section className="container pt-8">
        <nav className="text-xs text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">الرئيسية</Link>
          <span className="mx-2">/</span>
          <Link to="/event-detail" className="hover:text-primary">الفعاليات</Link>
          <span className="mx-2">/</span>
          <span className="text-primary">ورشة صناعة الفخار</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 paper-card overflow-hidden">
            <div className="h-72 md:h-96 overflow-hidden">
              <img src={potteryImg} alt="ورشة الفخار" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="text-xs text-secondary tracking-[0.3em] mb-1">فعالية حرفية</div>
              <h1 className="font-display text-3xl md:text-4xl text-primary">ورشة صناعة الفخار النجدي</h1>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4 text-secondary" /> 31 مايو 2026</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-secondary" /> 4:00 - 7:00 م</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-secondary" /> الدرعية - الرياض</span>
                <span className="inline-flex items-center gap-1.5"><Users className="w-4 h-4 text-secondary" /> 12 مقعد</span>
              </div>

              <div className="divider-orn my-6" />

              <h2 className="font-bold text-primary text-lg">عن التجربة</h2>
              <p className="mt-2 text-foreground/80 leading-8">
                انغمسي في تجربة حرفية أصيلة تتعرفين فيها على تاريخ الفخار النجدي وأدواته
                التقليدية، ثم تعملين على دولاب الفخار لصنع قطعتكِ الخاصة بإشراف حرفي محترف.
                في نهاية الورشة تحصلين على ختم "الحرف التقليدية" لإضافته إلى جوازكِ الثقافي.
              </p>

              <h3 className="font-bold text-primary text-lg mt-6">ما يشمله سعر التذكرة</h3>
              <ul className="mt-3 grid sm:grid-cols-2 gap-2">
                {includes.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking sidebar */}
          <aside className="paper-card p-6 h-fit lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-muted-foreground">سعر التذكرة</div>
                <div className="text-3xl font-bold text-primary">120 <span className="text-base font-normal text-muted-foreground">ر.س</span></div>
              </div>
              <div className="flex items-center gap-1 text-secondary text-sm">
                <Star className="w-4 h-4 fill-current" /> 4.9
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <label className="text-xs font-bold text-muted-foreground">التاريخ</label>
              <select className="w-full bg-paper-2 border border-border rounded-lg px-3 py-2.5 text-sm">
                <option>الأحد 31 مايو 2026</option>
                <option>السبت 7 يونيو 2026</option>
                <option>الجمعة 13 يونيو 2026</option>
              </select>

              <label className="text-xs font-bold text-muted-foreground">عدد المقاعد</label>
              <div className="flex items-center justify-between border border-border rounded-lg px-3 py-2 bg-paper-2">
                <button className="w-7 h-7 rounded-md bg-card border border-border">−</button>
                <span className="font-bold">1</span>
                <button className="w-7 h-7 rounded-md bg-card border border-border">+</button>
              </div>
            </div>

            <button className="btn-green w-full mt-5 justify-center">
              احجزي الآن
            </button>
            <Link to="/passport" className="btn-outline-green w-full mt-2 justify-center">
              <Stamp className="w-4 h-4" /> عرض الجواز
            </Link>

            <div className="mt-5 paper-card bg-paper-2/60 p-4 text-center">
              <img src={sealPalm} alt="ختم الفعالية" className="w-16 mx-auto animate-stamp-in" />
              <div className="mt-2 text-xs text-secondary font-bold tracking-wider">ختم الحرف التقليدية</div>
              <div className="text-[11px] text-muted-foreground">يُضاف لجوازكِ بعد إكمال الورشة</div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground">
              <div className="paper-card p-2"><Award className="w-4 h-4 mx-auto text-secondary" /> +50 نقطة</div>
              <div className="paper-card p-2"><Stamp className="w-4 h-4 mx-auto text-secondary" /> ختم نادر</div>
              <div className="paper-card p-2"><Users className="w-4 h-4 mx-auto text-secondary" /> 12 مقعد</div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="container py-14">
        <SectionTitle>فعاليات مشابهة</SectionTitle>
        <div className="text-center text-muted-foreground text-sm">
          <Link to="/regions" className="btn-outline-green">تصفح كل الفعاليات ←</Link>
        </div>
      </section>
    </Layout>
  );
};
export default EventDetail;
