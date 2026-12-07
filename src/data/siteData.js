// Curated data & custom inline illustrations for Irancell Digital Portal
// Self-contained SVG artworks ensure zero broken external links and instant rendering (<1ms).

const svgToDataUri = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export const newsIllustrations = {
  fiveG: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0a0c"/>
          <stop offset="55%" stop-color="#1a1708"/>
          <stop offset="100%" stop-color="#3a2e00"/>
        </linearGradient>
        <radialGradient id="glow1" cx="0.7" cy="0.35" r="0.55">
          <stop offset="0%" stop-color="#ffcc00" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffcc00" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg1)"/>
      <rect width="640" height="480" fill="url(#glow1)"/>
      <g stroke="#ffcc00" stroke-opacity="0.18" fill="none">
        <circle cx="450" cy="180" r="70" stroke-width="2"/>
        <circle cx="450" cy="180" r="120" stroke-width="1.5" stroke-dasharray="8 8"/>
        <circle cx="450" cy="180" r="175" stroke-width="1"/>
        <circle cx="450" cy="180" r="230" stroke-width="1" stroke-dasharray="4 10"/>
      </g>
      <g fill="#ffcc00" opacity="0.85">
        <rect x="90" y="250" width="38" height="150" rx="4" opacity="0.25"/>
        <rect x="140" y="210" width="46" height="190" rx="4" opacity="0.35"/>
        <rect x="200" y="170" width="52" height="230" rx="4" opacity="0.45"/>
        <rect x="268" y="230" width="42" height="170" rx="4" opacity="0.3"/>
      </g>
      <g transform="translate(380, 125)">
        <rect x="0" y="0" width="140" height="110" rx="24" fill="#ffcc00"/>
        <text x="70" y="74" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="60" fill="#111">5G</text>
      </g>
      <path d="M0 400 Q 220 365 640 405 L 640 480 L 0 480 Z" fill="#09090b" opacity="0.7"/>
    </svg>
  `),
  sustainability: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#071f18"/>
          <stop offset="55%" stop-color="#0d3b2e"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
        <radialGradient id="glow2" cx="0.3" cy="0.3" r="0.6">
          <stop offset="0%" stop-color="#34d399" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#ffcc00" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg2)"/>
      <rect width="640" height="480" fill="url(#glow2)"/>
      <circle cx="320" cy="210" r="115" fill="none" stroke="#34d399" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="320" cy="210" r="85" fill="#10b981" fill-opacity="0.18"/>
      <path d="M320 135 C 375 135, 395 195, 355 240 C 330 268, 295 268, 280 245 C 265 222, 275 160, 320 135 Z" fill="#ffcc00"/>
      <path d="M320 265 L320 175 M320 215 L348 192 M320 232 L296 212" stroke="#071f18" stroke-width="6" stroke-linecap="round"/>
      <g fill="#a7f3d0" opacity="0.3">
        <circle cx="140" cy="120" r="8"/>
        <circle cx="510" cy="150" r="12"/>
        <circle cx="480" cy="300" r="6"/>
        <circle cx="170" cy="290" r="10"/>
      </g>
    </svg>
  `),
  inotex: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="50%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#312e81"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg3)"/>
      <g stroke="#818cf8" stroke-opacity="0.22" stroke-width="1.5">
        <line x1="120" y1="120" x2="280" y2="190"/>
        <line x1="280" y1="190" x2="460" y2="130"/>
        <line x1="280" y1="190" x2="350" y2="310"/>
        <line x1="460" y1="130" x2="520" y2="270"/>
        <line x1="120" y1="120" x2="180" y2="290"/>
        <line x1="180" y1="290" x2="350" y2="310"/>
      </g>
      <g>
        <circle cx="120" cy="120" r="14" fill="#ffcc00"/>
        <circle cx="280" cy="190" r="28" fill="#ffcc00"/>
        <circle cx="460" cy="130" r="18" fill="#38bdf8"/>
        <circle cx="350" cy="310" r="20" fill="#a78bfa"/>
        <circle cx="520" cy="270" r="14" fill="#ffcc00"/>
        <circle cx="180" cy="290" r="16" fill="#38bdf8"/>
      </g>
      <rect x="235" y="90" width="170" height="44" rx="22" fill="#ffcc00"/>
      <text x="320" y="119" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="20" fill="#111">INOTEX PITCH</text>
    </svg>
  `),
  connectedCar: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#18181b"/>
          <stop offset="60%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg4)"/>
      <g fill="none" stroke="#ffcc00" stroke-width="4" stroke-linecap="round" opacity="0.75">
        <path d="M275 135 A 65 65 0 0 1 365 135"/>
        <path d="M250 110 A 100 100 0 0 1 390 110" opacity="0.6"/>
        <path d="M225 85 A 135 135 0 0 1 415 85" opacity="0.35"/>
      </g>
      <path d="M165 265 L215 205 L425 205 L475 265 L505 275 L505 320 L135 320 L135 275 Z" fill="#ffcc00"/>
      <path d="M228 215 L412 215 L448 260 L192 260 Z" fill="#18181b"/>
      <circle cx="215" cy="320" r="32" fill="#09090b" stroke="#e4e4e7" stroke-width="8"/>
      <circle cx="425" cy="320" r="32" fill="#09090b" stroke="#e4e4e7" stroke-width="8"/>
    </svg>
  `),
};

