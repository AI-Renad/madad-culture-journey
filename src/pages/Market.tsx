import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

const Market = () => (
  <Layout>
    <section className="container py-16 md:py-24">
      <SectionTitle kicker="قريبًا">السوق الثقافي</SectionTitle>
      <div className="paper-card p-8 md:p-12 max-w-2xl mx-auto text-center bg-gradient-paper">
        <div className="inline-flex w-16 h-16 rounded-full bg-primary/10 text-primary items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-display text-2xl md:text-3xl text-primary mt-4">سوق المنتجات التراثية</h2>
        <p className="text-muted-foreground mt-3 leading-8">
          نعمل على إعداد سوق متكامل يضم منتجات تراثية مختارة من جميع مناطق المملكة.
          اطّلعي مؤقتًا على الكتالوج التجريبي أو ابدئي رحلتكِ الثقافية لجمع النقاط.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <Link to="/marketplace" className="btn-green">
            عرض الكتالوج التجريبي <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link to="/regions" className="btn-outline-green">عودة إلى المناطق</Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Market;
