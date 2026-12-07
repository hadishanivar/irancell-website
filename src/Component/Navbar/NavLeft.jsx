import React, { useState } from 'react';

function NavLeft() {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <div className="nav-left w-full lg:w-[17%] bg-zinc-950 text-white">
      <section className="flex items-center justify-between px-4 py-2.5 lg:h-full lg:flex-col lg:justify-center lg:gap-2 lg:px-4 lg:py-3">
        {/* Top/Right Enterprise Link */}
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition cursor-pointer">
          <span>مشترکان سازمانی</span>
          <i className="bi bi-building-check text-sm inline-flex"></i>
        </div>

        {/* Utility Icons: Language, Account, Cart */}
        <div className="nav-left-icons flex items-center gap-4 text-amber-400">
          <button
            type="button"
            className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-xs font-bold text-amber-400 hover:bg-amber-400 hover:text-zinc-950 transition"
            aria-label="تغییر زبان به انگلیسی"
          >
            <span>EN</span>
            <i className="bi bi-globe2 inline-flex text-sm"></i>
          </button>

          <div className="relative group">
            <button
              type="button"
              onClick={() => setAccountOpen((prev) => !prev)}
              className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-amber-400 hover:bg-white/15 transition"
              aria-expanded={accountOpen}
              aria-label="حساب کاربری"
            >
              <i className="bi bi-person-circle inline-flex text-base"></i>
              <i
                className={`bi bi-chevron-down inline-flex text-[11px] transition-transform duration-200 ${
                  accountOpen ? 'rotate-180' : ''
                }`}
              ></i>
            </button>

            {/* Desktop Dropdown */}
            <ul className="hidden lg:group-hover:block lg:focus-within:block absolute left-0 top-full pt-2 z-50 w-48">
              <div className="rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl overflow-hidden text-sm text-white">
                <li className="px-4 py-3 flex items-center justify-end gap-2 hover:bg-amber-400 hover:text-zinc-950 transition cursor-pointer border-b border-white/10 font-medium">
                  <span>ورود به ایرانسل‌من</span>
                  <i className="bi bi-box-arrow-in-left inline-flex"></i>
                </li>
                <li className="px-4 py-3 flex items-center justify-end gap-2 hover:bg-amber-400 hover:text-zinc-950 transition cursor-pointer font-medium">
                  <span>پیگیری سفارش</span>
                  <i className="bi bi-truck inline-flex"></i>
                </li>
              </div>
            </ul>
          </div>

          <button
            type="button"
            className="relative flex items-center justify-center rounded-full bg-white/5 p-1.5 text-amber-400 hover:bg-amber-400 hover:text-zinc-950 transition"
            aria-label="سبد خرید"
          >
            <i className="bi bi-bag-check-fill inline-flex text-base"></i>
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-zinc-950">
              ۰
            </span>
          </button>
        </div>
      </section>

      {/* Mobile Account Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-zinc-900 ${
          accountOpen ? 'max-h-32 border-t border-white/10' : 'max-h-0'
        }`}
      >
        <ul className="divide-y divide-white/10 text-sm">
          <li className="px-5 py-3 flex items-center justify-end gap-2 hover:bg-white/5 cursor-pointer">
            <span>ورود / ثبت‌نام در ایرانسل‌من</span>
            <i className="bi bi-door-open text-amber-400"></i>
          </li>
          <li className="px-5 py-3 flex items-center justify-end gap-2 hover:bg-white/5 cursor-pointer">
            <span>پیگیری سفارش‌های فروشگاه</span>
            <i className="bi bi-truck text-amber-400"></i>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default NavLeft;
