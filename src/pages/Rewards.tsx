import { Link } from "react-router-dom";
import { Award, Gift, Star, Trophy, Sparkles, ChevronLeft } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import badgeGreen from "@/assets/stamps/badge-green.png";
import badgeRed from "@/assets/stamps/badge-red.png";
import badgeGold from "@/assets/stamps/badge-gold.png";
import badgeSilver from "@/assets/stamps/badge-silver.png";
import sealPalm from "@/assets/stamps/seal-palm.png";
import sealBook from "@/assets/stamps/seal-book.png";
import sealMask from "@/assets/stamps/seal-mask.png";
import tote from "@/assets/stamps/tote.png";
import doorImg from "@/assets/stamps/door.png";

const tiers = [
  { name: "مستكشفة ثقافية", icon: badgeGreen, points: "0 - 1,000", desc: "بدايتكِ في رحلة الاكتشاف" },
  { name: "هاوية التراث",     icon: badgeSilver, points: "1,000 - 2,500", desc: "تعمقتِ في تجارب متنوعة" },
  { name: "سفيرة الثقافة",    icon: badgeGold, points: "2,500 - 5,000", desc: "وجه ثقافي معتمد", current: true },
  { name: "أسطورة المداد",     icon: badgeRed, points: "+5,000", desc: "مرتبة شرفية نادرة" },
];

const achievements = [
  { name: "مستكشفة نشطة",  icon: sealPalm, color: "bg-paper-2" },
  { name: "جامعة أختام",   icon: sealBook, color: "bg-paper-2" },
  { name: "مشاركة فعّالة", icon: sealMask, color: "bg-paper-2" },
  { name: "محبة التراث",   icon: badgeGreen, color: "bg-paper-2" },
];

const rewards = [
  { name: "حقيبة قماشية تراثية", points: 800, img: tote, available: true },
  { name: "تذكرة دخول مجانية",   points: 1500, img: doorImg, available: true },
  { name: "مجموعة دفاتر تراثية",  points: 2200, img: sealBook, available: false },
  { name: "زيارة VIP لمتحف",      points: 4000, img: badgeGold, available: false },
];

const Rewards = () => {
  return (
    <Layout>
      <section className="container py-10 md:py-14">
        <SectionTitle kicker="مكافآتكِ الثقافية">المكافآت والإنجازات</SectionTitle>

        {/* Top status card */}
        <div className="paper-card p-6 md:p-8 grid md:grid-cols-3 gap-6 items-center bg-gradient-paper">
          <div className="md:col-span-2">
            <div className="text-xs text-secondary tracking-[0.3em]">مستواكِ الحالي</div>
            <h3 className="font-display text-3xl text-primary mt-1">سفيرة الثقافة</h3>
            <p className="text-sm text-muted-foreground mt-1">استمري في جمع النقاط لتصلي إلى مرتبة أسطورة المداد!</p>
            <div className="mt-5">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>2,500 نقطة</span><span>5,000 نقطة</span>
              </div>
              <div className="h-3 bg-paper-2 rounded-full overflow-hidden border border-border">
                <div className="h-full bg-gradient-gold rounded-full" style={{ width: "50%" }} />
              </div>
              <div className="mt-2 text-xs text-primary font-bold">50% للوصول للمستوى التالي</div>
            </div>
          </div>
          <div className="text-center">
            <img src={badgeGold} alt="" className="w-24 mx-auto animate-stamp-in" />
            <div className="mt-2 text-2xl font-bold text-primary">2,500</div>
            <div className="text-xs text-muted-foreground">نقطة حالية</div>
          </div>
        </div>

        {/* Tiers */}
        <div className="mt-12">
          <SectionTitle>مستويات الرحلة</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiers.map((t) => (
              <div key={t.name} className={`paper-card p-5 text-center relative ${t.current ? "ring-2 ring-secondary" : ""}`}>
                {t.current && (
                  <span className="absolute -top-3 right-1/2 translate-x-1/2 bg-secondary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full">
                    المستوى الحالي
                  </span>
                )}
                <img src={t.icon} alt="" className="w-16 mx-auto" />
                <h4 className="font-bold text-primary mt-3">{t.name}</h4>
                <div className="text-xs text-secondary font-bold mt-1">{t.points}</div>
                <p className="text-[11px] text-muted-foreground mt-2 leading-6">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-12">
          <SectionTitle kicker="إنجازاتكِ">شارات حصلتِ عليها</SectionTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {achievements.map((a) => (
              <div key={a.name} className="paper-card p-5 text-center paper-card-hover">
                <img src={a.icon} alt="" className="w-14 mx-auto" />
                <div className="mt-3 font-bold text-primary text-sm">{a.name}</div>
                <div className="text-[11px] text-muted-foreground mt-1 inline-flex items-center gap-1"><Star className="w-3 h-3 text-secondary fill-current" /> مفتوحة</div>
              </div>
            ))}
          </div>
        </div>

        {/* Rewards catalog */}
        <div className="mt-12">
          <SectionTitle kicker="استبدلي نقاطكِ">كتالوج المكافآت</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rewards.map((r) => (
              <div key={r.name} className="paper-card paper-card-hover overflow-hidden flex flex-col">
                <div className="h-40 bg-paper-2 flex items-center justify-center p-6">
                  <img src={r.img} alt={r.name} className="max-h-full object-contain" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h4 className="font-bold text-primary">{r.name}</h4>
                  <div className="mt-2 text-secondary font-bold inline-flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> {r.points} نقطة
                  </div>
                  <button
                    disabled={!r.available}
                    className={`mt-4 text-sm py-2 rounded-lg font-bold transition ${
                      r.available
                        ? "bg-primary text-primary-foreground hover:brightness-110"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    {r.available ? "استبدال الآن" : "غير متاح بعد"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 paper-card p-8 text-center bg-gradient-paper">
          <Trophy className="w-12 h-12 text-secondary mx-auto" />
          <h3 className="font-display text-2xl text-primary mt-3">واصلي رحلتكِ لاكتساب المزيد</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl mx-auto">
            كل تجربة، كل ختم، وكل فعالية تُضيف نقاطًا جديدة وتفتح لكِ مكافآت حصرية.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            <Link to="/regions" className="btn-green"><Award className="w-4 h-4" /> استكشفي تجارب جديدة</Link>
            <Link to="/passport" className="btn-outline-green"><Gift className="w-4 h-4" /> عرض الجواز <ChevronLeft className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Rewards;
