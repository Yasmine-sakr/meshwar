import React from 'react';
import { Compass, Heart, MapPin, Sparkles } from 'lucide-react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
  lang: 'en' | 'ar';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, lang }) => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-12 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E05A47] to-[#F3A83B] flex items-center justify-center text-white shadow-md">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex items-baseline">
                {lang === 'ar' ? (
                  <span className="font-black text-2xl text-white font-arabic">
                    مشوار
                  </span>
                ) : (
                  <span className="font-black text-2xl text-white tracking-tight">
                    Meshwar
                  </span>
                )}
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-md">
              {lang === 'ar'
                ? 'مشوار هي منصة مجتمعية لشباب وطلاب وحرفيي محافظة المنيا لاكتشاف وحجز وتقديم ورش العمل التفاعلية والأنشطة الإبداعية في عطلات نهاية الأسبوع لكسر روتين المقاهي التقليدي.'
                : 'Meshwar connects youth, university students, and local artisans across Minya to discover, book, and host hands-on single-day workshops and weekend recreational crafts, breaking the traditional cafe routine.'}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-800/80 border border-stone-700 text-xs text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-[#E05A47]" />
              <span>{lang === 'ar' ? 'مصنوع بحب في المنيا، عروس الصعيد' : 'Made with love in Minya, Bride of Upper Egypt'}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
              {lang === 'ar' ? 'التنقل السريع' : 'Quick Views'}
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'استكشف الورش (Home)' : 'Explore Workshops (Home)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('host')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'قدّم ورشة كمدرب (Host)' : 'Host a Workshop (Action)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('account')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'حسابي وحجوزاتي (My Account)' : 'My Account & Bookings'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Minya Locations */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
              {lang === 'ar' ? 'أماكن الورش في المنيا' : 'Workshop Venues'}
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700">
                {lang === 'ar' ? 'وسط البلد' : 'Downtown Minya'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700">
                {lang === 'ar' ? 'كورنيش النيل' : 'Corniche El Nile'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700">
                {lang === 'ar' ? 'حي الجامعة' : 'University District'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700">
                {lang === 'ar' ? 'المنيا الجديدة' : 'New Minya'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700">
                {lang === 'ar' ? 'قصر الثقافة' : 'Cultural Center'}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {lang === 'ar' ? 'مشوار - المنيا' : 'Meshwar - Minya'}. {lang === 'ar' ? 'منصة الأنشطة والورش الإبداعية بالمنيا' : 'Minya creative workshops and activities'}.</p>
          <div className="flex items-center gap-1">
            <span>{lang === 'ar' ? 'تجربة يدوية بديلة عن روتين القهوة' : 'Hands-on alternative to cafe routine'}</span>
            <Sparkles className="w-3.5 h-3.5 text-[#F3A83B]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
