import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { quickActions, newsItems } from '../../../data/siteData';

function IrancellNews() {
  return (
    <section className="news bg-zinc-50 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Floating Quick Actions */}
        <div className="relative z-30 -mt-6 lg:-mt-14">
          <div
            dir="rtl"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
          >
            {quickActions.map((action) => (
              <button
                key={action.id}
                type="button"
                className="group relative flex flex-col items-start text-right rounded-2xl bg-white p-4 shadow-md shadow-zinc-200/80 border border-zinc-100 hover:border-[#ffcc00] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
              >
                {action.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#ffcc00]/20 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                    {action.badge}
                  </span>
                )}

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-zinc-900 group-hover:bg-[#ffcc00] group-hover:scale-105 transition-all duration-300">
                  <i className={`bi ${action.icon} text-xl inline-flex`}></i>
                </div>

                <p className="mt-3 text-sm sm:text-[15px] font-extrabold text-zinc-900 group-hover:text-amber-600 transition">
                  {action.title}
                </p>
                <span className="mt-1 text-[11px] font-medium text-zinc-500 line-clamp-1">
                  {action.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Latest News Header */}
        <div dir="rtl" className="mt-14 sm:mt-16 flex items-center justify-between">
          <div>
            <span className="inline-block text-xs font-extrabold text-amber-600 mb-1">
              اتاق خبر ایرانسل
            </span>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900">
              تازه‌ترین‌ها در ایرانسل
            </h1>
          </div>

          <a
            href="#news"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex items-center gap-2 rounded-full bg-white border border-zinc-200 hover:border-[#ffcc00] hover:bg-[#ffcc00] px-4 py-2 text-xs sm:text-sm font-extrabold text-zinc-900 transition shadow-sm"
          >
            <span>مشاهده همه اخبار</span>
            <i className="bi bi-arrow-left inline-flex transition-transform group-hover:-translate-x-1"></i>
          </a>
        </div>

        {/* Coverflow News Slider */}
        <div className="latests-slider mt-4">
          <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            initialSlide={1}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 22,
              stretch: 0,
              depth: 220,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination]}
            className="mySwiper !py-10"
          >
            {newsItems.map((item) => (
              <SwiperSlide
                key={item.id}
                className="!w-[310px] sm:!w-[380px] !h-[285px] rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
              >
                <article dir="rtl" className="relative w-full h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent z-10" />

                  <div className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between">
                    <span className="rounded-full bg-[#ffcc00] px-3 py-1 text-[11px] font-black text-zinc-950 shadow">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-zinc-200">
                      {item.date}
                    </span>
                  </div>

                  <figcaption className="absolute bottom-0 inset-x-0 z-20 p-5 text-right">
                    <h3 className="text-sm sm:text-base font-extrabold text-white leading-relaxed line-clamp-2 group-hover:text-[#ffcc00] transition">
                      {item.title}
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-300 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <i className="bi bi-clock"></i>
                        {item.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#ffcc00] font-bold">
                        ادامه مطلب
                        <i className="bi bi-chevron-left text-[10px]"></i>
                      </span>
                    </div>
                  </figcaption>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Digital Products Section Heading */}
        <div dir="rtl" className="mt-6 flex items-center justify-between">
          <div>
            <span className="inline-block text-xs font-extrabold text-amber-600 mb-1">
              اکوسیستم هوشمند
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900">
              محصولات و خدمات دیجیتال
            </h2>
          </div>

          <a
            href="#apps"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex items-center gap-2 rounded-full bg-white border border-zinc-200 hover:border-[#ffcc00] hover:bg-[#ffcc00] px-4 py-2 text-xs sm:text-sm font-extrabold text-zinc-900 transition shadow-sm"
          >
            <span>همه محصولات</span>
            <i className="bi bi-arrow-left inline-flex transition-transform group-hover:-translate-x-1"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default IrancellNews;
