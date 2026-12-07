import React from 'react';

const footerColumns = [
  {
    title: 'فروشگاه',
    links: ['خرید سیم‌کارت', 'خرید مودم 5G / TD-LTE', 'خرید بسته اینترنت', 'حراج شماره‌های رند'],
  },
  {
    title: 'محصولات و خدمات',
    links: [
      'اینترنت پرسرعت نسل ۵',
      'سوپراپلیکیشن ایرانسل‌من',
      'رومینگ بین‌الملل',
      'آهنگ پیشواز',
      'خدمات سازمانی',
    ],
  },
  {
    title: 'جشنواره و کمپین‌ها',
    links: [
      'جشنواره‌های ایرانسلی',
      'کمپین حذف قبض کاغذی',
      'شارژ شگفت‌انگیز پلکانی',
      'کد شگفتی‌های ایرانسل',
    ],
  },
  {
    title: 'اطلاع‌رسانی',
    links: ['وبلاگ ایرانسل', 'اخبار و تازه‌ها', 'اعلان‌های شبکه', 'مناقصه‌ها و مزایده‌ها'],
  },
  {
    title: 'پشتیبانی',
    links: ['تماس با ما (۷۰۰)', 'مناطق تحت پوشش 5G', 'مراکز خدمات ایرانسل', 'سوالات متداول'],
  },
  {
    title: 'درباره ایرانسل',
    links: ['معرفی ایرانسل', 'گزارش پایداری', 'فرصت‌های شغلی', 'لوگو و هویت بصری'],
  },
];

function FooterDesktop() {
  return (
    <section dir="rtl" className="hidden md:grid md:grid-cols-3 lg:grid-cols-6 gap-8">
      {footerColumns.map((col) => (
        <div key={col.title} className="text-right">
          <h2 className="text-base font-black text-white flex items-center gap-2 pb-3 border-b border-white/10">
            <span className="h-2 w-2 rounded-full bg-[#ffcc00]"></span>
            <span>{col.title}</span>
          </h2>
          <ul className="mt-4 space-y-2.5">
            {col.links.map((link) => (
              <li
                key={link}
                className="text-sm text-zinc-400 hover:text-[#ffcc00] hover:-translate-x-1 transition-all duration-200 cursor-pointer font-medium"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default FooterDesktop;
