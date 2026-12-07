import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ShoppingDesktop from './ShoppingDesktop';
import { shopCategories } from '../../../data/siteData';

function Shopping() {
  const [openCategoryId, setOpenCategoryId] = useState(shopCategories[0].id);

  const toggleAccordion = (id) => {
    setOpenCategoryId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="shop" className="shopping py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div dir="rtl" className="flex items-center justify-between shopping-top">
          <div>
            <span className="inline-block text-xs font-extrabold text-amber-600 mb-1">
              خرید آنلاین و تحویل سریع
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900">
              فروشگاه اینترنتی ایرانسل
            </h2>
          </div>

          <a
            href="#store"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 hover:bg-zinc-800 text-[#ffcc00] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-extrabold transition shadow-md"
          >
            <span>ورود به فروشگاه</span>
            <i className="bi bi-arrow-left inline-flex transition-transform group-hover:-translate-x-1"></i>
          </a>
        </div>

        {/* Mobile / Tablet Accordion */}
        <div dir="rtl" className="mt-8 space-y-4 lg:hidden">
          {shopCategories.map((category) => {
            const isOpen = openCategoryId === category.id;
            return (
              <div
                key={category.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-[#ffcc00] bg-amber-50/20 shadow-lg'
                    : 'border-zinc-200 bg-zinc-50/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(category.id)}
                  className="w-full flex items-center justify-between p-4 text-right"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        isOpen
                          ? 'bg-[#ffcc00] text-zinc-950'
                          : 'bg-white border border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <i className={`bi ${category.icon} text-lg inline-flex`}></i>
                    </div>
                    <span className="text-base font-black text-zinc-900">
                      {category.title}
                    </span>
                  </div>

                  <i
                    className={`bi bi-chevron-down text-zinc-700 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  ></i>
                </button>

                {isOpen && (
                  <div className="px-4 pb-6 pt-1">
                    <p className="text-xs sm:text-sm text-zinc-600 mb-4 font-medium">
                      {category.subtitle}
                    </p>

                    <Swiper
                      slidesPerView={1.08}
                      spaceBetween={14}
                      pagination={{ clickable: true }}
                      modules={[Pagination]}
                      className="!pb-10"
                    >
                      {category.items.map((item) => (
                        <SwiperSlide key={item.title} className="h-auto">
                          <div className="h-full rounded-2xl bg-white border border-zinc-200 p-5 flex flex-col justify-between shadow-sm">
                            <div>
                              <div className="flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-zinc-900">
                                  <i className={`bi ${item.icon} text-2xl inline-flex`}></i>
                                </div>
                                <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold text-zinc-700">
                                  {item.badge}
                                </span>
                              </div>

                              <h3 className="mt-4 text-base font-black text-zinc-900">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-xs font-bold text-amber-600">
                                {item.priceHint}
                              </p>

                              <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
                                {item.features.map((feat) => (
                                  <li
                                    key={feat}
                                    className="flex items-start gap-2 text-xs text-zinc-600 font-medium"
                                  >
                                    <i className="bi bi-check2-circle text-amber-500 text-sm shrink-0"></i>
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              className="mt-6 w-full rounded-full bg-[#ffcc00] hover:bg-amber-300 text-zinc-950 py-2.5 px-4 text-xs font-black flex items-center justify-between transition"
                            >
                              <span>{item.cta}</span>
                              <i className="bi bi-arrow-left inline-flex"></i>
                            </button>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop Interactive Storefront */}
        <ShoppingDesktop />
      </div>
    </section>
  );
}

export default Shopping;
