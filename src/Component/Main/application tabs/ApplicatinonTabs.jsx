import React, { useState } from 'react';
import { digitalApps } from '../../../data/siteData';

function ApplicatinonTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('right');

  const handleSelect = (index) => {
    if (index === activeIndex) return;
    setSlideDirection(index > activeIndex ? 'left' : 'right');
    setActiveIndex(index);
  };

  const activeApp = digitalApps[activeIndex];

  return (
    <section id="apps" className="application-tabs-wrapper mt-4">
      {/* Top Tab Bar */}
      <div className="bg-zinc-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div
            dir="rtl"
            role="tablist"
            aria-label="اپلیکیشن‌های دیجیتال ایرانسل"
            className="flex items-center justify-between gap-1.5 sm:gap-3 overflow-x-auto py-3 no-scrollbar"
          >
            {digitalApps.map((app, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={app.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(index)}
                  className={`group flex flex-col items-center justify-center shrink-0 min-w-[78px] sm:min-w-[108px] rounded-2xl px-3 py-3 transition-all duration-300 ${
                    isActive
                      ? 'bg-zinc-800 ring-2 ring-[#ffcc00] shadow-lg shadow-black/40 -translate-y-0.5'
                      : 'hover:bg-white/5 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-[#ffcc00] text-zinc-950 scale-105'
                        : 'bg-zinc-800 text-zinc-300 group-hover:text-white'
                    }`}
                  >
                    <i className={`bi ${app.icon} text-lg sm:text-xl inline-flex`}></i>
                  </div>
                  <span
                    className={`mt-2 text-[11px] sm:text-xs font-extrabold whitespace-nowrap transition ${
                      isActive ? 'text-[#ffcc00]' : 'text-zinc-300 group-hover:text-white'
                    }`}
                  >
                    {app.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active App Showcase Panel */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${activeApp.themeBg} text-white transition-colors duration-500`}
      >
        {/* Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: activeApp.accent }}
        />

        <div
          key={activeApp.id}
          dir="rtl"
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center ${
            slideDirection === 'left' ? 'animate-slideInLeft' : 'animate-slideInRight'
          }`}
        >
          {/* Text & CTA Column */}
          <div className="md:col-span-7 text-right">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#ffcc00]">
              <i className={`bi ${activeApp.icon} inline-flex`}></i>
              <span>{activeApp.tagline}</span>
              <span className="text-white/40">•</span>
              <span className="text-zinc-200">{activeApp.stats}</span>
            </div>

            <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-black leading-tight">
              {activeApp.heading}
            </h3>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-zinc-200 leading-relaxed max-w-2xl">
              {activeApp.description}
            </p>

            {/* Key Feature Chips */}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {activeApp.features.map((feat) => (
                <li
                  key={feat}
                  className="inline-flex items-center gap-2 rounded-xl bg-black/25 border border-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-100"
                >
                  <i className="bi bi-check-circle-fill text-[#ffcc00] inline-flex"></i>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {activeApp.audioGuide && (
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#ffcc00] cursor-pointer hover:underline">
                <i className="bi bi-soundwave text-lg inline-flex"></i>
                <span>پخش راهنمای صوتی معرفی اپلیکیشن</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {activeApp.hasDownload && (
                <button
                  type="button"
                  className="inline-flex items-center gap-3 rounded-full bg-[#ffcc00] hover:bg-amber-300 text-zinc-950 px-6 py-3 text-sm font-black shadow-lg shadow-[#ffcc00]/20 transition"
                >
                  <i className="bi bi-download inline-flex"></i>
                  <span>دانلود مستقیم اپلیکیشن</span>
                </button>
              )}
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 text-sm font-bold transition"
              >
                <span>اطلاعات بیشتر و نسخه وب</span>
                <i className="bi bi-arrow-left inline-flex"></i>
              </button>
            </div>
          </div>

          {/* Interactive Device Mockup Preview */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-[250px] sm:w-[275px] rounded-[2.5rem] bg-zinc-950 p-3 shadow-2xl border-4 border-zinc-800">
              {/* Notch */}
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-zinc-800" />
              {/* Screen */}
              <div className="rounded-[2rem] bg-gradient-to-b from-zinc-900 to-zinc-950 p-5 border border-white/5">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span>5G • Irancell</span>
                  <i className="bi bi-battery-full text-emerald-400"></i>
                </div>

                <div className="mt-5 flex flex-col items-center text-center">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-zinc-950 shadow-lg"
                    style={{ backgroundColor: activeApp.accent }}
                  >
                    <i className={`bi ${activeApp.icon} text-3xl inline-flex`}></i>
                  </div>
                  <h4 className="mt-3 text-lg font-black text-white">{activeApp.name}</h4>
                  <p className="mt-1 text-xs text-zinc-400">{activeApp.tagline}</p>
                </div>

                <div className="mt-5 space-y-2.5">
                  {activeApp.features.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-zinc-200 truncate">{item}</span>
                      <span className="text-[10px] font-black text-[#ffcc00]">#{idx + 1}</span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-5 rounded-xl py-2.5 text-center text-xs font-black text-zinc-950"
                  style={{ backgroundColor: activeApp.accent }}
                >
                  ورود به {activeApp.name}
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1366 19.18"
          preserveAspectRatio="none"
          className="wave1 pointer-events-none"
        >
          <path
            fill="#ffffff"
            d="M683.1,18.3C386.63,18.3,129.24,10.85,0,0V19.18H1366V0C1236.66,10.84,979.37,18.3,683.1,18.3Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}

export default ApplicatinonTabs;
