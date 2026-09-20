import React, { useState, useEffect } from 'react';
import { ViewMode, Workshop, Booking, User, Review } from './types';
import { INITIAL_WORKSHOPS } from './data/workshops';
import { INITIAL_REVIEWS } from './data/initialReviews';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { DetailView } from './components/DetailView';
import { HostView } from './components/HostView';
import { MyAccountView } from './components/MyAccountView';
import { BookingModal } from './components/BookingModal';
import { AuthModal } from './components/AuthModal';
import { ReviewModal } from './components/ReviewModal';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

const STORAGE_WORKSHOPS_KEY = 'meshwar_workshops_v2';
const STORAGE_BOOKINGS_KEY = 'meshwar_bookings_v2';
const STORAGE_LANG_KEY = 'meshwar_lang_v1';
const STORAGE_USERS_KEY = 'meshwar_users_v1';
const STORAGE_CURRENT_USER_KEY = 'meshwar_current_user_v1';
const STORAGE_REVIEWS_KEY = 'meshwar_reviews_v1';

export default function App() {
  // 1. Language state: English / Arabic with RTL support
  const [lang, setLang] = useState<'en' | 'ar'>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'en' ? 'en' : 'ar'; // default to Arabic for authentic Minya community
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  // 2. Authentication: Users & Current User
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USERS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return [
      {
        id: 'user-demo-1',
        name: 'Youssef Nabil',
        email: 'youssef.minya@meshwar.eg',
        password: 'meshwar123',
        createdAt: '2026-10-01'
      },
      {
        id: 'user-demo-2',
        name: 'Salma Kamel',
        email: 'salma.artisan@meshwar.eg',
        password: 'meshwar123',
        createdAt: '2026-10-02'
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  // Auth modal state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');

  const handleOpenAuth = (tab: 'login' | 'signup' = 'login') => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  const handleLogin = (email: string, pass: string): { success: boolean; error?: string } => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return {
        success: false,
        error: lang === 'ar' ? 'البريد الإلكتروني غير مسجل، يمكنك إنشاء حساب جديد' : 'Email not found, please sign up'
      };
    }
    if (user.password !== pass) {
      return {
        success: false,
        error: lang === 'ar' ? 'كلمة المرور غير صحيحة' : 'Incorrect password'
      };
    }

    setCurrentUser(user);
    showToast(
      lang === 'ar'
        ? `أهلاً بك مجدداً يا ${user.name.split(' ')[0]}!`
        : `Welcome back, ${user.name.split(' ')[0]}!`
    );
    return { success: true };
  };

  const handleSignUp = (name: string, email: string, pass: string): { success: boolean; error?: string } => {
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return {
        success: false,
        error: lang === 'ar' ? 'هذا البريد الإلكتروني مسجل بالفعل' : 'Email is already registered'
      };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      password: pass,
      createdAt: new Date().toISOString()
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(
      lang === 'ar'
        ? `تم إنشاء حسابك بنجاح! أهلاً بك في مشوار المنيا`
        : `Account created successfully! Welcome to Meshwar`
    );
    return { success: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast(lang === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
  };

  // 3. Reviews state
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  // 4. Workshops state
  const [workshops, setWorkshops] = useState<Workshop[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WORKSHOPS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((w: Workshop) => {
            const initialMatch = INITIAL_WORKSHOPS.find((iw) => iw.id === w.id);
            if (initialMatch && (w.id === 'meshwar-6' || w.id === 'meshwar-3')) {
              return { ...w, coverImage: initialMatch.coverImage };
            }
            if (initialMatch && w.id === 'meshwar-1') {
              return { ...w, title: initialMatch.title, titleAr: initialMatch.titleAr };
            }
            return w;
          });
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_WORKSHOPS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WORKSHOPS_KEY, JSON.stringify(workshops));
    } catch {
      // ignore
    }
  }, [workshops]);

  // 5. User bookings state
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  // 6. View navigation state ('home', 'detail', 'host', 'account')
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);

  // 7. Booking modal & Review modal states
  const [modalWorkshop, setModalWorkshop] = useState<Workshop | null>(null);
  const [reviewModalWorkshop, setReviewModalWorkshop] = useState<Workshop | null>(null);

  // 8. Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Navigation handlers
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWorkshop = (workshop: Workshop) => {
    // Pick the most up-to-date workshop from workshops state
    const fresh = workshops.find((w) => w.id === workshop.id) || workshop;
    setSelectedWorkshop(fresh);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Host Action: Add workshop
  const handleAddWorkshop = (newWorkshop: Workshop) => {
    setWorkshops((prev) => [newWorkshop, ...prev]);
    showToast(
      lang === 'ar'
        ? 'تم نشر ورشتك بنجاح في الصفحة الرئيسية ومشوار!'
        : 'Your workshop has been published to the Home grid!'
    );
  };

  // Booking Flow
  const handleOpenBooking = (workshop: Workshop) => {
    setModalWorkshop(workshop);
  };

  const handleConfirmBooking = ({
    attendeeName,
    attendeePhone,
    seatsCount,
    notes
  }: {
    attendeeName: string;
    attendeePhone: string;
    seatsCount: number;
    notes?: string;
  }) => {
    if (!modalWorkshop) return;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      workshopId: modalWorkshop.id,
      workshop: modalWorkshop,
      userId: currentUser?.id,
      attendeeName,
      attendeePhone,
      seatsCount,
      totalPaid: seatsCount * modalWorkshop.price,
      bookingDate: new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      notes
    };

    setBookings((prev) => [newBooking, ...prev]);

    // Update available seats in workshops array
    setWorkshops((prev) =>
      prev.map((w) =>
        w.id === modalWorkshop.id
          ? { ...w, availableSeats: Math.max(0, w.availableSeats - seatsCount) }
          : w
      )
    );

    // Update selected workshop if open
    if (selectedWorkshop && selectedWorkshop.id === modalWorkshop.id) {
      setSelectedWorkshop((prev) =>
        prev ? { ...prev, availableSeats: Math.max(0, prev.availableSeats - seatsCount) } : null
      );
    }

    showToast(
      lang === 'ar'
        ? `تم تأكيد حجزك باسم ${attendeeName}!`
        : `Booking confirmed for ${attendeeName}!`
    );
  };

  const handleCancelBooking = (workshopId: string) => {
    const bookingToCancel = bookings.find((b) => b.workshopId === workshopId);
    if (!bookingToCancel) return;

    setBookings((prev) => prev.filter((b) => b.workshopId !== workshopId));

    // Restore available seats
    setWorkshops((prev) =>
      prev.map((w) =>
        w.id === workshopId
          ? { ...w, availableSeats: w.availableSeats + bookingToCancel.seatsCount }
          : w
      )
    );

    showToast(
      lang === 'ar'
        ? 'تم إلغاء الحجز بنجاح'
        : 'Seat booking cancelled'
    );
  };

  // Review & Rating Submission Handler
  const handleSubmitReview = (
    workshopId: string,
    rating: number,
    comment: string,
    reviewerName: string
  ) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      workshopId,
      userId: currentUser?.id,
      userName: reviewerName,
      rating,
      comment,
      createdAt: new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      createdAtTimestamp: Date.now()
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // Calculate dynamic average rating and review count for this workshop
    const workshopReviews = updatedReviews.filter((r) => r.workshopId === workshopId);
    const newAverage = Number(
      (workshopReviews.reduce((sum, r) => sum + r.rating, 0) / workshopReviews.length).toFixed(1)
    );
    const newCount = workshopReviews.length;

    // Update workshop in list
    setWorkshops((prev) =>
      prev.map((w) =>
        w.id === workshopId
          ? { ...w, instructorRating: newAverage, reviewsCount: newCount }
          : w
      )
    );

    // Update selected workshop if currently viewed
    if (selectedWorkshop && selectedWorkshop.id === workshopId) {
      setSelectedWorkshop((prev) =>
        prev
          ? { ...prev, instructorRating: newAverage, reviewsCount: newCount }
          : null
      );
    }

    showToast(
      lang === 'ar'
        ? `شكراً ${reviewerName}! تم نشر تقييمك (${rating} نجوم) وتحديث التقييم العام بنجاح.`
        : `Thank you ${reviewerName}! Your ${rating}-star review has been published.`
    );
  };

  const userHostedWorkshops = workshops.filter((w) => w.isUserHosted);
  const isSelectedWorkshopBooked = selectedWorkshop
    ? bookings.some((b) => b.workshopId === selectedWorkshop.id)
    : false;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800 selection:bg-[#E05A47]/20 selection:text-[#E05A47]">
      {/* Top Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={toggleLang}
        bookedCount={bookings.length}
        hostedCount={userHostedWorkshops.length}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-stone-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-stone-700 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#F3A83B] shrink-0" />
            <span className="text-sm font-semibold">{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 hover:text-stone-400 text-stone-500 rounded-md cursor-pointer ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area: Switches between 4 Views */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {currentView === 'home' && (
          <HomeView
            workshops={workshops}
            onSelectWorkshop={handleSelectWorkshop}
            lang={lang}
          />
        )}

        {currentView === 'detail' && selectedWorkshop && (
          <DetailView
            workshop={selectedWorkshop}
            onBack={handleBackToHome}
            onBook={handleOpenBooking}
            isBooked={isSelectedWorkshopBooked}
            reviews={reviews}
            onSubmitReview={handleSubmitReview}
            currentUser={currentUser}
            lang={lang}
          />
        )}

        {currentView === 'host' && (
          <HostView
            onAddWorkshop={(w) => {
              handleAddWorkshop(w);
              handleNavigate('home');
            }}
            lang={lang}
          />
        )}

        {currentView === 'account' && (
          <MyAccountView
            bookings={bookings}
            hostedWorkshops={userHostedWorkshops}
            onSelectWorkshop={handleSelectWorkshop}
            onNavigate={handleNavigate}
            onCancelBooking={handleCancelBooking}
            onOpenReviewModal={(w) => setReviewModalWorkshop(w)}
            currentUser={currentUser}
            onOpenAuth={() => handleOpenAuth('login')}
            onLogout={handleLogout}
            reviews={reviews}
            lang={lang}
          />
        )}
      </main>

      {/* Booking Modal */}
      {modalWorkshop && (
        <BookingModal
          workshop={modalWorkshop}
          isOpen={!!modalWorkshop}
          onClose={() => setModalWorkshop(null)}
          onConfirmBooking={handleConfirmBooking}
          initialAttendeeName={currentUser?.name || ''}
          lang={lang}
        />
      )}

      {/* Review Modal */}
      {reviewModalWorkshop && (
        <ReviewModal
          workshop={reviewModalWorkshop}
          isOpen={!!reviewModalWorkshop}
          onClose={() => setReviewModalWorkshop(null)}
          onSubmitReview={handleSubmitReview}
          initialReviewerName={currentUser?.name || ''}
          lang={lang}
        />
      )}

      {/* Auth Modal (Sign Up / Log In) */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        initialTab={authTab}
        lang={lang}
      />

      {/* Footer on Every View */}
      <Footer onNavigate={handleNavigate} lang={lang} />
    </div>
  );
}
