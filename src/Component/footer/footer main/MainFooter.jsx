import React, { useState } from 'react';

function MainFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="main-footer-container relative bg-zinc-900 text-zinc-200 pt-10 pb-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div dir="rtl" className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Contact & Socials */}
          <div>
            <h2 className="text-lg font-black text-white">مرکز تماس ۲۴ ساعته</h2>
            <div className="mt-3 space-y-2 text-sm text-zinc-400">
              <p className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-2.5">
                <span>مشترکان سیم‌کارت همراه:</span>
                <strong dir="ltr" className="text-[#ffcc00] font-black">
                  700 / 09377000000
                </strong>
              </p>
              <p className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-2.5">
                <span>مشترکان اینترنت ثابت TD-LTE:</span>
                <strong dir="ltr" className="text-[#ffcc00] font-black">
                  707 / 09377070000
                </strong>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              {[
                { icon: 'bi-telegram', label: 'تلگرام' },
                { icon: 'bi-instagram', label: 'اینستاگرام' },
                { icon: 'bi-linkedin', label: 'لینکدین' },
                { icon: 'bi-twitter-x', label: 'ایکس' },
                { icon: 'bi-whatsapp', label: 'واتساپ' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-[#ffcc00] text-zinc-300 hover:text-zinc-950 transition"
                >
                  <i className={`bi ${s.icon} text-base inline-flex`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className="text-lg font-black text-white">عضویت در خبرنامه ایرانسل</h2>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              با ثبت ایمیل خود، جدیدترین پیشنهادهای تخفیفی و بسته‌های ویژه را دریافت کنید.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="example@email.com"
                dir="ltr"
                className="w-full rounded-2xl bg-zinc-950 border border-white/15 focus:border-[#ffcc00] outline-none px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition"
              />
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#ffcc00] hover:bg-amber-300 text-zinc-950 py-3 px-5 text-sm font-black transition shadow-lg shadow-[#ffcc00]/10"
              >
                {subscribed ? 'ایمیل شما با موفقیت ثبت شد ✓' : 'ثبت عضویت در خبرنامه'}
              </button>
            </form>
          </div>

          {/* Trust & Regulatory Badges */}
          <div className="flex flex-col items-start md:items-end justify-between h-full">
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center hover:border-[#ffcc00]/50 transition">
                <i className="bi bi-shield-fill-check text-3xl text-[#ffcc00] inline-flex"></i>
                <p className="mt-2 text-xs font-extrabold text-white">نماد اعتماد الکترونیکی</p>
                <span className="text-[10px] text-zinc-400">مرکز توسعه تجارت الکترونیکی</span>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center hover:border-[#ffcc00]/50 transition">
                <i className="bi bi-headset text-3xl text-emerald-400 inline-flex"></i>
                <p className="mt-2 text-xs font-extrabold text-white">سامانه ۱۹۵</p>
                <span className="text-[10px] text-zinc-400">ثبت و پیگیری شکایات رگولاتوری</span>
              </div>
            </div>

            <p className="mt-5 text-xs font-bold text-zinc-400">
              ایرانسل؛ اولین و بزرگ‌ترین اپراتور دیجیتال ایران و پیشگام شبکه 5G
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>© تمامی حقوق این وب‌سایت متعلق به شرکت خدمات ارتباطی ایرانسل است.</p>
          <p dir="ltr" className="font-mono text-[11px]">
            MTN Irancell Digital Portal • Optimized Edition
          </p>
        </div>
      </div>
    </section>
  );
}

export default MainFooter;
