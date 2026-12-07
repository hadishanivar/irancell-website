import React, { useState } from 'react';
import { shopCategories } from '../../../data/siteData';

function ShoppingDesktop() {
  const [selectedId, setSelectedId] = useState(shopCategories[0].id);

  const activeCategory =
    shopCategories.find((c) => c.id === selectedId) || shopCategories[0];

  return (
    <div dir="rtl" className="hidden lg:grid lg:grid-cols-12 gap-8 mt-10 items-start">
      {/* Right Category Navigation (in RTL) */}
      <aside className="lg:col-span-3 space-y-3">
        {shopCategories.map((category) => {
          const isActive = category.id === selectedId;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedId(category.id)}
              className={`w-full flex items-center justify-between rounded-2xl p-4 text-right transition-all duration-200 border ${
                isActive
                  ? 'bg-zinc-950 text-white border-zinc-950 shadow-xl shadow-zinc-900/15 -translate-x-1'
                  : 'bg-zinc-50 hover:bg-amber-50/60 text-zinc-700 border-zinc-200/80 hover:border-[#ffcc00]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition ${
                    isActive
                      ? 'bg-[#ffcc00] text-zinc-950'
                      : 'bg-white text-zinc-800 border border-zinc-200'
                  }`}
                >
                  <i className={`bi ${category.icon} text-xl inline-flex`}></i>
                </div>
                <div>
                  <p className="text-base font-black">{category.title}</p>
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    {category.items.length} محصول منتخب
                  </span>
                </div>
              </div>

              <i
                className={`bi bi-chevron-left text-sm inline-flex transition ${
                  isActive ? 'text-[#ffcc00]' : 'text-zinc-400'
                }`}
              ></i>
            </button>
          );
        })}
      </aside>

      {/* Product Cards Area */}
      <div key={activeCategory.id} className="lg:col-span-9 animate-fadeIn">
        <div className="mb-6 flex items-center justify-between rounded-2xl bg-zinc-50 border border-zinc-200/70 px-5 py-3.5">
          <p className="text-sm font-bold text-zinc-700">{activeCategory.subtitle}</p>
          <span className="text-xs font-extrabold text-amber-600 shrink-0">
            تحویل و فعال‌سازی آنلاین
          </span>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {activeCategory.items.map((item, idx) => (
            <div
              key={item.title}
              className={`group rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl border ${
                idx === 0
                  ? 'bg-gradient-to-b from-amber-50/60 to-white border-[#ffcc00] shadow-md'
                  : 'bg-white border-zinc-200 shadow-sm hover:border-[#ffcc00]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-13 w-13 p-3 items-center justify-center rounded-2xl bg-[#ffcc00]/20 text-zinc-950 group-hover:bg-[#ffcc00] transition">
                    <i className={`bi ${item.icon} text-2xl inline-flex`}></i>
                  </div>
                  <span className="rounded-full bg-zinc-900 text-[#ffcc00] px-3 py-1 text-[11px] font-extrabold">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-black text-zinc-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs font-extrabold text-amber-600">
                  {item.priceHint}
                </p>

                <ul className="mt-5 pt-5 border-t border-zinc-100 space-y-3">
                  {item.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs xl:text-sm text-zinc-600 font-medium leading-relaxed"
                    >
                      <i className="bi bi-check-circle-fill text-amber-500 mt-0.5 shrink-0 inline-flex"></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="mt-7 w-full rounded-full bg-[#ffcc00] hover:bg-zinc-950 text-zinc-950 hover:text-[#ffcc00] py-3 px-5 text-sm font-black flex items-center justify-between transition-colors duration-200 shadow-sm"
              >
                <span>{item.cta}</span>
                <i className="bi bi-arrow-left inline-flex"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShoppingDesktop;