export const socialIllustrations = {
  featured0900: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="s1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111113"/>
          <stop offset="60%" stop-color="#1f1b08"/>
          <stop offset="100%" stop-color="#ffcc00"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#s1)"/>
      <circle cx="480" cy="120" r="190" fill="#ffcc00" opacity="0.16"/>
      <rect x="95" y="140" width="410" height="270" rx="34" fill="#18181b" stroke="#ffcc00" stroke-width="4"/>
      <rect x="135" y="190" width="88" height="68" rx="12" fill="#ffcc00"/>
      <path d="M155 190 V258 M198 190 V258 M135 224 H223" stroke="#18181b" stroke-width="3"/>
      <text x="360" y="242" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="62" fill="#ffcc00">0900</text>
      <text x="300" y="348" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="28" fill="#ffffff">MTN Irancell Permanent SIM</text>
      <rect x="190" y="455" width="220" height="52" rx="26" fill="#ffcc00"/>
      <text x="300" y="489" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#111">900.ir</text>
    </svg>
  `),
  superApp: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <defs>
        <linearGradient id="s2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffcc00"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
      <rect width="500" height="500" fill="url(#s2)"/>
      <circle cx="250" cy="250" r="180" fill="#fff" opacity="0.22"/>
      <rect x="165" y="85" width="170" height="330" rx="32" fill="#111827"/>
      <rect x="180" y="115" width="140" height="270" rx="18" fill="#1f2937"/>
      <circle cx="250" cy="195" r="42" fill="#ffcc00"/>
      <text x="250" y="205" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#111">My</text>
      <rect x="200" y="260" width="100" height="16" rx="8" fill="#ffcc00"/>
      <rect x="210" y="290" width="80" height="12" rx="6" fill="#9ca3af"/>
      <rect x="200" y="330" width="100" height="32" rx="16" fill="#ffcc00"/>
    </svg>
  `),
  customNumber: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#18181b"/>
      <circle cx="110" cy="110" r="130" fill="#ffcc00" opacity="0.15"/>
      <circle cx="420" cy="400" r="140" fill="#ffcc00" opacity="0.12"/>
      <rect x="70" y="175" width="360" height="150" rx="28" fill="#27272a" stroke="#ffcc00" stroke-width="3"/>
      <text x="250" y="245" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="44" fill="#ffcc00">0900 XXX XXXX</text>
      <text x="250" y="292" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="20" fill="#e4e4e7">Choose Your Exclusive Number</text>
    </svg>
  `),
  digitalLifestyle: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <defs>
        <linearGradient id="s4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="100%" stop-color="#312e81"/>
        </linearGradient>
      </defs>
      <rect width="500" height="500" fill="url(#s4)"/>
      <g fill="#ffcc00">
        <rect x="105" y="105" width="125" height="125" rx="28"/>
        <rect x="270" y="270" width="125" height="125" rx="28"/>
      </g>
      <g fill="#38bdf8" opacity="0.9">
        <rect x="270" y="105" width="125" height="125" rx="28"/>
        <rect x="105" y="270" width="125" height="125" rx="28"/>
      </g>
      <circle cx="250" cy="250" r="54" fill="#111827" stroke="#fff" stroke-width="5"/>
      <text x="250" y="260" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="26" fill="#ffcc00">MTN</text>
    </svg>
  `),
  speed5G: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">
      <defs>
        <linearGradient id="s5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#09090b"/>
          <stop offset="100%" stop-color="#292524"/>
        </linearGradient>
      </defs>
      <rect width="500" height="500" fill="url(#s5)"/>
      <path d="M110 320 A 150 150 0 1 1 390 320" fill="none" stroke="#3f3f46" stroke-width="24" stroke-linecap="round"/>
      <path d="M110 320 A 150 150 0 0 1 375 210" fill="none" stroke="#ffcc00" stroke-width="24" stroke-linecap="round"/>
      <line x1="250" y1="265" x2="345" y2="195" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
      <circle cx="250" cy="265" r="18" fill="#ffcc00"/>
      <text x="250" y="380" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="56" fill="#ffcc00">5G ULTRA</text>
    </svg>
  `),
};

export const quickActions = [
  {
    id: 'simcard',
    title: 'خرید سیم‌کارت',
    subtitle: 'ارسال سریع و انتخاب شماره',
    icon: 'bi-sim-fill',
    badge: 'محبوب',
  },
  {
    id: 'internet',
    title: 'بسته‌های اینترنت',
    subtitle: 'همراه 4G/5G و TD-LTE',
    icon: 'bi-wifi',
    badge: 'پرفروش',
  },
  {
    id: 'my-irancell',
    title: 'ایرانسل‌من',
    subtitle: 'مدیریت یکپارچه حساب',
    icon: 'bi-phone-fill',
  },
  {
    id: 'charge',
    title: 'خرید شارژ و قبض',
    subtitle: 'شارژ شگفت‌انگیز و پرداخت آنی',
    icon: 'bi-lightning-charge-fill',
  },
  {
    id: 'ussd',
    title: 'کدهای دستوری',
    subtitle: 'دسترسی سریع با *۵۵۵#',
    icon: 'bi-hash',
  },
  {
    id: 'support',
    title: 'پشتیبانی ۲۴/۷',
    subtitle: 'پاسخگویی آنلاین و تلفنی',
    icon: 'bi-headset',
  },
];

export const newsItems = [
  {
    id: 1,
    category: 'شبکه نسل پنجم',
    date: '۱۴۰۵/۰۹/۱۵',
    readTime: '۳ دقیقه مطالعه',
    title:
      'وزیر ارتباطات چهارصدمین سایت نسل ۵ ایرانسل را افتتاح کرد / تأکید بر نقش‌آفرینی فعال ایرانسل در توسعه اینترنت اشیا',
    image: newsIllustrations.fiveG,
  },
  {
    id: 2,
    category: 'مسئولیت اجتماعی',
    date: '۱۴۰۵/۰۹/۱۲',
    readTime: '۴ دقیقه مطالعه',
    title: 'گزارش جامع پایداری و توسعه سبز دیجیتال ایرانسل منتشر شد',
    image: newsIllustrations.sustainability,
  },
  {
    id: 3,
    category: 'نوآوری و استارتاپ',
    date: '۱۴۰۵/۰۹/۰۸',
    readTime: '۲ دقیقه مطالعه',
    title: 'رویداد اینوتکس پیچ با حمایت ویژه ایرانسل و حضور تیم‌های فناور برگزار شد',
    image: newsIllustrations.inotex,
  },
  {
    id: 4,
    category: 'هوشمندسازی',
    date: '۱۴۰۵/۰۹/۰۳',
    readTime: '۳ دقیقه مطالعه',
    title: 'لوح زرین نوآوری برتر ایرانی برای سامانه خودرو متصل ایرانسل',
    image: newsIllustrations.connectedCar,
  },
];

export const digitalApps = [
  {
    id: 'my-irancell',
    name: 'ایرانسل‌من',
    tagline: 'سوپراپلیکیشن جامع دیجیتال',
    heading: 'سوپراپلیکیشنی با بیشترین قابلیت‌ها!',
    description:
      'مدیریت کامل حساب، خرید بسته اینترنت، پرداخت قبض، کارت‌به‌کارت و ده‌ها خدمت دیجیتال در یک اپلیکیشن هوشمند.',
    icon: 'bi-grid-1x2-fill',
    accent: '#ffcc00',
    themeBg: 'from-zinc-900 via-zinc-800 to-amber-950',
    cardAccent: '#f59e0b',
    audioGuide: true,
    hasDownload: true,
    features: ['مدیریت چند حساب همزمان', 'هدیه ویژه نصب و ورود', 'کیف پول دیجیتال یکپارچه'],
    stats: '+۴۵ میلیون کاربر فعال',
  },
  {
    id: 'lenz',
    name: 'لنز ایرانسل',
    tagline: 'پخش زنده، فیلم و سریال',
    heading: 'دیدنی‌ترین برنامه‌های پخش زنده از دریچه لنز!',
    description:
      'تماشای آنلاین رقابت‌های ورزشی، مسابقات حساس فوتبال، کنسرت‌های موسیقی و جدیدترین فیلم‌ها و سریال‌های روز با ترافیک نیم‌بها.',
    icon: 'bi-play-btn-fill',
    accent: '#ef4444',
    themeBg: 'from-rose-950 via-red-900 to-zinc-900',
    cardAccent: '#ef4444',
    hasDownload: true,
    features: ['کیفیت Full HD و 4K', 'آرشیو شبکه‌های تلویزیونی', 'مصرف اینترنت ترجیحی'],
    stats: '+۱۰۰ کانال پخش زنده',
  },
  {
    id: 'dana-plus',
    name: 'دانا پلاس',
    tagline: 'کلاس آنلاین و وبینار',
    heading: 'تجربه نوین تبادل آنلاین دانش!',
    description:
      'پلتفرم ابری و پایدار جهت برگزاری کلاس‌های آنلاین، جلسات کاری، همایش‌ها و وبینارهای سازمانی بدون نیاز به نصب نرم‌افزار.',
    icon: 'bi-easel2-fill',
    accent: '#10b981',
    themeBg: 'from-emerald-950 via-teal-900 to-zinc-900',
    cardAccent: '#10b981',
    hasDownload: false,
    features: ['اشتراک‌گذاری صفحه و تخته سفید', 'ضبط ابری جلسات', 'پشتیبانی از صدها شرکت‌کننده'],
    stats: 'پایداری ۹۹.۹٪ سرورهای داخلی',
  },
  {
    id: 'jib-jet',
    name: 'جیب‌جت',
    tagline: 'کیف پول دیجیتال',
    heading: 'جیب‌جت، کیف پول دیجیتال ایرانسل!',
    description:
      'پرداخت سریع و امن برای دریافت انبوهی از خدمات روزمره، خرید خرد و پرداخت درون‌برنامه‌ای در تمامی اپلیکیشن‌ها فقط با یک کلیک.',
    icon: 'bi-wallet2',
    accent: '#fbbf24',
    themeBg: 'from-neutral-950 via-stone-900 to-yellow-950',
    cardAccent: '#eab308',
    hasDownload: false,
    features: ['پرداخت آنی بدون رمز دوم', 'انتقال وجه آنی بین کیف‌پول‌ها', 'امنیت چندلایه بانکی'],
    stats: 'تراکنش در کمتر از ۱ ثانیه',
  },
  {
    id: 'pishvaz-music',
    name: 'آهنگ پیشواز',
    tagline: 'آوای انتظار اختصاصی',
    heading: 'تبدیل لحظات انتظار به خوشایندترین زمان!',
    description:
      'گنجینه‌ای بی‌همتا از هزاران ترانه، موسیقی سنتی، پاپ، نواهای مذهبی و آواهای آرامش‌بخش برای تماس‌گیرندگان شما.',
    icon: 'bi-music-note-beamed',
    accent: '#06b6d4',
    themeBg: 'from-cyan-950 via-sky-900 to-slate-900',
    cardAccent: '#06b6d4',
    hasDownload: false,
    features: ['فعالسازی آنی با یک کلیک', 'دسته‌بندی متنوع هنرمندان', 'امکان اهدا کد پیشواز به دوستان'],
    stats: '+۵۰ هزار قطعه صوتی',
  },
  {
    id: 'charkhooneh',
    name: 'چارخونه',
    tagline: 'بازار جامع محتوای دیجیتال',
    heading: 'فرصت گشت‌وگذار در بازار جامع محتوای دیجیتال!',
    description:
      'دسترسی نامحدود به دنیایی از کتاب‌های صوتی و الکترونیکی، مجلات، بازی‌ها و اپلیکیشن‌های کاربردی اندروید.',
    icon: 'bi-bag-heart-fill',
    accent: '#818cf8',
    themeBg: 'from-indigo-950 via-violet-900 to-slate-900',
    cardAccent: '#6366f1',
    hasDownload: true,
    features: ['هزاران کتاب صوتی و متنی', 'به‌روزرسانی خودکار برنامه‌ها', 'ترافیک رایگان برای مشترکان'],
    stats: '+۲۰ هزار عنوان محتوا',
  },
  {
    id: 'kids-teenager',
    name: 'کودک و نوجوان',
    tagline: 'فضای مجازی امن خانواده',
    heading: 'اینترنت ایمن و هدفمند برای کودکان!',
    description:
      'دسترسی به محتواهای دیجیتالی آموزشی، انیمیشن و بازی‌های سرگرم‌کننده متناسب با رده سنی کودکان و نوجوانان با نظارت والدین.',
    icon: 'bi-balloon-heart-fill',
    accent: '#f472b6',
    themeBg: 'from-amber-900 via-orange-900 to-stone-900',
    cardAccent: '#f59e0b',
    hasDownload: false,
    features: ['فیلترینگ هوشمند محتوای نامناسب', 'مدیریت زمان استفاده توسط والدین', 'سرگرمی‌های خلاقانه و آموزشی'],
    stats: 'محیط ۱۰۰٪ امن کودک',
  },
  {
    id: 'learning',
    name: 'آکادمی ایرانسل',
    tagline: 'جریان پویای یادگیری',
    heading: 'جریان پویای یادگیری مهارت‌های آینده!',
    description:
      'دوره‌های تخصصی مدیریت پروژه حرفه‌ای، هوش مصنوعی، رایانش ابری، علوم داده و تحول دیجیتال با گواهینامه معتبر.',
    icon: 'bi-mortarboard-fill',
    accent: '#38bdf8',
    themeBg: 'from-slate-900 via-zinc-800 to-neutral-900',
    cardAccent: '#38bdf8',
    hasDownload: false,
    features: ['اساتید برجسته صنعت تلکام و IT', 'پروژه‌های عملی محور', 'گواهینامه معتبر پایان دوره'],
    stats: '+۱۲۰ دوره تخصصی',
  },
];

export const shopCategories = [
  {
    id: 'internet-packages',
    title: 'بسته‌های اینترنت',
    subtitle: 'بسته‌های اینترنت پرسرعت و به‌صرفه، با حجم‌ها و بازه‌های زمانی متنوع',
    icon: 'bi-globe2',
    ctaDefault: 'مشاهده بسته‌ها',
    items: [
      {
        title: 'بسته اینترنت همراه 4G / 5G',
        badge: 'پرفروش‌ترین',
        icon: 'bi-reception-4',
        priceHint: 'شروع از ۱۵,۰۰۰ تومان',
        features: [
          'بالاترین سرعت نسل ۴.۵ و ۵ ایرانسل',
          'تنوع بسته‌های ساعتی، روزانه و ماهانه',
          'خرید و فعال‌سازی آنی آنلاین',
        ],
        cta: 'مشاهده بسته‌ها',
      },
      {
        title: 'بسته اینترنت ثابت TD-LTE',
        badge: 'ویژه خانگی و اداری',
        icon: 'bi-router-fill',
        priceHint: 'حجم‌های تا ۵۰۰ گیگابایت',
        features: [
          'بسته‌های پرحجم ویژه مودم‌های ثابت TD-LTE',
          'مناسب استریم، دورکاری و مصرف سازمانی',
          'پایداری بالا بدون نیاز به خط تلفن ثابت',
        ],
        cta: 'مشاهده بسته‌ها',
      },
      {
        title: 'بسته اینترنت چندکاربره',
        badge: 'اقتصادی',
        icon: 'bi-people-fill',
        priceHint: 'اشتراک تا ۵ نفر',
        features: [
          'مصرف اینترنت اشتراکی بدون محدودیت مکانی',
          'صرفه‌جویی چشمگیر در هزینه خانواده و تیم',
          'مدیریت سهمیه اعضا از طریق ایرانسل‌من',
        ],
        cta: 'مشاهده بسته‌ها',
      },
    ],
  },
  {
    id: 'simcards',
    title: 'سیم‌کارت',
    subtitle: 'سیم‌کارت‌های دائمی و اعتباری با مزایای منحصربه‌فرد و هدایای خوش‌آمدگویی ویژه!',
    icon: 'bi-sim-fill',
    ctaDefault: 'خرید سیم‌کارت',
    items: [
      {
        title: 'سیم‌کارت با پیش‌شماره ۰۹۰۰',
        badge: 'تشریفاتی و رند',
        icon: 'bi-award-fill',
        priceHint: 'انتخاب شماره دلخواه',
        features: [
          '۲۰ گیگابایت اینترنت پرسرعت هدیه',
          '۹۰۰ دقیقه مکالمه رایگان با خطوط داخلی',
          '۹۰۰ پیامک رایگان به تمام اپراتورها',
        ],
        cta: 'انتخاب شماره ۰۹۰۰',
      },
      {
        title: 'سیم‌کارت دائمی ایرانسل',
        badge: 'پیشنهاد ویژه',
        icon: 'bi-patch-check-fill',
        priceHint: 'امکان پرداخت اقساطی',
        features: [
          '۲۰ گیگابایت اینترنت هدیه فعال‌سازی',
          'نیم‌بها شدن تعرفه مکالمات درون‌شبکه',
          'عدم قطع خط به دلیل اتمام شارژ',
        ],
        cta: 'خرید سیم‌کارت دائمی',
      },
      {
        title: 'سیم‌کارت اعتباری ایرانسل',
        badge: 'اقتصادی',
        icon: 'bi-lightning-fill',
        priceHint: 'تحویل فوری درب منزل',
        features: [
          '۵ گیگابایت اینترنت پرسرعت هدیه',
          '۶۰ دقیقه مکالمه رایگان داخلی',
          '۶۰ پیامک رایگان و کنترل کامل هزینه',
        ],
        cta: 'خرید سیم‌کارت اعتباری',
      },
    ],
  },
  {
    id: 'products',
    title: 'مودم و دستگاه‌ها',
    subtitle: 'با تنوعی از مودم‌های 5G / TD-LTE و دستگاه‌های هوشمند، از زندگی در جهان ارتباطات لذت ببرید!',
    icon: 'bi-hdd-network-fill',
    ctaDefault: 'اطلاعات بیشتر',
    items: [
      {
        title: 'مودم همراه FD-M40 G1',
        badge: 'قابل حمل',
        icon: 'bi-broadcast-pin',
        priceHint: 'باتری بادوام ۳۰۰۰mAh',
        features: [
          'طراحی جیبی و سبک با نمایشگر وضعیت',
          'پشتیبانی از شبکه‌های 4G / LTE پرسرعت',
          'اتصال همزمان تا ۱۰ کاربر از طریق Wi-Fi',
        ],
        cta: 'مشاهده و خرید مودم',
      },
      {
        title: 'مودم رومیزی TD-LTE / 4.5G',
        badge: 'قدرت سیگنال بالا',
        icon: 'bi-router',
        priceHint: 'همراه با سیم‌کارت هدیه',
        features: [
          'همراه با سیم‌کارت TD-LTE و FD ایرانسل',
          'دارای پورت‌های شبکه گیگابیتی LAN',
          'پوشش گسترده Wi-Fi دو بانده برای منزل و شرکت',
        ],
        cta: 'مشاهده و خرید مودم',
      },
      {
        title: 'مودم هوشمند نسل پنجم 5G',
        badge: 'فوق سریع',
        icon: 'bi-cpu-fill',
        priceHint: 'سرعت تا ۱ گیگابیت',
        features: [
          'پشتیبانی از Wi-Fi 6 و شبکه نسل ۵ ایرانسل',
          'مناسب گیمینگ، استریم 4K و کسب‌وکارها',
          'نصب آسان بدون نیاز به سیم‌کشی مخابراتی',
        ],
        cta: 'مشاهده و خرید مودم',
      },
    ],
  },
];

export const socialPosts = [
  {
    id: 1,
    featured: true,
    image: socialIllustrations.featured0900,
    likes: '۱۲.۴K',
    caption:
      'سیم‌کارت ۰۹۰۰، یه سیم‌کارت دائمی متمایزه که می‌تونین خودتون شماره‌ش رو انتخاب کنین! خرید از سوپراپلیکیشن ایرانسل‌من یا فروشگاه اینترنتی ایرانسل • 900.ir',
  },
  {
    id: 2,
    image: socialIllustrations.superApp,
    likes: '۹.۸K',
    caption:
      'همیشه در دسترس، همیشه کامل. سوپراپلیکیشن ایرانسل‌من با پوشش جامع خدمات دیجیتال، دستیار هوشمند روزمره شماست.',
  },
  {
    id: 3,
    image: socialIllustrations.customNumber,
    likes: '۸.۱K',
    caption:
      'با خرید سیم‌کارت‌های ۰۹۰۰ هم شماره دلخواه‌تون رو انتخاب کنین و هم صاحب یه پیش‌شماره به‌یادموندنی بشین.',
  },
  {
    id: 4,
    image: socialIllustrations.digitalLifestyle,
    likes: '۷.۵K',
    caption:
      'خانواده بزرگ محصولات دیجیتال ایرانسل؛ از تماشای زنده در لنز تا آموزش و کتاب در چارخونه و داناپلاس.',
  },
  {
    id: 5,
    image: socialIllustrations.speed5G,
    likes: '۱۵.۲K',
    caption:
      'سرعت تکنولوژی حرف اول رو برای پیشرفت می‌زنه! با نسل پنجم اینترنت ایرانسل بر نقطه اوج سرعت بایستید.',
  },
];
