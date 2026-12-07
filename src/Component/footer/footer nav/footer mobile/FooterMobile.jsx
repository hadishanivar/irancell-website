import React, { useState } from 'react';

const footerSections = [
  {
    id: '1',
    title: 'فروشگاه',
    items: ['خرید سیم‌کارت', 'خرید مودم', 'خرید بسته اینترنت'],
  },
  {
    id: '2',
    title: 'محصولات و خدمات',
    items: [
      'اینترنت پرسرعت',
      'برنامه‌های کاربردی',
      'رومینگ',
      'آهنگ پیشواز',
      'محصولات و خدمات دیجیتال',
    ],
  },
  {
    id: '3',
    title: 'جشنواره',
    items: [
      'جشنواره‌های ایرانسلی',
      'کمپین حذف قبض کاغذی',
      'شارژ شگفت‌انگیز پلکانی',
      'کد شگفتی‌های ایرانسل',
    ],
  },
  {
    id: '4',
    title: 'اطلاع‌رسانی',
    items: ['وبلاگ', 'اخبار', 'اعلان‌های شبکه', 'نظرسنجی سازمان تنظیم مقررات'],
  },
  {
    id: '5',
    title: 'پشتیبانی',
    items: ['تماس با ما', 'مناطق تحت پوشش', 'مراکز ارتباط با ایرانسل'],
  },
  {
    id: '6',
    title: 'درباره ایرانسل',
    items: ['معرفی ایرانسل', 'مزایای ایرانسل', 'فرصت‌های شغلی'],
  },
];

function FooterAccordion() {
  const [openId, setOpenId] = useState('');

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div dir="rtl" className="footer-accordion md:hidden">
      <ul className="divide-y divide-white/10">
        {footerSections.map((sec) => {
          const isOpen = openId === sec.id;
          return (
            <li key={sec.id}>
              <button
                type="button"
                onClick={() => toggle(sec.id)}
                className="w-full flex items-center justify-between py-4 text-right text-white font-extrabold text-sm"
                aria-expanded={isOpen}
              >
                <span>{sec.title}</span>
                <i
                  className={`bi ${
                    isOpen ? 'bi-dash-lg text-[#ffcc00]' : 'bi-plus-lg text-zinc-400'
                  } text-base transition`}
                ></i>
              </button>

              {isOpen && (
                <ul className="pb-4 space-y-2.5 pr-3 border-r-2 border-[#ffcc00]/50 mb-2">
                  {sec.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-zinc-400 hover:text-[#ffcc00] cursor-pointer py-0.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default FooterAccordion;
