import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Camera, Heart, Share2, ChevronLeft, Calendar, MapPin, Diamond, Award } from "lucide-react";
import Layout from "@/components/Layout";
import passportImg from "@/assets/decor/passport-spread.png";
import passportGreen from "@/assets/stamps/passport-green.png";

import s1 from "@/assets/stamps/stamp-castle1.png";
import s2 from "@/assets/stamps/stamp-mosque.png";
import s3 from "@/assets/stamps/stamp-tomb.png";
import s4 from "@/assets/stamps/stamp-mountain1.png";
import s5 from "@/assets/stamps/stamp-mountain2.png";
import s6 from "@/assets/stamps/stamp-castle2.png";
import l1 from "@/assets/stamps/lock1.png";
import l2 from "@/assets/stamps/lock2.png";
import l3 from "@/assets/stamps/lock3.png";
import l4 from "@/assets/stamps/lock4.png";
import l5 from "@/assets/stamps/lock5.png";
import l6 from "@/assets/stamps/lock6.png";

const stamps = [
  { img: s1, name: "الرياض",     status: "earned" },
  { img: s2, name: "العلا",       status: "earned" },
  { img: s3, name: "عسير",        status: "earned" },
  { img: s4, name: "الأحساء",     status: "earned" },
  { img: s5, name: "جدة",         status: "earned" },
  { img: s6, name: "الطائف",      status: "progress" },
  { img: l1, name: "تبوك",        status: "locked" },
  { img: l2, name: "القصيم",      status: "locked" },
  { img: l3, name: "جازان",       status: "locked" },
  { img: l4, name: "نجران",       status: "locked" },
  { img: l5, name: "الباحة",      status: "locked" },
  { img: l6, name: "الشمالية",    status: "rare" },
];

const tabs = ["أختام المناطق", "أختام الحرف", "أختام التجارب", "أختام الإنجازات", "أختام نادرة"];

