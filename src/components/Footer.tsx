import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gradient-green text-primary-foreground">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <Logo className="w-10 h-10 text-gold-soft" />
            <div>
              <div className="font-display text-2xl font-bold">مداد الثقافة</div>
              <div className="text-[10px] tracking-wide text-gold-soft">MADAD AL-THAQAFA</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-paper/80 leading-7">
            منصة رقمية تعنى بتقديم الثقافة السعودية كتجربة حية داخل البيئة الجامعية. نربط بين التراث الحضاري لنصنع جيلاً واعياً بجذوره.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-gold-soft">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-paper/85">
            <li><Link to="/" className="hover:text-gold-soft">الرئيسية</Link></li>
            <li><Link to="/regions" className="hover:text-gold-soft">المناطق الثقافية</Link></li>
            <li><Link to="/event-detail" className="hover:text-gold-soft">الفعاليات</Link></li>
            <li><Link to="/passport" className="hover:text-gold-soft">الجواز الثقافي</Link></li>
            <li><Link to="/marketplace" className="hover:text-gold-soft">السوق الثقافي</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-gold-soft">تواصل معنا</h4>
          <ul className="space-y-3 text-sm text-paper/85">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold-soft" /> hello@madad.sa</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold-soft" /> 9200 12345</li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gold-soft mt-0.5" /> الرياض، المملكة العربية السعودية</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-gold-soft">تابعينا</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-paper/10 hover:bg-gold/30 flex items-center justify-center transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-paper/10 hover:bg-gold/30 flex items-center justify-center transition"><Twitter className="w-5 h-5" /></a>
            <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-paper/10 hover:bg-gold/30 flex items-center justify-center transition"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="container py-4 text-center text-xs text-paper/70">
          © 2026 مداد الثقافة. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
