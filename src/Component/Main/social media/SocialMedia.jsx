import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { socialPosts } from '../../../data/siteData';

function SocialMedia() {
  const featuredPost = socialPosts.find((p) => p.featured) || socialPosts[0];
  const gridPosts = socialPosts.filter((p) => p.id !== featuredPost.id);

  return (
    <section className="irancell-social-media-container relative bg-zinc-100 py-14 sm:py-20 mt-8">
      <svg
        viewBox="0 0 1366 19.18"
        preserveAspectRatio="none"
        className="wave2 pointer-events-none"
      >
        <path
          d="M683.1,18.3C386.63,18.3,129.24,10.85,0,0V19.18H1366V0C1236.66,10.84,979.37,18.3,683.1,18.3Z"
          fill="#f4f4f5"
        ></path>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div
          dir="rtl"
          className="rounded-3xl bg-white border border-zinc-200/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right">
            <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-1 shadow-lg">
              <div className="flex h-full w-full items-center justify-center rounded-[1.3rem] bg-zinc-950 text-[#ffcc00]">
                <i className="bi bi-instagram text-4xl inline-flex"></i>
              </div>
              <span className="absolute -bottom-1 -left-1 flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-white border-2 border-white text-xs">
                <i className="bi bi-patch-check-fill inline-flex"></i>
              </span>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
                  ایرانسل در اینستاگرام
                </h2>
                <span
                  dir="ltr"
                  className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-extrabold text-amber-900"
                >
                  @irancell
                </span>
              </div>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 font-medium">
                اولین نفر از جشنواره‌ها، قرعه‌کشی‌ها و سرویس‌های نسل جدید ایرانسل باخبر شوید.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-3 rounded-full bg-[#ffcc00] hover:bg-zinc-950 text-zinc-950 hover:text-[#ffcc00] px-7 py-3.5 text-sm sm:text-base font-black transition-colors duration-200 shadow-md"
          >
            <i className="bi bi-instagram text-lg inline-flex"></i>
            <span>دنبال کنید</span>
            <i className="bi bi-arrow-left inline-flex"></i>
          </button>
        </div>

        {/* Mobile Slider */}
        <div className="mt-8 md:hidden">
          <Swiper
            slidesPerView={1.08}
            spaceBetween={14}
            loop={true}
            navigation={true}
            pagination={{ clickable: true }}
            modules={[Navigation, Pagination]}
            className="!pb-10"
          >
            {socialPosts.map((post) => (
              <SwiperSlide key={post.id}>
                <div className="relative rounded-3xl overflow-hidden aspect-square shadow-md">
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 text-right">
                    <p dir="rtl" className="text-xs text-white line-clamp-2 leading-relaxed">
                      {post.caption}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-5 mt-8">
          {/* 2x2 Grid */}
          <div className="md:col-span-6 grid grid-cols-2 gap-5">
            {gridPosts.map((post) => (
              <div
                key={post.id}
                className="group relative rounded-3xl overflow-hidden aspect-square shadow-sm border border-zinc-200/80 cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  dir="rtl"
                  className="absolute inset-0 bg-zinc-950/80 backdrop-blur-[2px] p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#ffcc00]">
                    <span className="inline-flex items-center gap-1">
                      <i className="bi bi-heart-fill"></i>
                      {post.likes}
                    </span>
                    <i className="bi bi-instagram text-base"></i>
                  </div>
                  <p className="text-xs lg:text-sm text-zinc-100 leading-relaxed line-clamp-4 text-right font-medium">
                    {post.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Large Featured Card */}
          <div className="md:col-span-6">
            <div className="group relative h-full rounded-3xl overflow-hidden aspect-square shadow-md border border-zinc-200/80 cursor-pointer">
              <img
                src={featuredPost.image}
                alt={featuredPost.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                dir="rtl"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent p-7 flex flex-col justify-end text-right"
              >
                <span className="w-fit rounded-full bg-[#ffcc00] px-3 py-1 text-xs font-black text-zinc-950 mb-3">
                  پست ویژه اینستاگرام • {featuredPost.likes} پسند
                </span>
                <p className="text-sm lg:text-base text-white font-semibold leading-relaxed">
                  {featuredPost.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SocialMedia;
