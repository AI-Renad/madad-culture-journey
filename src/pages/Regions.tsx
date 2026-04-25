import { useState } from "react";
import { Search, MapPin, Filter, RotateCcw } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import RegionCard from "@/components/RegionCard";
import { regions } from "@/data/content";

const Regions = () => {
  const [q, setQ] = useState("");
  const filtered = regions.filter((r) => r.name.includes(q) || r.tagline.includes(q));
  return (
    <Layout>
      <section className="container py-10 md:py-14">
        <SectionTitle kicker="رحلتكِ تبدأ هنا">استكشفي المناطق الثقافية</SectionTitle>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto -mt-4 mb-8">
          تعرّفي على مناطق المملكة، واكتشفي تراثها، وتجاربها، وأختامها الثقافية.
        </p>

        {/* Search */}
        <div className="paper-card p-3 md:p-4 flex items-center gap-2 max-w-3xl mx-auto">
          <Search className="w-5 h-5 text-muted-foreground mr-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحثي عن منطقة أو تجربة ثقافية"
            className="flex-1 bg-transparent outline-none text-sm md:text-base"
          />
        </div>

        {/* Filters row */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {["حسب المنطقة", "نوع الثقافة", "الحرفة", "عدد الفعاليات", "الأختام المتاحة"].map((f) => (
            <button key={f} className="text-xs md:text-sm px-3 py-2 rounded-lg border border-border bg-card hover:border-secondary hover:text-primary transition flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-secondary" /> {f}
            </button>
          ))}
          <button className="text-xs md:text-sm px-3 py-2 rounded-lg border border-border bg-card text-muted-foreground hover:text-primary flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" /> مسح الفلاتر
          </button>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r) => <RegionCard key={r.slug} region={r} />)}
        </div>

        {/* Most visited */}
        <div className="mt-16">
          <SectionTitle>أكثر المناطق زيارة</SectionTitle>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {regions.slice(0, 4).map((r) => (
              <div key={r.slug} className="paper-card paper-card-hover overflow-hidden">
                <div className="relative h-36 overflow-hidden">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-2 right-2 text-[10px] bg-primary text-primary-foreground px-2 py-1 rounded-full">
                    ★ الأكثر زيارة
                  </span>
                </div>
                <div className="p-3">
                  <div className="font-bold text-primary">{r.name}</div>
                  <div className="text-xs text-muted-foreground line-clamp-1">{r.tagline}</div>
                  <button className="mt-3 w-full text-xs btn-outline-green py-1.5">استكشفي المنطقة</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Regions;
