import { useState } from "react";
import { Heart, Search, ShoppingBag, LayoutGrid, List } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import rugSmall from "@/assets/products/rug-small.png";
import rugBig from "@/assets/products/rug-big.png";
import coffee from "@/assets/products/coffee.png";
import coffeeSet from "@/assets/products/coffee-set.png";
import journal from "@/assets/products/journal.png";
import journals from "@/assets/products/journals.png";
import castle from "@/assets/products/model-castle.png";
import painting from "@/assets/products/painting.png";
import paintingBig from "@/assets/products/painting-big.png";
import misbaha from "@/assets/products/misbaha.png";
import vase from "@/assets/products/vase.png";
import giftBox from "@/assets/products/gift-box.png";

type Product = { name: string; cat: string; price: number; img: string; tag?: string };

const products: Product[] = [
  { name: "سجادة سدو صغيرة",  cat: "نسيج",  price: 320, img: rugSmall },
  { name: "كوب قهوة سعودية",   cat: "فخار",  price: 65,  img: coffee },
  { name: "دفتر جلدي تراثي",    cat: "هدايا", price: 120, img: journal, tag: "الأكثر طلبًا" },
  { name: "مجسم معماري نجدي",   cat: "هدايا", price: 180, img: castle },
  { name: "لوحة ترائية",        cat: "لوحات", price: 250, img: painting },
  { name: "مسبحة فاخرة",        cat: "هدايا", price: 150, img: misbaha },
  { name: "فخار يدوي",          cat: "فخار",  price: 95,  img: vase },
  { name: "صندوق هدايا ثقافي",  cat: "هدايا", price: 280, img: giftBox, tag: "هدية مميزة" },
  { name: "سجادة سدو كبيرة",    cat: "نسيج",  price: 680, img: rugBig },
  { name: "طقم قهوة سعودية",    cat: "فخار",  price: 295, img: coffeeSet },
  { name: "دفتر ترائي فاخر",    cat: "هدايا", price: 210, img: journals },
  { name: "لوحة ترائية فاخرة",  cat: "لوحات", price: 450, img: paintingBig },
];

const cats = ["الكل", "فخار", "نسيج", "هدايا", "لوحات", "منتجات موسمية"];

const Marketplace = () => {
  const [active, setActive] = useState("الكل");
  const [view, setView] = useState<"grid" | "list">("grid");
  const filtered = active === "الكل" ? products : products.filter((p) => p.cat === active);

  return (
    <Layout>
      <section className="container py-10 md:py-14">
        <SectionTitle kicker="هدايا تراثية">السوق الثقافي</SectionTitle>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto -mt-4 mb-8">
          اكتشفي منتجات ثقافية مستوحاة من تراث المملكة، واقتني قطعًا إبداعية تعبّر عن الحرف والفنون السعودية.
        </p>

        <div className="paper-card p-3 md:p-4 flex items-center gap-2 max-w-3xl mx-auto">
          <Search className="w-5 h-5 text-muted-foreground mr-2" />
          <input placeholder="ابحثي عن منتج ثقافي..." className="flex-1 bg-transparent outline-none text-sm md:text-base" />
        </div>

        {/* categories */}
        <div className="mt-5 flex flex-wrap gap-2 justify-center">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`text-xs md:text-sm px-4 py-2 rounded-lg border transition ${
                active === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border hover:border-secondary text-foreground/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* toolbar */}
        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-muted-foreground">عرض {filtered.length} من {products.length} منتج</div>
          <div className="flex items-center gap-1 paper-card p-1">
            <button onClick={() => setView("grid")} className={`p-2 rounded ${view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><LayoutGrid className="w-4 h-4" /></button>
            <button onClick={() => setView("list")} className={`p-2 rounded ${view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><List className="w-4 h-4" /></button>
          </div>
        </div>

        {/* grid */}
        <div className={view === "grid" ? "mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5" : "mt-6 flex flex-col gap-3"}>
          {filtered.map((p) => (
            <article key={p.name} className={`paper-card paper-card-hover overflow-hidden ${view === "list" ? "flex" : "flex flex-col"}`}>
              <div className={`relative bg-white ${view === "list" ? "w-40 shrink-0 h-32" : "h-48"}`}>
                <img src={p.img} alt={p.name} className="w-full h-full object-contain p-3" loading="lazy" />
                {p.tag && (
                  <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full">
                    {p.tag}
                  </span>
                )}
                <button aria-label="مفضلة" className="absolute top-2 left-2 w-8 h-8 rounded-full bg-paper/90 flex items-center justify-center text-secondary hover:text-destructive">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className={`p-4 ${view === "list" ? "flex-1 flex justify-between items-center" : ""}`}>
                <div>
                  <div className="text-[11px] text-muted-foreground">{p.cat}</div>
                  <h3 className="font-bold text-primary text-sm md:text-base">{p.name}</h3>
                  <div className="text-secondary font-bold text-sm mt-1">{p.price} ر.س</div>
                </div>
                <button className={`btn-green text-xs ${view === "list" ? "" : "w-full mt-3 justify-center"}`}>
                  <ShoppingBag className="w-4 h-4" /> شراء
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
};
export default Marketplace;