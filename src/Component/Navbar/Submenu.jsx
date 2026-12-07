import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MyContext } from './Context';

const menuTree = {
  main: {
    title: 'منوی اصلی',
    items: [
      { label: 'فروشگاه', next: 'shop', icon: 'bi-shop' },
      { label: 'محصولات و خدمات', next: 'services', icon: 'bi-grid-fill' },
      { label: 'جشنواره‌ها', icon: 'bi-gift-fill' },
      { label: 'پشتیبانی ۲۴/۷', icon: 'bi-headset' },
      { label: 'همکاری با ما', icon: 'bi-briefcase-fill' },
      { label: 'وبلاگ و اخبار', icon: 'bi-newspaper' },
      { label: 'ترابرد به ایرانسل', icon: 'bi-arrow-left-right', highlight: true },
    ],
  },
  shop: {
    title: 'فروشگاه ایرانسل',
    parent: 'main',
    items: [
      { label: 'خرید سیم‌کارت', next: 'simcards' },
      { label: 'خرید بسته اینترنت', next: 'packages' },
      { label: 'مودم و دستگاه‌ها' },
      { label: 'حراج شماره‌های رند' },
      { label: 'پرداخت قبض سیم‌کارت دائمی' },
      { label: 'خرید آنلاین شارژ ایرانسل' },
    ],
  },
  simcards: {
    title: 'خرید سیم‌کارت',
    parent: 'shop',
    items: [
      { label: 'سیم‌کارت دائمی ۰۹۰۰' },
      { label: 'سیم‌کارت دائمی' },
      { label: 'سیم‌کارت اعتباری' },
      { label: 'سیم‌کارت ویژه مودم TD-LTE' },
      { label: 'جستجوی سریع شماره دلخواه' },
    ],
  },
  packages: {
    title: 'خرید بسته اینترنت',
    parent: 'shop',
    items: [
      { label: 'بسته اینترنت همراه 4G / 5G' },
      { label: 'بسته اینترنت ثابت TD-LTE' },
      { label: 'بسته اینترنت چندکاربره' },
      { label: 'بسته اینترنت رومینگ' },
      { label: 'بسته‌های مکالمه و ترکیبی' },
    ],
  },
  services: {
    title: 'محصولات و خدمات',
    parent: 'main',
    items: [
      { label: 'سوپراپلیکیشن ایرانسل‌من' },
      { label: 'اینترنت پرسرعت نسل ۵ (5G)' },
      { label: 'محصولات و خدمات دیجیتال' },
      { label: 'باشگاه مشتریان شماره‌های رند' },
    ],
  },
};

function Submenu() {
  const { menuHamburger, setMenuHamburger } = useContext(MyContext);
  const [activeKey, setActiveKey] = useState('main');

  const currentMenu = menuTree[activeKey] || menuTree.main;

  if (!menuHamburger) return null;

  return (
    <div className="lg:hidden bg-zinc-950 text-white border-t border-white/10 shadow-2xl animate-fadeIn">
      {currentMenu.parent && (
        <button
          type="button"
          onClick={() => setActiveKey(currentMenu.parent)}
          className="w-full flex items-center justify-between px-5 py-3.5 bg-zinc-900 text-amber-400 font-bold text-sm border-b border-white/10"
        >
          <i className="bi bi-arrow-left inline-flex"></i>
          <span className="flex items-center gap-2">
            <span>بازگشت به {menuTree[currentMenu.parent].title}</span>
            <i className="bi bi-arrow-right inline-flex"></i>
          </span>
        </button>
      )}

      <ul className="divide-y divide-white/10">
        {currentMenu.items.map((item) => (
          <li key={item.label}>
            {item.next ? (
              <button
                type="button"
                onClick={() => setActiveKey(item.next)}
                className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-white/5 transition text-right font-bold text-sm"
              >
                <i className="bi bi-chevron-left text-amber-400 text-xs inline-flex"></i>
                <span className="flex items-center gap-2.5">
                  <span>{item.label}</span>
                  {item.icon && <i className={`bi ${item.icon} text-amber-400 inline-flex`}></i>}
                </span>
              </button>
            ) : (
              <NavLink
                to="/"
                onClick={() => setMenuHamburger(false)}
                className={`flex items-center justify-end gap-2.5 px-5 py-3.5 text-sm font-bold transition ${
                  item.highlight
                    ? 'bg-amber-400/10 text-amber-400 hover:bg-amber-400/20'
                    : 'hover:bg-white/5 text-zinc-100'
                }`}
              >
                <span>{item.label}</span>
                {item.icon && <i className={`bi ${item.icon} text-amber-400 inline-flex`}></i>}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Submenu;
