import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_variable',
    title: 'اولین متغیر ⚡',
    description: 'اولین متغیر خود را در دنیای Variable Quest ساختید!',
    icon: '🔋',
    unlocked: false
  },
  {
    id: 'string_master',
    title: 'استاد متن‌ها 📝',
    description: 'متغیرهای متنی (String) را با کوتیشن به درستی تعریف کردید.',
    icon: '✍️',
    unlocked: false
  },
  {
    id: 'boolean_gate',
    title: 'نگهبان درگاه 🚪',
    description: 'با متغیر بولین True درگاه آزمایشگاه را باز کردید.',
    icon: '🔑',
    unlocked: false
  },
  {
    id: 'swap_wizard',
    title: 'جادوگر جابه‌جایی 🔀',
    description: 'مقادیر دو متغیر را با یک خط کد پایتون جابه‌جا کردید!',
    icon: '🔮',
    unlocked: false
  },
  {
    id: 'bug_hunter',
    title: 'شکارچی باگ 🐛',
    description: 'خطاهای نام‌گذاری و Case-Sensitivity را در کوه‌های باگ برطرف کردید.',
    icon: '🎯',
    unlocked: false
  },
  {
    id: 'no_hint_hero',
    title: 'بدون راهنمایی 💪',
    description: 'یک دنیا را بدون استفاده از راهنما (Hint) به پایان رساندید.',
    icon: '👑',
    unlocked: false
  },
  {
    id: 'boss_slayer',
    title: 'قاتل غول متغیرها 👾',
    description: 'غول نهایی 500 HP را با عبارت ریاضی متغیر به زانو درآوردید!',
    icon: '🏆',
    unlocked: false
  },
  {
    id: 'python_wizard',
    title: 'استاد تمام متغیرهای پایتون 🎓',
    description: 'تمام ۱۵ مرحله بازی Variable Quest را با موفقیت سپری کردید!',
    icon: '🌟',
    unlocked: false
  }
];
