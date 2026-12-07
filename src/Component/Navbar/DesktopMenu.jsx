import React from 'react';
import Logo from '../../img/optimized/logo.webp';
import { NavLink } from 'react-router-dom';

function DesktopMenu() {
  return (
    <section className="w-full hidden lg:flex items-center justify-between gap-4 py-1">
      {/* Search Pill */}
      <div className="w-[20%] xl:w-[22%]">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center relative"
          role="search"
        >
          <input
            className="w-full rounded-full bg-zinc-950/10 hover:bg-white/80 focus:bg-white border border-zinc-950/15 focus:border-zinc-950 outline-none py-2 pr-4 pl-9 text-xs font-medium text-right text-zinc-950 placeholder:text-zinc-800 transition-all duration-200"
            type="search"
            placeholder="جستجوی بسته، سیم‌کارت..."
            aria-label="جستجو در سایت"
          />
          <i className="bi bi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-900 text-sm pointer-events-none"></i>
        </form>
      </div>

      {/* Navigation Links */}
      <div className="flex-1">
        <ul className="flex flex-row-reverse items-center justify-center gap-1 xl:gap-2 text-[14px] font-bold text-zinc-950">
          <li className="desktop-submenu relative">
            <NavLink
              to="/"
              className="flex flex-row-reverse items-center gap-1 px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition"
            >
              <span>فروشگاه</span>
              <i className="bi bi-chevron-down text-[11px] inline-flex"></i>
            </NavLink>

            <div className="desktop-submenu-items shadow-2xl border border-white/10">
              <ul className="py-1.5">
                <li className="desktop-submenu-one">
                  <NavLink
                    to="/"
                    className="flex-row-reverse justify-between items-center text-sm"
                  >
                    <span>خرید سیم‌کارت</span>
                    <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                  </NavLink>
                  <div className="desktop-submenu-items-one shadow-2xl border border-white/10">
                    <ul className="py-1.5">
                      <li>
                        <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                          <span>جستجوی سریع شماره</span>
                          <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                          <span>سیم‌کارت دائمی ۰۹۰۰</span>
                          <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                          <span>سیم‌کارت دائمی</span>
                          <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                          <span>سیم‌کارت اعتباری</span>
                          <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/" className="flex-row-reverse text-sm">
                          سیم‌کارت ویژه مودم TD-LTE
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                </li>
                <li>
                  <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                    <span>خرید بسته اینترنت</span>
                    <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                    <span>مودم و دستگاه‌ها</span>
                    <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" className="flex-row-reverse justify-between items-center text-sm">
                    <span>حراج شماره‌های رند</span>
                    <i className="bi bi-chevron-left text-xs inline-flex text-amber-400"></i>
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" className="flex-row-reverse text-sm">
                    پرداخت قبض سیم‌کارت دائمی
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" className="flex-row-reverse text-sm">
                    خرید آنلاین شارژ ایرانسل
                  </NavLink>
                </li>
              </ul>
            </div>
          </li>

          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              محصولات و خدمات
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              جشنواره‌ها
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              پشتیبانی
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              همکاری با ما
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              وبلاگ
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="px-3 py-2 rounded-xl hover:bg-zinc-950/10 transition inline-block">
              اخبار
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/"
              className="px-3.5 py-1.5 rounded-full bg-zinc-950 text-[#ffcc00] hover:bg-zinc-800 transition inline-flex items-center gap-1.5 text-xs font-extrabold"
            >
              <span>ترابرد به ایرانسل</span>
              <i className="bi bi-arrow-left-right inline-flex"></i>
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Brand Logo */}
      <div className="shrink-0 flex justify-end">
        <a href="/" aria-label="ایرانسل">
          <figure className="w-[84px] h-[46px]">
            <img
              src={Logo}
              alt="ایرانسل"
              width="84"
              height="46"
              className="w-full h-full object-contain"
            />
          </figure>
        </a>
      </div>
    </section>
  );
}

export default DesktopMenu;
