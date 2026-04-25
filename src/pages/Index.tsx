import { Link } from "react-router-dom";
import { MapPin, Calendar, Users, Stamp, Gift, Award, BookOpen } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import RegionCard from "@/components/RegionCard";
import EventCard from "@/components/EventCard";
import { regions, featuredEvents } from "@/data/content";
import heroImg from "@/assets/decor/hero-illustration.png";
import bookImg from "@/assets/decor/passport-spread.png";
import sealPalm from "@/assets/stamps/seal-palm.png";
import badgeGreen from "@/assets/stamps/badge-green.png";
import badgeRed from "@/assets/stamps/badge-red.png";
import badgeGold from "@/assets/stamps/badge-gold.png";
import productRug from "@/assets/products/rug-small.png";
import productCoffee from "@/assets/products/coffee.png";
import productJournal from "@/assets/products/journal.png";
import productCastle from "@/assets/products/model-castle.png";

const steps = [
  { n: 1, title: "اكتشفي المنطقة", text: "تعرّفي على المناطق الثقافية وتجاربها.", icon: MapPin },
  { n: 2, title: "احجزي الفعالية", text: "اختاري الفعالية المناسبة لكِ بسهولة.", icon: Calendar },
  { n: 3, title: "شاركي في التجربة", text: "شاركي في الفعاليات واستمتعي بالتجربة.", icon: Users },
  { n: 4, title: "احصلي على الختم", text: "احصلي على ختم فريد لكل تجربة.", icon: Stamp },
  { n: 5, title: "اجمعي المكافآت", text: "ارفعي رصيدك واحصلي على مكافآت حصرية.", icon: Gift },
];

const products = [
  { name: "قطعة سدو أصلية", price: "199 ر.س", image: productRug },
  { name: "دفتر تراثي",     price: "79 ر.س",  image: productJournal },
  { name: "كوب قهوة سعودية",price: "59 ر.س",  image: productCoffee },
  { name: "ملصقات فنية",    price: "29 ر.س",  image: productCastle },
];

const Index = () => {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container py-10 md:py-16 grid lg:grid-cols-2 items-center gap-10">

          {/* RIGHT: Image - text part hidden via overflow */}
          <div className="order-1 lg:order-2 relative">
            <div
              className="relative rounded-3xl overflow-hidden shadow-card"
              style={{ height: "420px" }}
            >
              <img
                src={heroImg}
                alt="مستكشفة ثقافية مع جوازها"
                className="absolute"
                style={{
                  mixBlendMode: "multiply",
                  width: "140%",
                  right: "-5%",
                  top: "0",
                }}
              />
            </div>
            <img src={badgeGreen} alt="" className="hidden md:block absolute -top-4 -right-4 w-16 animate-stamp-in" style={{ mixBlendMode: "multiply" }} />
            <img src={badgeGold}  alt="" className="hidden md:block absolute -bottom-4 -left-4 w-16 animate-stamp-in" style={{ animationDelay: ".2s", mixBlendMode: "multiply" }} />
            <img src={sealPalm}   alt="" className="hidden md:block absolute top-1/3 -left-6 w-14 animate-stamp-in" style={{ animationDelay: ".4s", mixBlendMode: "multiply" }} />
          </div>

          {/* LEFT: Text */}
          <div className="order-2 lg:order-1 text-center lg:text-right animate-fade-in-up">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.15]">
              اكتشفي ثقافتكِ،
              <br />
              <span className="text-secondary">وعيشيها</span> بختمٍ يُحكى.
            </h1>
            <p className="mt-5 text-foreground/75 leading-8 max-w-xl mx-auto lg:mx-0">
              منصة تفاعلية تعيد تقديم الثقافة السعودية كتجربة حية داخل البيئة الجامعية،
              استكشفي مناطق المملكة، احجزي الفعاليات، اجمعي الأختام، وارفعي رصيدك من المكافآت والإنجازات.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link to="/regions" className="btn-green">
                ابدئي رحلتكِ الثقافية <span>←</span>
              </Link>
              <Link to="/passport" className="btn-outline-green">
                <MapPin className="w-4 h-4" /> عرض جوازي
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container py-14">
        <SectionTitle kicker="رحلتكِ في 5 خطوات">كيف تعمل المنصة؟</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="paper-card p-5 text-center relative">
              <div className="absolute -top-3 right-1/2 translate-x-1/2 w-7 h-7 rounded-full bg-secondary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-soft">
                {s.n}
              </div>
              <div className="mt-3 inline-flex w-12 h-12 rounded-full bg-primary/10 text-primary items-center justify-center mx-auto">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-primary mt-3 text-sm md:text-base">{s.title}</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-6">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REGIONS */}
      <section className="container py-10">
        <SectionTitle kicker="استكشفي">المناطق الثقافية</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {regions.slice(0, 4).map((r) => (
            <RegionCard key={r.slug} region={r} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/regions" className="btn-outline-green">عرض كل المناطق ←</Link>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="container py-14">
        <SectionTitle kicker="انضمي إلينا">الفعاليات المميزة</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredEvents.map((e) => (
            <EventCard key={e.slug} {...e} />
          ))}
        </div>
      </section>

      {/* PASSPORT TEASER */}
      <section className="container py-14">
        <div className="paper-card p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center bg-gradient-paper">
          <div>
            <div className="ornament mb-3"><span className="text-xs tracking-[0.3em]">ختمكِ يحكي قصتكِ</span></div>
            <h2 className="font-display text-3xl md:text-4xl text-primary">الجواز الثقافي</h2>
            <p className="mt-3 text-foreground/75 leading-8">
              كل تجربة تُضيف ختمًا جديدًا إلى رحلتكِ الثقافية. اجمعي الأختام، تابعي تقدمكِ،
              وافتحي شارات نادرة عند إكمال إحدى التجارب.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="paper-card p-3 text-center">
                <div className="text-2xl font-bold text-secondary">68%</div>
                <div className="text-[11px] text-muted-foreground">نسبة الإنجاز</div>
              </div>
              <div className="paper-card p-3 text-center">
                <div className="text-2xl font-bold text-primary">17</div>
                <div className="text-[11px] text-muted-foreground">أختام محققة</div>
              </div>
              <div className="paper-card p-3 text-center">
                <div className="text-2xl font-bold text-primary">2,500</div>
                <div className="text-[11px] text-muted-foreground">نقطة إجمالية</div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link to="/passport" className="btn-green"><BookOpen className="w-4 h-4" /> عرض جوازي</Link>
              <Link to="/rewards" className="btn-outline-green"><Award className="w-4 h-4" /> المكافآت</Link>
            </div>
          </div>
          <div className="relative">
            <img src={bookImg} alt="الجواز الثقافي" className="w-full rounded-2xl border border-secondary/30 shadow-lift" />
            <img src={badgeRed} alt="" className="absolute -top-4 -left-4 w-14 animate-stamp-in" style={{ mixBlendMode: "multiply" }} />
          </div>
        </div>
      </section>

      {/* MARKET TEASER */}
      <section className="container py-14">
        <SectionTitle kicker="هدايا تراثية">السوق الثقافي</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <Link to="/marketplace" key={p.name} className="paper-card paper-card-hover overflow-hidden">
              <div className="h-36 bg-white overflow-hidden flex items-center justify-center">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain p-2"
                  style={{ mixBlendMode: "multiply" }}
                  loading="lazy"
                />
              </div>
              <div className="p-3">
                <div className="font-bold text-sm text-primary">{p.name}</div>
                <div className="text-xs text-secondary mt-1 font-bold">{p.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;