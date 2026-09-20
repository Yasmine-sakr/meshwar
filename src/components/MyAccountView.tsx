import React, { useState } from 'react';
import {
  User as UserIcon,
  Calendar,
  PlusCircle,
  CheckCircle2,
  Bookmark,
  Sparkles,
  MapPin,
  Star,
  MessageSquare,
  LogIn,
  LogOut
} from 'lucide-react';
import { Workshop, Booking, ViewMode, User, Review } from '../types';
import { WorkshopCard } from './WorkshopCard';

interface MyAccountViewProps {
  bookings: Booking[];
  hostedWorkshops: Workshop[];
  onSelectWorkshop: (workshop: Workshop) => void;
  onNavigate: (view: ViewMode) => void;
  onCancelBooking: (workshopId: string) => void;
  onOpenReviewModal: (workshop: Workshop) => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  reviews: Review[];
  lang: 'en' | 'ar';
}

export const MyAccountView: React.FC<MyAccountViewProps> = ({
  bookings,
  hostedWorkshops,
  onSelectWorkshop,
  onNavigate,
  onCancelBooking,
  onOpenReviewModal,
  currentUser,
  onOpenAuth,
  onLogout,
  reviews,
  lang
}) => {
  const isRtl = lang === 'ar';
  const [activeTab, setActiveTab] = useState<'all' | 'booked' | 'hosted' | 'reviews'>('all');

  const totalBookings = bookings.length;
  const totalHosted = hostedWorkshops.length;

  // Filter reviews submitted by current user (or match by name)
  const myReviews = reviews.filter((r) => {
    if (currentUser?.name && r.userName.toLowerCase() === currentUser.name.toLowerCase()) {
      return true;
    }
    return false;
  });

  return (
    <div className="max-w-7xl mx-auto pb-16 space-y-10">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E05A47] to-[#F3A83B] flex items-center justify-center text-white text-2xl font-black shadow-md shadow-[#E05A47]/20">
            {currentUser ? currentUser.name.charAt(0).toUpperCase() : <UserIcon className="w-8 h-8" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-stone-900">
                {currentUser
                  ? currentUser.name
                  : isRtl
                  ? 'حسابي ومواعيدي في المنيا'
                  : 'My Account & Activity'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E05A47]/10 text-[#E05A47]">
                {isRtl ? 'عضو مشوار بالمنيا' : 'Meshwar Member'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {currentUser
                ? currentUser.email
                : isRtl
                ? 'تابع الورش والأنشطة التي حجزت مقعدك بها أو قمت بتقديمها كمدرب وحرفي.'
                : 'Track your reserved single-day workshop seats and sessions you host.'}
            </p>
          </div>
        </div>

        {/* Quick Auth Status & Stats Badges */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {!currentUser ? (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2.5 rounded-xl bg-[#E05A47] text-white text-xs font-bold hover:bg-[#c84c3b] shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              <span>{isRtl ? 'تسجيل الدخول / إنشاء حساب' : 'Log In / Sign Up'}</span>
            </button>
          ) : (
            <button
              onClick={onLogout}
              className="px-3.5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-600" />
              <span>{isRtl ? 'تسجيل الخروج' : 'Log Out'}</span>
            </button>
          )}

          <div className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200">
            <span className="block text-xl font-extrabold text-stone-900">{totalBookings}</span>
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
              {isRtl ? 'مقاعد محجوزة' : 'Booked'}
            </span>
          </div>

          <div className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200">
            <span className="block text-xl font-extrabold text-[#E05A47]">{totalHosted}</span>
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
              {isRtl ? 'ورش قيد الاستضافة' : 'Hosted'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'all'
                ? 'bg-stone-900 text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {isRtl ? 'جميع الأنشطة' : 'All Activity'} ({totalBookings + totalHosted})
          </button>

          <button
            onClick={() => setActiveTab('booked')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'booked'
                ? 'bg-[#E05A47] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {isRtl ? 'حجوزاتي' : 'My Bookings'} ({totalBookings})
          </button>

          <button
            onClick={() => setActiveTab('hosted')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'hosted'
                ? 'bg-[#F3A83B] text-stone-900'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {isRtl ? 'ورش قمت باستضافتها' : 'Hosted by Me'} ({totalHosted})
          </button>

          {myReviews.length > 0 && (
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                activeTab === 'reviews'
                  ? 'bg-amber-500 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{isRtl ? 'تقييماتي المنشورة' : 'My Reviews'} ({myReviews.length})</span>
            </button>
          )}
        </div>

        <button
          onClick={() => onNavigate('home')}
          className="text-xs font-bold text-[#E05A47] hover:underline cursor-pointer"
        >
          {isRtl ? 'تصفح المزيد من ورش المنيا ←' : 'Browse more Minya workshops →'}
        </button>
      </div>

      {/* 1. Booked Workshops Section */}
      {(activeTab === 'all' || activeTab === 'booked') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#E05A47]" />
              <span>{isRtl ? 'ورش قمت بحجز مقاعد بها' : 'Workshops You Have Booked'}</span>
            </h2>
            <span className="text-xs text-stone-500">
              {bookings.length} {isRtl ? 'حجز مسجل' : 'bookings'}
            </span>
          </div>

          {bookings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {bookings.map((b) => (
                <div key={b.id} className="space-y-2">
                  <WorkshopCard
                    workshop={b.workshop}
                    onSelect={onSelectWorkshop}
                    lang={lang}
                    accountBadge={{
                      text: isRtl ? `محجوز (${b.seatsCount} مقاعد)` : `Booked: ${b.seatsCount} seat(s)`,
                      variant: 'booked'
                    }}
                    onCancelBooking={onCancelBooking}
                  />

                  {/* Quick Rating & Review button after booking */}
                  <button
                    onClick={() => onOpenReviewModal(b.workshop)}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100/80 border border-amber-200/90 text-amber-900 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <Star className="w-3.5 h-3.5 text-[#F3A83B] fill-[#F3A83B]" />
                    <span>{isRtl ? 'تقييم الورشة وكتابة رأيك ★' : 'Rate & Review Workshop ★'}</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
              <Calendar className="w-10 h-10 text-stone-300 mx-auto" />
              <p className="text-sm text-stone-600 font-medium">
                {isRtl
                  ? 'لم تقم بحجز أي ورشة حتى الآن. اكسر الروتين واستكشف الورش المتاحة في المنيا!'
                  : 'You have not reserved any workshop seats yet. Break the cafe routine and discover what’s happening in Minya!'}
              </p>
              <button
                onClick={() => onNavigate('home')}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                {isRtl ? 'استكشف الورش الآن' : 'Explore Workshops'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* 2. Hosted Workshops Section */}
      {(activeTab === 'all' || activeTab === 'hosted') && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F3A83B]" />
              <span>{isRtl ? 'ورش قمت بنشرها واستضافتها' : 'Workshops Hosted by You'}</span>
            </h2>
            <span className="text-xs text-stone-500">
              {hostedWorkshops.length} {isRtl ? 'ورشة' : 'workshops'}
            </span>
          </div>

          {hostedWorkshops.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {hostedWorkshops.map((workshop) => (
                <WorkshopCard
                  key={workshop.id}
                  workshop={workshop}
                  onSelect={onSelectWorkshop}
                  lang={lang}
                  accountBadge={{
                    text: isRtl ? 'أنت المدرب (مستضاف)' : 'Hosted by You',
                    variant: 'hosted'
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
              <PlusCircle className="w-10 h-10 text-stone-300 mx-auto" />
              <p className="text-sm text-stone-600 font-medium">
                {isRtl
                  ? 'هل لديك مهارة يدوية؟ انضم لمدربي المنيا واستضف ورشتك الأولى الآن.'
                  : 'Do you have a creative artisanal skill? Host your first workshop and request training space in Minya.'}
              </p>
              <button
                onClick={() => onNavigate('host')}
                className="px-5 py-2.5 rounded-xl bg-[#E05A47] text-white text-xs font-bold hover:bg-[#c84c3b] transition-colors cursor-pointer"
              >
                {isRtl ? 'قدّم ورشة جديدة' : 'Host a Workshop'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* 3. My Reviews Section */}
      {myReviews.length > 0 && (activeTab === 'all' || activeTab === 'reviews') && (
        <section className="space-y-4 pt-4">
          <h2 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#F3A83B] fill-[#F3A83B]" />
            <span>{isRtl ? 'مراجعاتك وتقييماتك المنشورة' : 'Reviews You Have Left'}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {myReviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-stone-500">{rev.createdAt}</span>
                  <div className="flex items-center gap-1 text-[#F3A83B]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${rev.rating >= s ? 'fill-[#F3A83B]' : 'text-stone-200'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-stone-800 text-sm">{rev.comment}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
