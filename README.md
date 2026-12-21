# دورهمی شب یلدا

صفحهٔ تبریک یلدا با React، TypeScript، Vite، Tailwind CSS و `vite-plugin-singlefile`.

## نسخهٔ آنلاین

سایت به‌صورت عمومی روی GitHub Pages منتشر می‌شود و برای دیدن آن نیازی به حساب GitHub یا درخواست دسترسی نیست:

**https://ahesam264-maker.github.io/Yalda_night/**

برای نمایش روی تلویزیون، از دکمهٔ تمام‌صفحهٔ گوشهٔ صفحه یا کلید F11 استفاده کنید. پیکان سمت راست در صفحهٔ تبریک به آغاز برمی‌گردد.

## انتشار (GitHub Pages)

فایل `.github/workflows/deploy.yml` با اکشن‌های رسمی GitHub Pages کار می‌کند: با هر push روی شاخهٔ `main` (یا اجرای دستی workflow) وابستگی‌ها با `npm ci` نصب، سایت با `npm run build` ساخته و محتوای پوشهٔ `dist` منتشر می‌شود.

تنظیمات لازم در مخزن: در **Settings → Pages → Build and deployment → Source** گزینهٔ **GitHub Actions** انتخاب شده باشد. `base` در `vite.config.ts` روی `/Yalda_night/` تنظیم شده تا مسیرهای خروجی با زیرمسیر مخزن هم‌خوان باشند.

## اجرای محلی

برای توسعه با Node.js نسخهٔ ۲۲ یا جدیدتر، در پوشهٔ اصلی `npm ci` و سپس `npm run dev` را اجرا کنید. دستور `npm run build` نسخهٔ قابل انتشار را در `dist` می‌سازد (یک `index.html` خودکفا به‌همراه `yalda.jpg`) و `npm run preview` همان خروجی را سرو می‌کند.

نکته: چون `base` روی زیرمسیر مخزن تنظیم شده، برای پیش‌نمایش خروجی از `npm run preview` استفاده کنید؛ باز کردن مستقیم `dist/index.html` با مسیر فایل (`file://`) مسیر تصویر را نمی‌شناسد.

## منابع

فونت‌های Vazirmatn و Noto Nastaliq Urdu با مجوز OFL از بسته‌های Fontsource بارگذاری می‌شوند و در خروجی نهایی به‌صورت محلی (بدون سرویس خارجی) درون فایل قرار می‌گیرند. تصویر پس‌زمینه در `public` و کد SVGها در `src/App.tsx` قرار دارد. متن مجوزها در پوشهٔ `licenses` است.
