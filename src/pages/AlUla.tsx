import { Link } from "react-router-dom";
import { MapPin, Calendar, Users, Star, Stamp } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import EventCard from "@/components/EventCard";
import { featuredEvents } from "@/data/content";
import alulaImg  from "@/assets/regions/region-alula.jpg";
import scenery1  from "@/assets/regions/region-alula-alt.jpg";
import scenery2  from "@/assets/regions/region-alula-night.jpg";
import scenery3  from "@/assets/regions/scene-alley-night.jpg";
import sealPalm  from "@/assets/stamps/seal-palm.png";

const stats = [
  { k: "10", v: "تجارب ثقافية" },
  { k: "4.9", v: "تقييم الزوار" },
  { k: "120k+", v: "زائر سنويًا" },
  { k: "23°C", v: "متوسط الحرارة" },
];

const highlights = [
  { title: "الحجر (مدائن صالح)", text: "موقع التراث العالمي وأول مواقع اليونسكو في المملكة.", img: scenery1 },
  { title: "البلدة القديمة",      text: "أزقة من الطين تحكي قرونًا من الحياة في الواحة.",       img: scenery2 },
  { title: "جبل الفيل",            text: "تشكيل صخري طبيعي يأسر الناظرين عند الغروب.",          img: scenery3 },
];

const Alula = () => {
  return (
    <Layout>
      {/* Cover */}
      <section className="relative h-[42vh] md:h-[55vh] overflow-hidden">
        <img src={alulaImg} alt="العلا" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/30 to-transparent" />
        <div className="container relative h-full flex items-end pb-8">
          <div className="paper-card px-6 py-5 max-w-2xl backdrop-blur bg-paper/85">
            <div className="text-xs text-secondary tracking-[0.3em] mb-1">منطقة ثقافية</div>
            <h1 className="font-display text-4xl md:text-5xl text-primary">العلا</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-2">
              رحلة عبر الزمن بين الجبال والآثار الحضارية العريقة، حيث تلتقي الأنباط بالعصر الحديث.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container -mt-8 relative z-10">
        <div className="paper-card grid grid-cols-2 md:grid-cols-4 divide-x divide-border/60 rtl:divide-x-reverse">
          {stats.map((s) => (
            <div key={s.v} className="p-5 text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">{s.k}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="container py-14 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <SectionTitle kicker="عن المنطقة">قصة العلا</SectionTitle>
          <p className="text-foreground/80 leading-8">
            العلا واحة تاريخية تقع شمال غرب المملكة العربية السعودية، وتعدّ متحفًا مفتوحًا
            يجمع بين عظمة الحضارات القديمة وروعة الطبيعة. من مقابر الحجر النبطية إلى البلدة
            القديمة وأزقتها الطينية، تختصر العلا آلاف السنين من تاريخ شبه الجزيرة العربية.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/event-detail" className="btn-green"><Calendar className="w-4 h-4" /> احجزي تجربة</Link>
            <Link to="/passport" className="btn-outline-green"><Stamp className="w-4 h-4" /> ختم العلا</Link>
          </div>
        </div>
        <aside className="paper-card p-5">
          <h4 className="font-bold text-primary flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> مميزات الزيارة</h4>
          <ul className="mt-3 text-sm text-foreground/80 space-y-2">
            <li className="flex gap-2"><MapPin className="w-4 h-4 text-secondary mt-0.5" /> 6 مواقع تراث عالمي</li>
            <li className="flex gap-2"><Users className="w-4 h-4 text-secondary mt-0.5" /> جولات بمرشدين محليين</li>
            <li className="flex gap-2"><Calendar className="w-4 h-4 text-secondary mt-0.5" /> فعاليات موسمية شهرية</li>
            <li className="flex gap-2"><Stamp className="w-4 h-4 text-secondary mt-0.5" /> 4 أختام يمكن جمعها</li>
          </ul>
          <div className="mt-4 flex items-center justify-center">
            <img src={sealPalm} alt="ختم العلا" className="w-20 animate-stamp-in" />
          </div>
        </aside>
      </section>

      {/* Highlights */}
      <section className="container pb-14">
        <SectionTitle>أبرز المعالم</SectionTitle>
        <div className="grid md:grid-cols-3 gap-5">
          {highlights.map((h) => (
            <div key={h.title} className="paper-card paper-card-hover overflow-hidden">
              <div className="h-44 overflow-hidden bg-muted">
                <img src={h.img} alt={h.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-primary">{h.title}</h3>
                <p className="text-sm text-muted-foreground mt-1.5 leading-7">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Events in region */}
      <section className="container pb-16">
        <SectionTitle kicker="حدد موعدكِ">فعاليات في العلا</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredEvents.map((e) => <EventCard key={e.slug} {...e} />)}
        </div>
      </section>
    </Layout>
  );
};
export default Alula;
