import React, { useState } from 'react';
import { X, Star, Sparkles, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { Workshop } from '../types';

interface ReviewModalProps {
  workshop: Workshop;
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (workshopId: string, rating: number, comment: string, reviewerName: string) => void;
  initialReviewerName?: string;
  lang: 'en' | 'ar';
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  workshop,
  isOpen,
  onClose,
  onSubmitReview,
  initialReviewerName = '',
  lang
}) => {
  const isRtl = lang === 'ar';

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [reviewerName, setReviewerName] = useState(initialReviewerName);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim()) {
      setErrorMsg(isRtl ? 'يرجى إدخال اسمك' : 'Please enter your name');
      return;
    }
    if (!comment.trim() || comment.trim().length < 5) {
      setErrorMsg(isRtl ? 'يرجى كتابة رأيك أو تجربتك (5 أحرف على الأقل)' : 'Please write your review (at least 5 characters)');
      return;
    }

    setErrorMsg('');
    onSubmitReview(workshop.id, rating, comment.trim(), reviewerName.trim());
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#FAF8F5] px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-[#F3A83B]">
              <Star className="w-4 h-4 fill-[#F3A83B]" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 text-base">
                {isRtl ? 'تقييم الورشة والتجربة' : 'Rate & Review Workshop'}
              </h3>
              <p className="text-xs text-stone-500 truncate max-w-xs">
                {isRtl ? workshop.titleAr : workshop.title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-extrabold text-stone-900">
                {isRtl ? 'شكراً لتقييمك ومشاركتك!' : 'Thank You For Your Review!'}
              </h4>
              <p className="text-stone-600 text-sm max-w-sm mx-auto leading-relaxed">
                {isRtl
                  ? `تم نشر تقييمك بنجاح للورشة ولمدرب الحرفة (${isRtl ? workshop.instructorNameAr : workshop.instructorName}). رأيك يساعد شباب المنيا على اختيار تجاربهم.`
                  : `Your review and ${rating}-star rating has been added to this workshop and ${workshop.instructorName}'s profile.`}
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              {isRtl ? 'تم، إغلاق' : 'Done & Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Star Rating Selector (1 to 5) */}
            <div className="space-y-2 text-center py-2 bg-stone-50/80 rounded-2xl border border-stone-200/70 p-4">
              <span className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                {isRtl ? 'اختر تقييمك بالنجوم (1 إلى 5):' : 'Select Star Rating (1 to 5):'}
              </span>

              <div className="flex items-center justify-center gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = (hoverRating !== null ? hoverRating : rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="p-1.5 text-stone-300 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          isFilled ? 'text-[#F3A83B] fill-[#F3A83B]' : 'text-stone-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="inline-block text-xs font-bold text-stone-700 mt-1">
                {rating === 5 && (isRtl ? '⭐⭐⭐⭐⭐ تجربة استثنائية!' : 'Exceptional!')}
                {rating === 4 && (isRtl ? '⭐⭐⭐⭐ تجربة رائعة جداً' : 'Very Good')}
                {rating === 3 && (isRtl ? '⭐⭐⭐ تجربة جيدة' : 'Average / Good')}
                {rating === 2 && (isRtl ? '⭐⭐ تحتاج تحسين' : 'Needs Improvement')}
                {rating === 1 && (isRtl ? '⭐ غير مرضية' : 'Poor')}
              </span>
            </div>

            {/* Reviewer Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'اسمك الظاهر مع التقييم *' : 'Your Display Name *'}
              </label>
              <input
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder={isRtl ? 'مثال: سارة محمد' : 'e.g. Sarah M.'}
                className={`w-full py-2.5 px-3 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white`}
              />
            </div>

            {/* Written Review */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'رأيك وتجربتك المكتوبة *' : 'Written Review *'}
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  isRtl
                    ? 'كيف كانت الورشة؟ ما رأيك في أسلوب المدرب والخامات التي أخذتها معك للبيت؟'
                    : 'How was the session? What did you think of the instructor, materials, and takeaway piece?'
                }
                className={`w-full py-2.5 px-3 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white resize-none`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              id="submit-review-btn"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E05A47] to-[#F3A83B] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isRtl ? 'نشر التقييم والرأي' : 'Submit Rating & Review'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
