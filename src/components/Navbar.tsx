import React, { useState } from 'react';
import {
  Calendar,
  PlusCircle,
  User as UserIcon,
  Globe,
  Menu,
  X,
  Compass,
  LogIn,
  LogOut,
  Sparkles
} from 'lucide-react';
import { ViewMode, User } from '../types';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  lang: 'en' | 'ar';
  onToggleLang: () => void;
  bookedCount: number;
  hostedCount: number;
  currentUser: User | null;
  onOpenAuth: (tab?: 'login' | 'signup') => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  lang,
  onToggleLang,
  bookedCount,
  hostedCount,
  currentUser,
  onOpenAuth,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isRtl = lang === 'ar';

  const totalAccountItems = bookedCount + hostedCount;

  const handleNav = (view: ViewMode) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group text-left cursor-pointer transition-transform active:scale-95"
            id="brand-logo-btn"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E05A47] to-[#F3A83B] flex items-center justify-center text-white shadow-md shadow-[#E05A47]/20 group-hover:shadow-lg group-hover:shadow-[#E05A47]/30 transition-all">
              <Compass className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-baseline">
                {isRtl ? (
                  <span className="font-black text-2xl tracking-tight text-stone-900 font-arabic">
                    مشوار
                  </span>
                ) : (
                  <span className="font-black text-2xl tracking-tight text-stone-900">
                    Meshwar
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 font-medium tracking-wide">
                {isRtl ? 'ورش وأنشطة المنيا الإبداعية' : 'Minya Creative Workshops'}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
            <button
              id="nav-home-btn"
              onClick={() => handleNav('home')}
              className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer ${
                currentView === 'home'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>{isRtl ? 'الورش والأنشطة' : 'Explore Workshops'}</span>
            </button>

            <button
              id="nav-host-btn"
              onClick={() => handleNav('host')}
              className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer ${
                currentView === 'host'
                  ? 'bg-[#E05A47] text-white shadow-sm shadow-[#E05A47]/25'
                  : 'text-stone-600 hover:text-[#E05A47] hover:bg-stone-100/80'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isRtl ? 'قدّم ورشة / استضف' : 'Host a Workshop'}</span>
            </button>

            <button
              id="nav-account-btn"
              onClick={() => handleNav('account')}
              className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 relative cursor-pointer ${
                currentView === 'account'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80'
              }`}
            >
              <UserIcon className="w-4 h-4" />
              <span>{isRtl ? 'حسابي ومواعيدي' : 'My Account'}</span>
              {totalAccountItems > 0 && (
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-[#E05A47] rounded-full">
                  {totalAccountItems}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action: Auth & Language Toggle */}
          <div className="flex items-center gap-2">
            {/* User Auth state */}
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2 bg-white border border-stone-200/90 py-1.5 px-3 rounded-xl shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#E05A47] to-[#F3A83B] text-white font-bold text-xs flex items-center justify-center">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={() => handleNav('account')}
                  className="text-xs font-bold text-stone-800 hover:text-[#E05A47] transition-colors cursor-pointer max-w-[110px] truncate"
                  title={currentUser.email}
                >
                  {currentUser.name.split(' ')[0]}
                </button>
                <button
                  onClick={onLogout}
                  id="nav-logout-btn"
                  title={isRtl ? 'تسجيل الخروج' : 'Log Out'}
                  className="p-1 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={() => onOpenAuth('login')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-stone-800 bg-white border border-stone-200/90 hover:bg-stone-50 hover:border-stone-300 transition-all shadow-2xs cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[#E05A47]" />
                <span>{isRtl ? 'دخول / تسجيل' : 'Log In / Sign Up'}</span>
              </button>
            )}

            {/* Language Toggle */}
            <button
              id="lang-toggle-btn"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 bg-white border border-stone-200/90 hover:bg-stone-50 hover:border-stone-300 transition-all shadow-2xs cursor-pointer"
              title={isRtl ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-3.5 h-3.5 text-[#E05A47]" />
              <span>{isRtl ? 'English' : 'عربي (المنيا)'}</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-stone-700 hover:bg-stone-100 cursor-pointer transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-200/80 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {currentUser ? (
              <div className="p-3 bg-stone-100/70 rounded-xl flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E05A47] text-white font-bold text-xs flex items-center justify-center">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="block font-bold text-xs text-stone-900">{currentUser.name}</span>
                    <span className="block text-[10px] text-stone-500 truncate max-w-[180px]">{currentUser.email}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{isRtl ? 'خروج' : 'Logout'}</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-2.5 mb-2 rounded-xl font-bold text-xs bg-[#E05A47] text-white flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>{isRtl ? 'تسجيل الدخول / إنشاء حساب' : 'Log In / Sign Up'}</span>
              </button>
            )}

            <button
              id="mobile-nav-home-btn"
              onClick={() => handleNav('home')}
              className={`w-full px-4 py-3 rounded-xl font-semibold text-sm text-left flex items-center justify-between cursor-pointer ${
                currentView === 'home'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4" />
                <span>{isRtl ? 'الورش والأنشطة' : 'Explore Workshops'}</span>
              </div>
            </button>

            <button
              id="mobile-nav-host-btn"
              onClick={() => handleNav('host')}
              className={`w-full px-4 py-3 rounded-xl font-semibold text-sm text-left flex items-center justify-between cursor-pointer ${
                currentView === 'host'
                  ? 'bg-[#E05A47] text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <PlusCircle className="w-4 h-4" />
                <span>{isRtl ? 'قدّم ورشة / استضف' : 'Host a Workshop'}</span>
              </div>
            </button>

            <button
              id="mobile-nav-account-btn"
              onClick={() => handleNav('account')}
              className={`w-full px-4 py-3 rounded-xl font-semibold text-sm text-left flex items-center justify-between cursor-pointer ${
                currentView === 'account'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <UserIcon className="w-4 h-4" />
                <span>{isRtl ? 'حسابي ومواعيدي' : 'My Account'}</span>
              </div>
              {totalAccountItems > 0 && (
                <span className="px-2.5 py-0.5 text-xs font-bold text-white bg-[#E05A47] rounded-full">
                  {totalAccountItems}
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
