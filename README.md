<div dir="rtl" align="center">

# درگاه دیجیتال ایرانسل (MTN Irancell Modern Redesign)

**بازطراحی مدرن، فوق‌سریع و واکنش‌گرای وب‌سایت ایرانسل با معماری React 19 و Vite 8**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Swiper](https://img.shields.io/badge/Swiper-14.5-6332F6?style=flat-square&logo=swiper&logoColor=white)](https://swiperjs.com/)

</div>

---

## پیش‌نمایش رابط کاربری (Screenshots)

### نمای اصلی دسکتاپ (Hero & Quick Actions)
![نمای بالای صفحه اصلی دسکتاپ](./docs/screenshots/desktop-hero.png)

### اکوسیستم محصولات دیجیتال (Interactive App Showcase)
![بخش تعاملی اپلیکیشن‌های دیجیتال ایرانسل](./docs/screenshots/digital-apps.png)

### فروشگاه اینترنتی یکپارچه (Online Storefront)
![بخش فروشگاه اینترنتی ایرانسل](./docs/screenshots/online-store.png)

### نمای واکنش‌گرای موبایل و نمای کامل صفحه
| نمای موبایل (Mobile View) | نمای کامل دسکتاپ (Full Page Overview) |
| :---: | :---: |
| <img src="./docs/screenshots/mobile-view.png" alt="نمای موبایل ایرانسل" width="340" /> | <img src="./docs/screenshots/desktop-full.jpg" alt="نمای کامل دسکتاپ ایرانسل" width="340" /> |

---

## بهینه‌سازی‌های سرعت و عملکرد (Performance Optimizations)

1. **فشرده‌سازی و تبدیل تمام تصاویر به فرمت نسل جدید WebP**:
   - کاهش حجم بنرهای اسلایدر اصلی و لوگو از **~1.33 مگابایت** به **~342 کیلوبایت** (**کاهش ۷۴ درصدی حجم تصاویر**).
   - بارگذاری اولویت‌دار (`fetchPriority="high"` و `loading="eager"`) فقط برای اسلاید اول (بهبود مستقیم شاخص **LCP**) و `loading="lazy"` برای سایر اسلایدها و بخش‌ها.
2. **جایگزینی ۹ فایل فونت مجزا با فونت متغیر (Variable Font)**:
   - استفاده از `Vazirmatn[wght].woff2` به‌جای ۹ فایل وزنی مجزا؛ کاهش حجم دانلود فونت از **~458 کیلوبایت** به **111 کیلوبایت** (**کاهش ۷۶ درصدی**).
3. **تقسیم هوشمند کدها (Code Splitting & Lazy Loading)**:
   - بارگذاری تنبل (`React.lazy` + `Suspense`) همراه با اسکلت بارگذاری (Skeleton) برای بخش‌های پایین صفحه (`ApplicatinonTabs`، `Shopping`، `SocialMedia` و `Footer`).
   - تفکیک باندل‌های کتابخانه‌ای (`vendor-react`، `vendor-router`، `vendor-swiper`) در تنظیمات Rollup/Rolldown و حذف کامل هشدار چانک‌های سنگین؛ حجم باندل اولیه اپلیکیشن تنها **~14.6 کیلوبایت (gzip)** است.
4. **ایمپورت ماژولار CSS و حذف وابستگی‌های خارجی شکننده**:
   - جایگزینی `swiper/css/bundle` با ایمپورت انتخابی ماژول‌های موردنیاز.
   - جایگزینی لینک‌های خارجی نامعتبر/مسدود با آیکون‌های محلی و تصویرسازی‌های برداری (Inline SVG) بدون تاخیر شبکه (`0ms`).
5. **معماری خالص React بدون دستکاری مستقیم DOM**:
   - حذف کامل `document.querySelector`، `setTimeout` و ثبت مکرر Event Listenerها و پیاده‌سازی تمام تعاملات با State خالص React.

---

## تغییرات و بازطراحی رابط کاربری (UI/UX Redesign)

- **هدر چسبان شیشه‌ای (Sticky Glassmorphic Navbar)**: نوار ابزار مشکی/طلایی با مگامنوی روان دسکتاپ، جستجوی کپسولی و منوی چندسطحی موبایل.
- **اسلایدر Hero با کارت شیشه‌ای تطبیقی**: نمایش نشان (Badge) کمپین، تایپوگرافی خوانا با کنتراست خودکار تیره/روشن و صفحه‌بندی مدرن کپسولی.
- **کارت‌های دسترسی سریع شناور (Quick Actions)**: ۶ کارت کاربردی با نشان‌های «محبوب» و «پرفروش» و انیمیشن ظریف Hover.
- **اسلایدر سه‌بعدی اتاق خبر (Coverflow News)**: کارت‌های خبری با دسته‌بندی، تاریخ انتشار، زمان مطالعه و تصویرسازی اختصاصی.
- **ویترین تعاملی سوپراپلیکیشن‌ها**: تب‌بار مدرن تیره همراه با پیش‌نمایش زنده رابط موبایل (Interactive Phone Mockup) و تم رنگی اختصاصی برای هر محصول (ایرانسل‌من، لنز، داناپلاس، جیب‌جت، پیشواز، چارخونه، کودک و نوجوان، آکادمی).
- **فروشگاه اینترنتی مدرن**: پنل دسته‌بندی عمودی در دسکتاپ و آکاردئون اسلایدری در موبایل همراه با برچسب قیمت، ویژگی‌ها و دکمه‌های اقدام متمایز.
- **چیدمان Bento برای شبکه‌های اجتماعی و فوتر مدرن**: نمایش پست‌های ویژه اینستاگرام، اطلاعات تماس سریع (۷۰۰ و ۷۰۷)، فرم عضویت تعاملی خبرنامه و نشان‌های اعتماد.

---

## راه‌اندازی و اجرای پروژه (Getting Started)

```bash
# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه محلی (روی پورت 5173)
npm run dev

# ساخت نسخه نهایی و بهینه‌شده Production
npm run build

# اجرای تست‌های خودکار با Vitest
npm test
```

دموی قبلی: [irancell.netlify.app](https://irancell.netlify.app/)
