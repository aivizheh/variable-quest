import { Level, World } from '../types';

export const WORLDS: World[] = [
  {
    id: 1,
    name: 'شهر متغیرها',
    englishName: 'Variable City',
    description: 'آشنایی با مفهوم اولیه متغیر، نام‌گذاری و مقداردهی در پایتون',
    icon: '🌆',
    color: 'from-cyan-500 to-blue-600',
    bgGradient: 'from-slate-900 via-cyan-950 to-slate-950',
    levels: [1, 2, 3, 4]
  },
  {
    id: 2,
    name: 'آزمایشگاه انواع داده',
    englishName: 'Variable Lab',
    description: 'شناخت انواع داده‌ها مانند اعداد (Integer)، متن (String) و منطقی (Boolean)',
    icon: '🧪',
    color: 'from-purple-500 to-indigo-600',
    bgGradient: 'from-slate-900 via-purple-950 to-slate-950',
    levels: [5, 6, 7]
  },
  {
    id: 3,
    name: 'کارخانه تغییر متغیر',
    englishName: 'Variable Factory',
    description: 'تغییر مقادیر، به‌روزرسانی متغیرها و جابه‌جایی مقادیر در حافظه',
    icon: '🏭',
    color: 'from-amber-500 to-orange-600',
    bgGradient: 'from-slate-900 via-amber-950 to-slate-950',
    levels: [8, 9, 10]
  },
  {
    id: 4,
    name: 'کوه‌های باگ',
    englishName: 'Bug Mountains',
    description: 'شناسایی و رفع خطاهای رایج متغیرها مانند Case-Sensitivity و NameError',
    icon: '🐛',
    color: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-slate-900 via-emerald-950 to-slate-950',
    levels: [11, 12, 13]
  },
  {
    id: 5,
    name: 'هسته پایتون',
    englishName: 'Python Core',
    description: 'استفاده از متغیرها در بازی واقعی و مبارزه با غول نهایی Variable Boss!',
    icon: '👾',
    color: 'from-rose-500 to-red-600',
    bgGradient: 'from-slate-900 via-rose-950 to-slate-950',
    levels: [14, 15]
  }
];

