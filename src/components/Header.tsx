import { NavLink, Link } from "react-router-dom";
import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/regions", label: "المناطق الثقافية" },
  { to: "/event-detail", label: "الفعاليات" },
  { to: "/passport", label: "الجواز الثقافي" },
  { to: "/market", label: "السوق الثقافي" },
  { to: "/rewards", label: "المكافآت" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-paper/85 border-b border-border/60">
      <div className="container flex items-center justify-between h-16 md:h-20 gap-4">
        {/* Logo on the right (RTL) */}
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="مداد الثقافة">
          <Logo className="w-9 h-9 md:w-10 md:h-10 text-primary" />
          <div className="leading-tight">
            <div className="font-display text-xl md:text-2xl text-primary font-bold">مداد الثقافة</div>
            <div className="hidden md:block text-[10px] text-muted-foreground tracking-wide">MADAD AL-THAQAFA</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/regions" className="hidden sm:inline-flex btn-green text-sm py-2 px-4">
            <span>ابدئي رحلتك</span>
            <span className="text-gold-soft">✦</span>
          </Link>
          <button className="hidden sm:inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-primary px-3 py-2 rounded-lg border border-border bg-card transition">
            <User className="w-4 h-4" />
            <span>تسجيل الدخول</span>
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            className="lg:hidden p-2 rounded-lg border border-border bg-card text-primary"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-paper">
          <nav className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg font-medium transition ${
                    isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/regions" onClick={() => setOpen(false)} className="btn-green mt-2 justify-center">
              ابدئي رحلتك
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