const Passport = () => {
  const reduced = useReducedMotion();
  const enter = (i = 0) =>
    reduced
      ? { initial: false, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.55, ease: "easeOut" as const, delay: i * 0.05 },
        };

  return (
    <Layout>
      <section className="container py-8 md:py-12">
        <motion.div {...enter()} className="text-center mb-8">
          <div className="text-xs text-secondary tracking-[0.3em]">رحلتكِ بختمٍ يُحكى</div>
          <h1 className="font-display text-3xl md:text-5xl text-primary mt-2">جوازكِ الثقافي</h1>
          <p className="text-muted-foreground mt-2 text-sm">كل تجربة.. تترك أثرًا وتضيف ختمًا جديدًا.</p>
        </motion.div>

        {/* Passport spread */}
        <motion.div
          {...enter()}
          whileHover={reduced ? undefined : { y: -4, transition: { duration: 0.3 } }}
          className="relative paper-card p-4 md:p-8 bg-gradient-paper overflow-hidden"
          style={{ boxShadow: "var(--shadow-lift)" }}
        >
          <div className="grid lg:grid-cols-3 gap-6 items-center">
            {/* Left: stamps grid */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div className="flex flex-wrap gap-2">
                  {tabs.map((t, i) => (
                    <button
                      key={t}
                      className={`text-xs px-3 py-2 rounded-lg border ${
                        i === 0
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card border-border text-foreground/70 hover:border-secondary"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="paper-card bg-paper-2/50 p-4 md:p-6">
                <div className="flex justify-between items-center text-xs text-muted-foreground mb-3">
                  <span>تقدم الرحلة: 5 / 13 منطقة</span>
                  <span className="text-secondary font-bold">68% إنجاز</span>
                </div>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: reduced ? 0 : 0.06 } },
                  }}
                  className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
                >
                  {stamps.map((s) => (
                    <motion.div
                      key={s.name}
                      variants={{
                        hidden: { opacity: 0, scale: 0.7, rotate: -6 },
                        show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
                      }}
                      whileHover={reduced ? undefined : { scale: 1.06, rotate: -2 }}
                      className={`relative flex flex-col items-center text-center p-2 rounded-xl ${
                        s.status === "earned"
                          ? "bg-paper border border-secondary/40 shadow-soft"
                          : s.status === "progress"
                          ? "bg-gold/10 border border-secondary/60 shadow-soft"
                          : s.status === "rare"
                          ? "bg-gradient-gold/10 border border-secondary"
                          : "bg-paper-2 border border-dashed border-border opacity-70"
                      }`}
                    >
                      <img
                        src={s.img}
                        alt={s.name}
                        className="w-14 h-14 object-contain"
                        style={{ mixBlendMode: "multiply" }}
                      />
                      <div className="text-[11px] mt-1 font-bold text-primary">{s.name}</div>
                      <div className="text-[9px] mt-0.5 text-muted-foreground">
                        {s.status === "earned" && "مكتسب"}
                        {s.status === "progress" && "قيد التقدم"}
                        {s.status === "rare" && "نادر"}
                        {s.status === "locked" && "مقفل"}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Right: identity */}
            <motion.div {...enter(0.2)} className="paper-card p-5 bg-paper">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-green border-2 border-secondary/60 flex items-center justify-center text-paper font-bold text-xl">
                    أم
                  </div>
                  <button className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-secondary text-primary-foreground flex items-center justify-center">
                    <Camera className="w-3 h-3" />
                  </button>
                </div>
                <div>
                  <div className="font-bold text-primary">أماني محمد محمود</div>
                  <div className="text-xs text-muted-foreground">مستكشفة ثقافية</div>
                  <div className="mt-1 text-[10px] inline-block px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-bold">
                    سفيرة الثقافة
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 mt-4 text-center">
                <div>
                  <div className="text-xl font-bold text-primary">68%</div>
                  <div className="text-[10px] text-muted-foreground">نسبة الإنجاز</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">17</div>
                  <div className="text-[10px] text-muted-foreground">إجمالي الأختام</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">3</div>
                  <div className="text-[10px] text-muted-foreground">المستوى</div>
                </div>
              </div>

              <img src={passportGreen} alt="جواز" className="w-24 mx-auto mt-3" />
              <div className="text-center text-[10px] text-muted-foreground mt-1">
                MDAD-2026-1568
              </div>
            </motion.div>
          </div>

          {/* Action row */}
          <div className="mt-6 flex flex-wrap gap-3 justify-between items-center">
            <div className="flex gap-2">
              <button className="btn-outline-green text-sm py-2"><Heart className="w-4 h-4" /> أضف للمفضلة</button>
              <button className="btn-outline-green text-sm py-2"><Share2 className="w-4 h-4" /> مشاركة</button>
            </div>
            <Link to="/regions" className="btn-green">
              استمري في رحلتكِ <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : 0.08 } } }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: Calendar, n: "6", t: "الفعاليات المحجوزة" },
            { icon: MapPin,  n: "5", t: "المناطق المكتشفة" },
            { icon: Diamond, n: "2", t: "أختام نادرة" },
            { icon: Award,   n: "2,450", t: "النقاط الثقافية" },
          ].map((c) => (
            <motion.div
              key={c.t}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="paper-card p-5 text-center"
            >
              <c.icon className="w-6 h-6 text-secondary mx-auto" />
              <div className="text-2xl font-bold text-primary mt-2">{c.n}</div>
              <div className="text-xs text-muted-foreground mt-1">{c.t}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent achievements */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl text-primary">إنجازاتكِ الأخيرة</h2>
            <Link to="/rewards" className="text-sm text-secondary hover:underline">عرض كل الإنجازات</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "ختم الرياض", note: "منطقة الرياض", img: s1 },
              { name: "رحلة العلا الترائية", note: "تجربة ثقافية", img: s2 },
              { name: "ورشة الفخار", note: "حرفة يدوية", img: s3 },
              { name: "ختم الأحساء", note: "منطقة الأحساء", img: s4 },
            ].map((a) => (
              <div key={a.name} className="paper-card p-4 flex items-center gap-3 paper-card-hover">
                <img
                  src={a.img}
                  alt=""
                  className="w-12 h-12 object-contain"
                  style={{ mixBlendMode: "multiply" }}
                />
                <div>
                  <div className="font-bold text-primary text-sm">{a.name}</div>
                  <div className="text-[11px] text-muted-foreground">{a.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative passport image */}
        <div className="mt-12 paper-card overflow-hidden">
          <img src={passportImg} alt="عرض الجواز الثقافي" className="w-full" />
        </div>
      </section>
    </Layout>
  );
};
export default Passport;