export const LEVELS: Level[] = [
  // --- WORLD 1 ---
  {
    id: 1,
    worldId: 1,
    title: 'مرحله ۱: بیداری ربات',
    subtitle: 'Wake Up!',
    conceptTitle: 'متغیر (Variable) چیست؟',
    conceptDescription: 'متغیر مانند یک ظرف یا جعبه برچسب‌دار در حافظه رایانه است که می‌توانید یک مقدار (عدد، متن یا ...) را درون آن ذخیره کنید.',
    starterCode: '# یک متغیر به نام energy بسازید و مقدار آن را 100 قرار دهید\n',
    rewardXP: 100,
    rewardCoins: 50,
    interactiveType: 'code',
    objectives: [
      'متغیری به نام energy ایجاد کنید',
      'مقدار آن را برابر 100 قرار دهید',
      'دکمه اجرای کد را بزنید تا ربات روشن شود'
    ],
    expectedVariables: { energy: 100 },
    hints: [
      { id: 1, text: 'نام متغیر را سمت چپ علامت = و مقدار را سمت راست بنویسید.', xpCost: 10 },
      { id: 2, text: 'از دستور energy = 100 استفاده کنید.', codeSnippet: 'energy = 100', xpCost: 20 }
    ]
  },
  {
    id: 2,
    worldId: 1,
    title: 'مرحله ۲: نام‌گذاری قهرمان',
    subtitle: 'Give Me a Name',
    conceptTitle: 'متغیر متنی (String)',
    conceptDescription: 'برای ذخیره‌سازی متن‌ها (String) در متغیر، حتماً باید متن را داخل کوتیشن " " قرار دهید تا پایتون متوجه شود با یک متن روبرو است.',
    starterCode: '# متغیری به نام name ایجاد کنید و اسم خود یا "Amir" را داخل آن قرار دهید\n',
    rewardXP: 120,
    rewardCoins: 60,
    interactiveType: 'code',
    objectives: [
      'متغیری به نام name بسازید',
      'یک مقدار متنی داخل کوتیشن به آن اختصاص دهید (مانند "Amir")',
      'کد را اجرا کنید تا ربات با شما احوال‌پرسی کند'
    ],
    expectedVariables: { name: 'Amir' },
    validationRules: {
      requiredVarNames: ['name'],
      requiredVarTypes: { name: 'string' }
    },
    hints: [
      { id: 1, text: 'متن باید داخل " " باشد؛ مثلاً "Amir" یا "قهرمان".', xpCost: 10 },
      { id: 2, text: 'کد name = "Amir" را بنویسید.', codeSnippet: 'name = "Amir"', xpCost: 20 }
    ]
  },
  {
    id: 3,
    worldId: 1,
    title: 'مرحله ۳: گنجینه سکه‌ها',
    subtitle: 'The Treasure',
    conceptTitle: 'ذخیره‌سازی اعداد (Integers)',
    conceptDescription: 'اعداد نیازی به کوتیشن ندارند. متغیر مقدار 500 را نگه می‌دارد و در رابط کاربری بازی نمایش داده می‌شود.',
    starterCode: '# متغیری به نام gold ایجاد کرده و مقدار آن را 500 بگذارید\n',
    rewardXP: 130,
    rewardCoins: 70,
    interactiveType: 'code',
    objectives: [
      'متغیری به نام gold بسازید',
      'مقدار 500 را بدون کوتیشن درون آن ذخیره کنید',
      'اجرا کنید تا سکه‌ها در UI بازی ظاهر شوند'
    ],
    expectedVariables: { gold: 500 },
    hints: [
      { id: 1, text: 'عدد 500 را بدون کوتیشن بنویسید: gold = 500', xpCost: 10 }
    ]
  },
  {
    id: 4,
    worldId: 1,
    title: 'مرحله ۴: اسکنر متغیرها',
    subtitle: 'Variable Scanner',
    conceptTitle: 'تشخیص مقدار درون متغیر',
    conceptDescription: 'کد زیر در حافظه اجرا شده است. مقدار متغیر gold چیست؟',
    starterCode: '',
    rewardXP: 150,
    rewardCoins: 80,
    interactiveType: 'quiz_variable',
    quizOptions: {
      question: 'کد زیر را بررسی کنید. مقدار نهایی متغیر gold چیست؟',
      codeContext: 'health = 100\nname = "Hero"\ngold = 250',
      options: [
        { id: 'a', text: '100', isCorrect: false, explanation: '100 مقدار health است!' },
        { id: 'b', text: '250', isCorrect: true, explanation: 'عالی! gold برابر 250 تعریف شده است.' },
        { id: 'c', text: '"Hero"', isCorrect: false, explanation: 'Hero مقدار name است.' },
        { id: 'd', text: 'gold', isCorrect: false, explanation: 'gold نام متغیر است، نه مقدار آن!' }
      ]
    },
    objectives: ['پاسخ صحیح درباره مقدار gold را انتخاب کنید'],
    expectedVariables: {},
    hints: [
      { id: 1, text: 'خط gold = 250 را در کد بالا ببینید.', xpCost: 10 }
    ]
  },

  // --- WORLD 2 ---
  {
    id: 5,
    worldId: 2,
    title: 'مرحله ۵: آزمایشگاه اعداد',
    subtitle: 'Number Lab',
    conceptTitle: 'نوع داده عددی (Integer)',
    conceptDescription: 'در پایتون، اعداد صحیح بدون ممیز Integer نامیده می‌شوند.',
    starterCode: '# متغیر age را برابر 20 و score را برابر 950 قرار دهید\nage = 20\n',
    rewardXP: 150,
    rewardCoins: 80,
    interactiveType: 'code',
    objectives: [
      'متغیر age را برابر 20 بگذارید',
      'متغیر score را برابر 950 بگذارید'
    ],
    expectedVariables: { age: 20, score: 950 },
    hints: [
      { id: 1, text: 'در خط دوم بنویسید: score = 950', xpCost: 10 }
    ]
  },
  {
    id: 6,
    worldId: 2,
    title: 'مرحله ۶: دستگاه متن‌ساز',
    subtitle: 'Text Machine',
    conceptTitle: 'کوتیشن‌های رشته (String)',
    conceptDescription: 'اگر دور یک متن کوتیشن نگذارید، پایتون فکر می‌کند آن کلمه یک متغیر دیگر است و خطای NameError می‌دهد!',
    starterCode: '# متغیر language را برابر "Python" قرار دهید\n',
    rewardXP: 160,
    rewardCoins: 85,
    interactiveType: 'code',
    objectives: [
      'متغیر language را با مقدار "Python" مقداردهی کنید',
      'حتماً از " " دور کلمه Python استفاده کنید'
    ],
    expectedVariables: { language: 'Python' },
    hints: [
      { id: 1, text: 'کد صحیح: language = "Python"', codeSnippet: 'language = "Python"', xpCost: 10 }
    ]
  },
  {
    id: 7,
    worldId: 2,
    title: 'مرحله ۷: درگاه منطقی',
    subtitle: 'True or False?',
    conceptTitle: 'نوع داده بولین (Boolean)',
    conceptDescription: 'متغیرهای بولین فقط دو مقدار می‌توانند داشته باشند: True (درست) یا False (نادرست). حروف اول حتماً باید بزرگ باشند.',
    starterCode: '# در آزمایشگاه بسته است (door_open = False)\n# متغیر door_open را برابر True قرار دهید تا در باز شود!\n',
    rewardXP: 180,
    rewardCoins: 90,
    interactiveType: 'code',
    objectives: [
      'متغیر door_open را برابر True قرار دهید',
      'به بزرگ بودن حرف T در True دقت کنید'
    ],
    expectedVariables: { door_open: true },
    hints: [
      { id: 1, text: 'در پایتون True با T بزرگ نوشته می‌شود.', codeSnippet: 'door_open = True', xpCost: 10 }
    ]
  },

  // --- WORLD 3 ---
  {
    id: 8,
    worldId: 3,
    title: 'مرحله ۸: به‌روزرسانی امتیاز',
    subtitle: 'Score Update',
    conceptTitle: 'بازنویسی (Reassignment) متغیر',
    conceptDescription: 'وقتی مقدار جدیدی درون متغیر می‌ریزید، مقدار قبلی پاک شده و مقدار جدید جایگزین می‌شود.',
    starterCode: 'score = 100\n# در خط زیر، score را برابر 500 قرار دهید تا امتیاز به‌روزرسانی شود\n',
    rewardXP: 180,
    rewardCoins: 95,
    interactiveType: 'code',
    objectives: [
      'ابتدا score = 100 بوده است',
      'در خط جدید score = 500 را بنویسید',
      'تغییر انیمیشن ۵۰۰ را در UI مشاهده کنید'
    ],
    expectedVariables: { score: 500 },
    hints: [
      { id: 1, text: 'در خط دوم بنویسید: score = 500', xpCost: 10 }
    ]
  },
  {
    id: 9,
    worldId: 3,
    title: 'مرحله ۹: جابه‌جایی متغیرها',
    subtitle: 'Variable Swap',
    conceptTitle: 'جابه‌جایی مقادیر دو متغیر',
    conceptDescription: 'در پایتون می‌توان مقادیر دو متغیر را هم‌زمان به زیبایی جابه‌جا کرد: x, y = y, x',
    starterCode: 'x = 10\ny = 20\n# کد جابه‌جایی x و y را بنویسید تا x برابر 20 و y برابر 10 شود\n',
    rewardXP: 200,
    rewardCoins: 100,
    interactiveType: 'code',
    objectives: [
      'مقدار x باید به 20 تبدیل شود',
      'مقدار y باید به 10 تبدیل شود',
      'از دستور x, y = y, x استفاده کنید'
    ],
    expectedVariables: { x: 20, y: 10 },
    hints: [
      { id: 1, text: 'از دستور قدرتمند پایتون x, y = y, x استفاده کنید.', codeSnippet: 'x, y = y, x', xpCost: 15 }
    ]
  },
  {
    id: 10,
    worldId: 3,
    title: 'مرحله ۱۰: افزایش انرژی',
    subtitle: 'Energy Boost',
    conceptTitle: 'محاسبات با خود متغیر',
    conceptDescription: 'عبارت energy = energy + 50 مقدار قبلی energy را گرفته، ۵۰ واحد به آن اضافه کرده و دوباره در energy ذخیره می‌کند.',
    starterCode: 'energy = 100\n# 50 واحد انرژی بیشتر اضافه کنید\n',
    rewardXP: 210,
    rewardCoins: 110,
    interactiveType: 'code',
    objectives: [
      'ابتدا energy = 100 است',
      'دستور energy = energy + 50 را بنویسید',
      'مقدار نهایی energy باید 150 شود'
    ],
    expectedVariables: { energy: 150 },
    hints: [
      { id: 1, text: 'بنویسید: energy = energy + 50', xpCost: 10 }
    ]
  },

  // --- WORLD 4 ---
  {
    id: 11,
    worldId: 4,
    title: 'مرحله ۱۱: حساسیت به حروف (Case Sensitivity)',
    subtitle: 'Case Sensitivity Bug',
    conceptTitle: 'تفاوت حروف کوچک و بزرگ در پایتون',
    conceptDescription: 'در پایتون player_name با Player_Name یا playername متفاوت است!',
    starterCode: 'player_name = "Alex"\n# کد زیر باگ دارد! آن را اصلاح کنید:\nprint(playername)\n',
    rewardXP: 220,
    rewardCoins: 115,
    interactiveType: 'code',
    objectives: [
      'کد باگ‌دار بالا را بررسی کنید',
      'نام متغیر درون print را به player_name اصلاح کنید'
    ],
    expectedVariables: { player_name: 'Alex' },
    hints: [
      { id: 1, text: 'به خط دوم دقت کنید: playername زیرخط _ را ندارد!', xpCost: 10 }
    ]
  },
  {
    id: 12,
    worldId: 4,
    title: 'مرحله ۱۲: متغیر تعریف‌نشده (Undefined Variable)',
    subtitle: 'NameError Debug',
    conceptTitle: 'خطای NameError',
    conceptDescription: 'اگر بخواهید از متغیری استفاده کنید که قبلاً ساخته نشده است، پایتون خطای NameError می‌دهد.',
    starterCode: '# متغیر score هنوز ساخته نشده است اما چاپ می‌شود!\n# قبل از print، متغیر score را برابر 100 تعریف کنید\nprint(score)\n',
    rewardXP: 230,
    rewardCoins: 120,
    interactiveType: 'code',
    objectives: [
      'قبل از خط print، خط score = 100 را اضافه کنید',
      'باگ NameError را برطرف کنید'
    ],
    expectedVariables: { score: 100 },
    hints: [
      { id: 1, text: 'در خط اول بنویسید: score = 100', xpCost: 10 }
    ]
  },
  {
    id: 13,
    worldId: 4,
    title: 'مرحله ۱۳: چالش بازنویسی',
    subtitle: 'Variable Overwrite Quiz',
    conceptTitle: 'پیش‌بینی مقدار نهایی',
    conceptDescription: 'کد زیر را خط‌به‌خط مرور کنید. مقدار نهایی health چقدر خواهد بود؟',
    starterCode: '',
    rewardXP: 240,
    rewardCoins: 125,
    interactiveType: 'quiz_variable',
    quizOptions: {
      question: 'پس از اجرای این کد، مقدار نهایی health چیست؟',
      codeContext: 'health = 100\nhealth = 50\nhealth = health + 20',
      options: [
        { id: 'a', text: '100', isCorrect: false, explanation: '100 مقدار اولیه بود اما در خطوط بعد تغییر کرد.' },
        { id: 'b', text: '50', isCorrect: false, explanation: 'در خط دوم 50 شد اما در خط سوم 20 واحد اضافه شد!' },
        { id: 'c', text: '70', isCorrect: true, explanation: 'آفرین! ۵۰ به علاوه ۲۰ برابر ۷۰ می‌شود.' },
        { id: 'd', text: '120', isCorrect: false, explanation: 'محاسبه اشتباه است.' }
      ]
    },
    objectives: ['مقدار نهایی health را درست حدس بزنید'],
    expectedVariables: {},
    hints: [
      { id: 1, text: 'ابتدا 50 می‌شود، سپس 20 واحد به 50 اضافه می‌شود.', xpCost: 10 }
    ]
  },

  // --- WORLD 5 ---
  {
    id: 14,
    worldId: 5,
    title: 'مرحله ۱۴: تنظیمات قهرمان',
    subtitle: 'Core Player Setup',
    conceptTitle: 'آماده‌سازی برای نبرد نهایی',
    conceptDescription: 'چند متغیر برای جان (health)، سپر (shield) و سلاح (weapons) بسازید.',
    starterCode: 'health = 100\nshield = 50\nweapons = 3\n',
    rewardXP: 250,
    rewardCoins: 130,
    interactiveType: 'code',
    objectives: [
      'متغیر health = 100',
      'متغیر shield = 50',
      'متغیر weapons = 3'
    ],
    expectedVariables: { health: 100, shield: 50, weapons: 3 },
    hints: [
      { id: 1, text: 'کد داده شده را اجرا کنید تا قهرمان آماده شود!', xpCost: 5 }
    ]
  },
  {
    id: 15,
    worldId: 15,
    title: 'مرحله ۱۵: شکست غول متغیرها! 👾',
    subtitle: 'Variable Boss Fight',
    conceptTitle: 'استفاده از عبارت‌های متغیر برای شکست غول',
    conceptDescription: 'غول متغیرها 500 جان دارد (Boss HP: 500). شما باید متغیر damage را مقداردهی کرده و سپس با فرمول damage = damage + 250 کل ۵۰۰ ضربه را به غول وارد کنید!',
    starterCode: '# غول ۵۰۰ جان دارد!\n# ۱. damage را برابر 250 قرار دهید\n# ۲. در خط بعدی، damage = damage + 250 را بنویسید تا آسیب به 500 برسد!\n\ndamage = 250\n',
    rewardXP: 500,
    rewardCoins: 300,
    interactiveType: 'boss',
    objectives: [
      'متغیر damage = 250 را بسازید',
      'با دستور damage = damage + 250 مقدار damage را به 500 برسانید',
      'کد را اجرا کنید تا لیزر قهرمان غول متغیرها را نابود کند!'
    ],
    expectedVariables: { damage: 500 },
    hints: [
      { id: 1, text: 'در خط دوم بنویسید: damage = damage + 250', xpCost: 15 }
    ]
  }
];
