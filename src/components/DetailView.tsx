import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Star,
  Users,
  CheckCircle2,
  Package,
  Award,
  Sparkles,
  Share2,
  Check,
  MessageSquare,
  Send,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { Workshop, Review, User } from '../types';

interface DetailViewProps {
  workshop: Workshop;
  onBack: () => void;
  onBook: (workshop: Workshop) => void;
  isBooked?: boolean;
  reviews: Review[];
  onSubmitReview: (workshopId: string, rating: number, comment: string, reviewerName: string) => void;
  currentUser: User | null;
  lang: 'en' | 'ar';
}

export const DetailView: React.FC<DetailViewProps> = ({
  workshop,
  onBack,
  onBook,
  isBooked = false,
  reviews,
  onSubmitReview,
  currentUser,
  lang
}) => {
  const isRtl = lang === 'ar';
  const [copiedToast, setCopiedToast] = useState(false);

  // Review form state
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [nameInput, setNameInput] = useState(currentUser?.name || '');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  // Update name if currentUser changes
  React.useEffect(() => {
    if (currentUser?.name && !nameInput) {
      setNameInput(currentUser.name);
    }
  }, [currentUser]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2000);
    }
  };

  const materials = isRtl ? workshop.materialsIncludedAr : workshop.materialsIncluded;

  // Filter reviews for this workshop
  const workshopReviews = reviews.filter((r) => r.workshopId === workshop.id);
  const totalReviewsCount = workshopReviews.length > 0 ? workshopReviews.length : workshop.reviewsCount;
  const averageRating =
    workshopReviews.length > 0
      ? Number((workshopReviews.reduce((sum, r) => sum + r.rating, 0) / workshopReviews.length).toFixed(1))
      : workshop.instructorRating;

  // Rating breakdown
  const ratingCounts = [5, 4, 3, 2, 1].map((stars) => {
    const count = workshopReviews.filter((r) => r.rating === stars).length;
    const percentage = workshopReviews.length > 0 ? Math.round((count / workshopReviews.length) * 100) : 0;
    return { stars, count, percentage };
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = nameInput.trim() || currentUser?.name || (isRtl ? 'مشترك في الورشة' : 'Workshop Attendee');
    if (!commentInput.trim() || commentInput.trim().length < 4) {
      setReviewError(isRtl ? 'يرجى كتابة تعليق لا يقل عن 4 أحرف' : 'Please enter a review of at least 4 characters');
      return;
    }

    setReviewError('');
    onSubmitReview(workshop.id, ratingInput, commentInput.trim(), finalName);
    setCommentInput('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  return (
    <div className="max-w-6xl mx-auto pb-16 space-y-8">
      {/* Top Bar: Back button and share */}
      <div className="flex items-center justify-between">
        <button
          id="detail-back-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 text-sm font-semibold hover:bg-stone-50 hover:border-stone-300 transition-colors shadow-2xs cursor-pointer"
        >
          {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span>{isRtl ? 'العودة لجميع الورش' : 'Back to Workshops'}</span>
        </button>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:text-stone-900 bg-white border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer"
        >
          {copiedToast ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-600">{isRtl ? 'تم النسخ!' : 'Link copied!'}</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-stone-500" />
              <span>{isRtl ? 'مشاركة الورشة' : 'Share Workshop'}</span>
            </>
          )}
        </button>
      </div>

      {/* Two Column Layout: Left (Image & Instructor) / Right (Details & Booking) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Column 1: Image & Instructor Info Card (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Workshop Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-md border border-stone-200/90 aspect-4/3 sm:aspect-16/11 bg-stone-100">
            <img
              src={workshop.coverImage}
              alt={workshop.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Floating Category Pill */}
            <div className="absolute top-4 left-4">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#E05A47] text-white shadow-md">
                {isRtl ? workshop.categoryAr : workshop.category}
              </span>
            </div>

            {/* Floating Rating Pill */}
            <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-white flex items-center gap-1.5 shadow-md">
              <Star className="w-3.5 h-3.5 text-[#F3A83B] fill-[#F3A83B]" />
              <span className="text-xs font-bold">{averageRating}</span>
              <span className="text-[10px] text-stone-300">({totalReviewsCount})</span>
            </div>

            {/* Floating Price Pill */}
            <div className="absolute bottom-4 left-4 bg-stone-900/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-white flex items-baseline gap-1.5 shadow-lg">
              <span className="text-2xl font-black text-[#F3A83B]">
                {workshop.price}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-200">
                {isRtl ? 'ج.م / للمقعد' : 'EGP / seat'}
              </span>
            </div>
          </div>

          {/* Instructor Bio & Rating Profile Card */}
          <div id="instructor-profile-card" className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E05A47] to-[#F3A83B] flex items-center justify-center text-white font-bold text-lg shadow-sm">
                  {workshop.instructorName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-base">
                    {isRtl ? workshop.instructorNameAr : workshop.instructorName}
                  </h4>
                  <p className="text-xs text-stone-500 font-medium">
                    {isRtl ? 'مدرب الورشة ومحترف الحرفة' : 'Workshop Lead & Artisan'}
                  </p>
                </div>
              </div>

              {/* Dynamic Average Rating on Instructor Profile */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80">
                <Star className="w-4 h-4 text-[#F3A83B] fill-[#F3A83B]" />
                <span className="font-extrabold text-sm text-stone-900">{averageRating}</span>
                <span className="text-xs text-stone-500">({totalReviewsCount})</span>
              </div>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed pt-2 border-t border-stone-100">
              {isRtl ? workshop.instructorBioAr : workshop.instructorBio}
            </p>

            <div className="pt-2 flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2 text-emerald-700">
                <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{isRtl ? 'حرفي محلي موثوق في المنيا' : 'Verified Local Minya Artisan'}</span>
              </div>
              <span className="text-stone-400">
                {isRtl ? 'متوسط تقييم المدرب: ' : 'Instructor Avg: '}
                <strong className="text-stone-800">{averageRating} / 5.0</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Full Workshop Details & Booking CTA (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-8">
          {/* Header & Title */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-stone-500">
              <span className="text-[#E05A47]">
                {isRtl ? workshop.categoryAr : workshop.category}
              </span>
              <span>•</span>
              <span className="text-stone-600">
                {isRtl ? workshop.locationAreaAr : workshop.locationArea}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                <Star className="w-3.5 h-3.5 fill-[#F3A83B] text-[#F3A83B]" />
                {averageRating} ({totalReviewsCount} {isRtl ? 'تقييم' : 'reviews'})
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-snug">
              {isRtl ? workshop.titleAr : workshop.title}
            </h1>
          </div>

          {/* Quick Info Grid (Date, Duration, Seats, Venue) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-200/70 text-sm">
            {/* Date & Time */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-stone-200 text-[#E05A47] shrink-0 shadow-2xs">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                  {isRtl ? 'الموعد' : 'Date & Time'}
                </span>
                <span className="font-semibold text-stone-800">
                  {isRtl ? workshop.dateTimeAr : workshop.dateTime}
                </span>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-stone-200 text-[#F3A83B] shrink-0 shadow-2xs">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                  {isRtl ? 'المدة الزمنية' : 'Duration'}
                </span>
                <span className="font-semibold text-stone-800">
                  {isRtl ? workshop.durationAr : workshop.duration}
                </span>
              </div>
            </div>

            {/* Available Seats */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-stone-200 text-stone-700 shrink-0 shadow-2xs">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                  {isRtl ? 'المقاعد المتاحة' : 'Available Seats'}
                </span>
                <span className="font-semibold text-stone-800">
                  {isRtl
                    ? `${workshop.availableSeats} من أصل ${workshop.totalSeats} مقاعد`
                    : `${workshop.availableSeats} of ${workshop.totalSeats} seats left`}
                </span>
              </div>
            </div>

            {/* Venue Address in Minya */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-stone-200 text-[#E05A47] shrink-0 shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-stone-400 uppercase tracking-wider">
                  {isRtl ? 'عنوان المكان في المنيا' : 'Venue in Minya'}
                </span>
                <span className="font-semibold text-stone-800 leading-snug">
                  {isRtl ? workshop.fullAddressAr : workshop.fullAddress}
                </span>
              </div>
            </div>
          </div>

          {/* Full Description */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
              <span>{isRtl ? 'عن هذه التجربة والورشة' : 'About this Workshop'}</span>
            </h3>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              {isRtl ? workshop.descriptionAr : workshop.description}
            </p>
          </div>

          {/* List of Materials Included (Attendees take home) */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#E05A47]" />
                <span>{isRtl ? 'الخامات والأدوات التي تأخذها معك للبيت' : 'Materials Included (Take Home!)'}</span>
              </h3>
              <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-md">
                {isRtl ? 'متضمنة في السعر' : 'All-Inclusive'}
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {materials.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50/80 border border-stone-200/80 text-xs sm:text-sm text-stone-800 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E05A47] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Booking Action Box */}
          <div className="pt-6 border-t border-stone-200">
            <div className="bg-gradient-to-r from-stone-900 to-stone-800 p-6 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-stone-900/10">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-baseline gap-2 justify-center sm:justify-start">
                  <span className="text-3xl font-black text-[#F3A83B]">
                    {workshop.price} EGP
                  </span>
                  <span className="text-stone-300 text-xs font-medium">
                    {isRtl ? 'لكل مشترك' : 'per attendee'}
                  </span>
                </div>
                <p className="text-xs text-stone-400">
                  {isRtl
                    ? 'احجز مقعدك الآن وادفع في مقر الورشة بالمنيا مباشرة'
                    : 'Reserve now • Instant seat hold • Pay at the workshop venue'}
                </p>
              </div>

              <button
                id="book-seat-main-btn"
                onClick={() => onBook(workshop)}
                disabled={workshop.availableSeats <= 0}
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-base tracking-wide transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 ${
                  workshop.availableSeats <= 0
                    ? 'bg-stone-700 text-stone-400 cursor-not-allowed'
                    : isBooked
                    ? 'bg-[#F3A83B] hover:bg-[#e0982c] text-stone-900 shadow-[#F3A83B]/30'
                    : 'bg-[#E05A47] hover:bg-[#c84c3b] text-white shadow-[#E05A47]/40 hover:-translate-y-0.5'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {workshop.availableSeats <= 0
                    ? isRtl
                      ? 'اكتملت المقاعد'
                      : 'Sold Out'
                    : isBooked
                    ? isRtl
                      ? 'حجز مقعد إضافي'
                      : 'Book Another Seat'
                    : isRtl
                    ? 'حجز مقعد (Book Seat)'
                    : 'Book Seat'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RATING AND REVIEWS SECTION */}
      <section id="workshop-reviews-section" className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-[#E05A47]" />
              <h2 className="text-xl sm:text-2xl font-black text-stone-900">
                {isRtl ? 'تقييمات وتجارب المشتركين' : 'Ratings & Reviews'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500">
              {isRtl
                ? 'آراء حقيقية من شباب ومشاركين حضروا الورشة في المنيا'
                : 'Authentic feedback from verified attendees in Minya'}
            </p>
          </div>

          {/* Average Rating Big Badge */}
          <div className="flex items-center gap-4 bg-stone-50 p-3 rounded-2xl border border-stone-200">
            <div className="text-center">
              <span className="text-3xl font-black text-stone-900 block leading-tight">{averageRating}</span>
              <span className="text-[11px] font-semibold text-stone-500">
                {isRtl ? 'من 5.0 نجوم' : 'out of 5.0'}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-0.5 text-[#F3A83B]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      averageRating >= s
                        ? 'fill-[#F3A83B] text-[#F3A83B]'
                        : averageRating >= s - 0.5
                        ? 'fill-[#F3A83B]/50 text-[#F3A83B]'
                        : 'text-stone-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-stone-600 block">
                {totalReviewsCount} {isRtl ? 'تقييم معتمد' : 'Verified Reviews'}
              </span>
            </div>
          </div>
        </div>

        {/* Rating Breakdown Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200/80">
          <div className="space-y-2">
            <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
              {isRtl ? 'توزيع التقييمات بالنجوم' : 'Rating Breakdown'}
            </span>
            {ratingCounts.map(({ stars, count, percentage }) => (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-12 text-stone-600 font-semibold flex items-center gap-1">
                  {stars} <Star className="w-3 h-3 text-[#F3A83B] fill-[#F3A83B]" />
                </span>
                <div className="flex-1 h-2.5 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#E05A47] to-[#F3A83B] rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-stone-500 text-right font-medium">{count}</span>
              </div>
            ))}
          </div>

          {/* Booking Verification Box */}
          <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
            <div className="flex items-center gap-2">
              {isBooked ? (
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4" />
                </div>
              )}
              <h4 className="font-bold text-stone-900 text-sm">
                {isBooked
                  ? isRtl
                    ? 'لديك حجز مسجل في هذه الورشة'
                    : 'You Have Booked This Workshop'
                  : isRtl
                  ? 'التقييم متاح للمشتركين فقط'
                  : 'Reviewing is reserved for attendees'}
              </h4>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              {isBooked
                ? isRtl
                  ? 'بصفتك مشتركاً معتمداً، يمكنك ترك تقييمك بالنجوم ومشاركة رأيك وتجربتك اليدوية لمساعدة المشتركين الآخرين.'
                  : 'As a verified attendee, your voice helps future participants and supports our local Minya artisans.'
                : isRtl
                ? 'لحفظ موثوقية التقييمات، يمكنك مشاركة تقييمك ورأيك المكتوب فور قيامك بحجز مقعدك بالورشة.'
                : 'To maintain trustworthy feedback, please book a seat first to unlock the review submission form.'}
            </p>
            {!isBooked && (
              <button
                onClick={() => onBook(workshop)}
                className="mt-2 text-xs font-bold text-[#E05A47] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{isRtl ? 'احجز مقعدك الآن لتتمكن من التقييم ←' : 'Book a seat to review →'}</span>
              </button>
            )}
          </div>
        </div>

        {/* SUBMISSION FORM (Active if booked) */}
        {isBooked && (
          <div id="leave-review-form-box" className="p-6 rounded-2xl bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30 border-2 border-[#E05A47]/30 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E05A47]" />
                <h3 className="text-base font-extrabold text-stone-900">
                  {isRtl ? 'أضف تقييمك ورأيك المعتمد' : 'Leave Your Rating & Written Review'}
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                {isRtl ? 'مشترك معتمد' : 'Verified Attendee'}
              </span>
            </div>

            {reviewSuccess && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  {isRtl
                    ? 'شكراً لك! تم نشر تقييمك وتحديث متوسط التقييمات بنجاح.'
                    : 'Thank you! Your review and star rating have been published successfully.'}
                </span>
              </div>
            )}

            {reviewError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {reviewError}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              {/* Star selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                  {isRtl ? 'التقييم بالنجوم (1 إلى 5):' : 'Star Rating (1 to 5):'}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFilled = (hoverRating !== null ? hoverRating : ratingInput) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRatingInput(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 text-stone-300 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            isFilled ? 'text-[#F3A83B] fill-[#F3A83B]' : 'text-stone-300'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="text-xs font-bold text-stone-700 ml-2">
                    {ratingInput === 5 && (isRtl ? '5 نجوم (ممتازة جداً)' : '5 Stars (Excellent)')}
                    {ratingInput === 4 && (isRtl ? '4 نجوم (جيدة جداً)' : '4 Stars (Very Good)')}
                    {ratingInput === 3 && (isRtl ? '3 نجوم (متوسطة)' : '3 Stars (Average)')}
                    {ratingInput === 2 && (isRtl ? 'نجمتان (تحتاج تحسين)' : '2 Stars (Fair)')}
                    {ratingInput === 1 && (isRtl ? 'نجمة واحدة' : '1 Star')}
                  </span>
                </div>
              </div>

              {/* Name & Written review */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5 sm:col-span-1">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    {isRtl ? 'اسمك' : 'Your Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={isRtl ? 'مثال: يوسف' : 'Your name'}
                    className="w-full py-2.5 px-3 rounded-xl bg-white border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47]"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    {isRtl ? 'الرأي المكتوب والتجربة *' : 'Written Review *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder={
                      isRtl
                        ? 'صف تجربتك مع المدرب، تنظيم الوقت، والقطعة التي صنعتها...'
                        : 'Describe your experience, instructor support, and finished piece...'
                    }
                    className="w-full py-2.5 px-3 rounded-xl bg-white border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  id="submit-detail-review-btn"
                  className="px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'إرسال التقييم الآن' : 'Submit Review'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* LIST OF REVIEWS */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-stone-900">
            {isRtl ? `جميع المراجعات (${workshopReviews.length})` : `All Reviews (${workshopReviews.length})`}
          </h3>

          {workshopReviews.length > 0 ? (
            <div className="space-y-3">
              {workshopReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 sm:p-5 rounded-2xl bg-stone-50/70 border border-stone-200/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E05A47] to-[#F3A83B] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        {rev.userName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-stone-900 text-sm">{rev.userName}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {isRtl ? 'حضور مؤكد' : 'Verified'}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-400 font-medium">{rev.createdAt}</span>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            rev.rating >= star
                              ? 'text-[#F3A83B] fill-[#F3A83B]'
                              : 'text-stone-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-stone-700 text-sm leading-relaxed pr-1">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-stone-50 rounded-2xl border border-dashed border-stone-200 text-stone-500 text-sm">
              {isRtl
                ? 'لا توجد تقييمات مكتوبة بعد. احجز مقعدك وكن أول من يقيّم هذه التجربة!'
                : 'No reviews submitted yet. Book your seat and be the first to review this workshop!'}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
