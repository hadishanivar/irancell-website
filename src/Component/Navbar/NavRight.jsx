import React, { useContext } from 'react';
import Logo from '../../img/optimized/logo.webp';
import { MyContext } from './Context';
import DesktopMenu from './DesktopMenu';

function NavRight() {
  const { menuHamburger, setMenuHamburger } = useContext(MyContext);

  return (
    <div className="nav-right bg-[#ffcc00] w-full lg:w-[83%] px-4 py-2.5 lg:px-6 lg:py-2 flex items-center shadow-inner">
      {/* Mobile Header Bar */}
      <section className="flex items-center justify-between w-full lg:hidden gap-3">
        <div className="flex items-center gap-3 flex-1">
          <a href="/" className="shrink-0" aria-label="صفحه اصلی ایرانسل">
            <figure className="w-[74px] h-[40px]">
              <img
                src={Logo}
                alt="لوگوی ایرانسل"
                width="74"
                height="40"
                className="w-full h-full object-contain"
              />
            </figure>
          </a>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative flex-1 max-w-[230px]"
            role="search"
          >
            <input
              className="w-full rounded-full bg-black/10 border border-black/10 focus:bg-white focus:border-zinc-900 outline-none py-1.5 pr-3.5 pl-8 text-xs font-medium text-right text-zinc-900 placeholder:text-zinc-700 transition"
              type="search"
              placeholder="جستجو در ایرانسل..."
              aria-label="جستجو"
            />
            <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-zinc-800 text-xs"></i>
          </form>
        </div>

        <button
          type="button"
          onClick={() => setMenuHamburger((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950/10 hover:bg-zinc-950/20 text-zinc-950 transition"
          aria-label={menuHamburger ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuHamburger}
        >
          <i
            className={`text-2xl inline-flex transition-transform duration-200 ${
              menuHamburger ? 'bi bi-x-lg rotate-90' : 'bi bi-list'
            }`}
          ></i>
        </button>
      </section>

      <DesktopMenu />
    </div>
  );
}

export default NavRight;
