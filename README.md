# مداد الثقافة (Madad Al-Thaqafa)

منصة تفاعلية عربية (RTL) تعرّف الزوار بالمناطق الثقافية في المملكة العربية السعودية، تتيح حجز الفعاليات، جمع الأختام في "الجواز الثقافي"، وكسب المكافآت.

## الصفحات
- `/` الرئيسية
- `/regions` المناطق الثقافية
- `/alula` منطقة العلا
- `/event-detail` ورشة صناعة الفخار
- `/passport` الجواز الثقافي (مع Motion)
- `/rewards` المكافآت والإنجازات
- `/marketplace` السوق الثقافي

## الترابط
- "الرئيسية" → `/` ، "المناطق الثقافية" → `/regions` ، "الفعاليات" → `/event-detail`
- "الجواز الثقافي" / "عرض جوازي" → `/passport` ، "المكافآت" → `/rewards`
- "استكشفي المنطقة" → `/alula` ، "احجزي الآن" → `/event-detail`

## الموشن (صفحة الجواز)
framer-motion: fade + scale + translateY خفيف عند الظهور، ارتفاع بسيط عند الـhover، وstagger ناعم للأختام. يحترم prefers-reduced-motion.

## الهوية
ألوان أخضر #0F563D + ذهبي #C49A5C + كريمي #FBF6ED، خط Tajawal/Amiri، RTL، كروت دائرية بحدود بيج وظلال ناعمة. جميع الألوان HSL في `src/index.css` و`tailwind.config.ts`.

## الأصول
جميع الصور من الملفات المرفقة فقط داخل `src/assets/` — بدون أي صور خارجية أو base64.

## التشغيل
```
npm install
npm run dev
npm run build
```
React + Vite + Tailwind + TypeScript.
