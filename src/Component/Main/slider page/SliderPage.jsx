import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import BannerOne from '../../../img/optimized/banner-1.webp';
import BannerTwo from '../../../img/optimized/banner-2.webp';
import BannerThree from '../../../img/optimized/banner-3.webp';
import BannerFour from '../../../img/optimized/banner-4.webp';
import BannerFive from '../../../img/optimized/banner-5.webp';
import BannerSix from '../../../img/optimized/banner-6.webp';
import BannerSeven from '../../../img/optimized/banner-7.webp';

const heroSlides = [
  {
    id: 1,
    image: BannerOne,
    badge: 'جشنواره بزرگ ایرانسل',
    title: 'سیم‌کارتت رو روشن کن!',
    subtitle: 'قرعه‌کشی میلیون‌ها تومان کمک‌هزینه خرید خودرو برای مشترکین فعال',
    cta: 'اطلاعات بیشتر',
    theme: 'dark',
  },
  {
    id: 2,
    image: BannerTwo,
    badge: 'شانس روزانه در ایرانسل‌من',
    title: 'گردونه شانس رو بچرخون و جایزه بگیر!',
    subtitle: 'بسته‌های اینترنت رایگان و امتیازهای شگفت‌انگیز با هر چرخش',
    cta: 'چرخاندن گردونه',
    theme: 'light',
  },
  {
    id: 3,
    image: BannerThree,
    badge: 'بسته‌های اقتصادی مکالمه',
    title: 'بسته‌های مکالمه جدید و هدیه‌ساز',
    subtitle: 'شگفت‌وگو و شگفتاک با کد دستوری *۴۴۴۴#',
    cta: 'مشاهده بسته‌ها',
    theme: 'light',
  },
  {
    id: 4,
    image: BannerFour,
    badge: 'اینترنت ثابت نسل جدید',
    title: 'خدمات اینترنت پرسرعت TD-LTE ایرانسل',
    subtitle: 'دریچه‌ای پرسرعت و بدون محدودیت به جریان دنیای دیجیتال',
    cta: 'بررسی پوشش و خرید',
    theme: 'dark',
  },
  {
    id: 5,
    image: BannerFive,
    badge: 'سوپراپلیکیشن جامع',
    title: 'نسل جدید سوپراپلیکیشن ایرانسل‌من',
    subtitle: 'نصب و شرکت در قرعه‌کشی ۱۰ دستگاه PS5 با شماره‌گیری *۴۵#',
    cta: 'دانلود اپلیکیشن',
    theme: 'light',
  },
  {
    id: 6,
    image: BannerSix,
    badge: 'باشگاه هواداری فوتبال',
    title: 'به جریان پرشور هواداری بپیوند!',
    subtitle: 'حمایت از تیم محبوب و شرکت در جوایز ویژه هواداران ایرانسلی',
    cta: 'ورود به باشگاه',
    theme: 'light',
  },
  {
    id: 7,
    image: BannerSeven,
    badge: 'ارسال رایگان سیم‌کارت',
    title: 'با یک کلیک در مسیر سرعت بمانید!',
    subtitle: 'تعویض آنلاین و رایگان سیم‌کارت به نسل ۴.۵ و ۵ ایرانسل',
    cta: 'ثبت درخواست آنلاین',
    theme: 'light',
  },
];

function SliderPage() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handleMouseEnter = () => {
    if (swiperInstance?.autoplay) {
      swiperInstance.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperInstance?.autoplay) {
      swiperInstance.autoplay.start();
    }
  };

  return (
    <div
      className="w-full slider-container relative bg-zinc-950"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Swiper
        onSwiper={setSwiperInstance}
        slidesPerView={1}
        spaceBetween={0}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Pagination, Navigation, Autoplay]}
        className="mySwiper w-full"
      >
        {heroSlides.map((slide, index) => {
          const isDark = slide.theme === 'dark';
          return (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-[250px] sm:h-[340px] md:h-[420px] lg:h-[490px] xl:h-[530px] overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.title}
                  width="1584"
                  height="614"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  className="w-full h-full object-cover object-left"
                />

                {/* Readability Gradient Overlay */}
                <div
                  className={`absolute inset-0 z-10 ${
                    isDark
                      ? 'bg-gradient-to-l from-black/80 via-black/45 to-transparent'
                      : 'bg-gradient-to-l from-white/50 via-transparent to-transparent'
                  }`}
                />

                {/* Slide Content Card */}
                <div className="absolute inset-0 z-20 flex items-center justify-end pr-12 pl-12 sm:px-14 lg:px-20 xl:px-28 pt-7 sm:pt-0">
                  <div
                    dir="rtl"
                    className={`max-w-[235px] sm:max-w-md lg:max-w-xl text-right rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 lg:p-8 backdrop-blur-md transition ${
                      isDark
                        ? 'bg-zinc-950/60 border border-white/10 text-white shadow-2xl'
                        : 'bg-white/80 border border-black/5 text-zinc-950 shadow-xl'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] sm:text-xs font-extrabold mb-2 sm:mb-3 ${
                        isDark
                          ? 'bg-[#ffcc00]/20 text-[#ffcc00] border border-[#ffcc00]/30'
                          : 'bg-zinc-950 text-[#ffcc00]'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse"></span>
                      {slide.badge}
                    </span>

                    <h2 className="text-base sm:text-2xl lg:text-4xl font-black leading-snug tracking-tight">
                      {slide.title}
                    </h2>

                    <p
                      className={`mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base font-medium leading-relaxed line-clamp-2 ${
                        isDark ? 'text-zinc-200' : 'text-zinc-800'
                      }`}
                    >
                      {slide.subtitle}
                    </p>

                    <div className="mt-4 sm:mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        className={`group inline-flex items-center gap-2.5 rounded-full px-5 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-black transition-all duration-200 shadow-lg ${
                          isDark
                            ? 'bg-[#ffcc00] text-zinc-950 hover:bg-amber-300 shadow-[#ffcc00]/20'
                            : 'bg-zinc-950 text-[#ffcc00] hover:bg-zinc-800 shadow-zinc-950/20'
                        }`}
                      >
                        <span>{slide.cta}</span>
                        <i className="bi bi-arrow-left inline-flex transition-transform group-hover:-translate-x-1"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="wave pointer-events-none"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#fafafa"
          fillOpacity="1"
          d="M0,160L120,181.3C240,203,480,245,720,229.3C960,213,1200,139,1320,101.3L1440,64L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}

export default SliderPage;
