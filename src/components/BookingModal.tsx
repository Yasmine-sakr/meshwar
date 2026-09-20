import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, MapPin, Sparkles, User, Phone } from 'lucide-react';
import { Workshop } from '../types';

interface BookingModalProps {
  workshop: Workshop;
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (bookingData: {
    attendeeName: string;
    attendeePhone: string;
    seatsCount: number;
    notes?: string;
  }) => void;
  initialAttendeeName?: string;
  lang: 'en' | 'ar';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  workshop,
  isOpen,
  onClose,
  onConfirmBooking,
  initialAttendeeName = '',
  lang
}) => {
  const isRtl = lang === 'ar';

  const [attendeeName, setAttendeeName] = useState(initialAttendeeName);
  const [attendeePhone, setAttendeePhone] = useState('');
  const [seatsCount, setSeatsCount] = useState(1);
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const maxSeats = Math.min(workshop.availableSeats, 4);
  const totalPrice = seatsCount * workshop.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attendeeName.trim()) {
      setErrorMsg(isRtl ? 'يرجى كتابة الاسم' : 'Please enter your name');
      return;
    }
    if (!attendeePhone.trim() || attendeePhone.length < 8) {
      setErrorMsg(isRtl ? 'يرجى إدخال رقم هاتف صحيح للتواصل' : 'Please provide a valid phone number');
      return;
    }

    setErrorMsg('');
    onConfirmBooking({
      attendeeName: attendeeName.trim(),
      attendeePhone: attendeePhone.trim(),
      seatsCount,
      notes: notes.trim()
    });
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-stone-50 px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E05A47]/10 flex items-center justify-center text-[#E05A47]">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-stone-900 text-base">
              {isSuccess
                ? isRtl
                  ? 'تم تأكيد حجز مقعدك بنجاح!'
                  : 'Seat Reserved Successfully!'
                : isRtl
                ? 'حجز مقعد في الورشة'
                : 'Book Your Workshop Seat'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          /* Success Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-extrabold text-stone-900">
                {isRtl ? 'مبروك! تم تسجيل حجزك في مشوار' : 'Your Seat is Confirmed!'}
              </h4>
              <p className="text-stone-600 text-sm max-w-sm mx-auto leading-relaxed">
                {isRtl
                  ? `تم حجز ${seatsCount} مقعد في ورشة "${workshop.titleAr}" باسم ${attendeeName}. تجد التفاصيل كاملة في صفحة "حسابي".`
                  : `You've reserved ${seatsCount} seat(s) for "${workshop.title}" under ${attendeeName}. You can review your booking anytime in "My Account".`}
              </p>
            </div>

            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 text-left text-xs space-y-2">
              <div className="flex justify-between text-stone-600">
                <span>{isRtl ? 'المكان:' : 'Venue:'}</span>
                <span className="font-semibold text-stone-800 text-right">{isRtl ? workshop.locationAreaAr : workshop.locationArea}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>{isRtl ? 'الموعد:' : 'Date:'}</span>
                <span className="font-semibold text-stone-800">{isRtl ? workshop.dateTimeAr : workshop.dateTime}</span>
              </div>
              <div className="flex justify-between text-stone-600 pt-2 border-t border-stone-200">
                <span className="font-bold">{isRtl ? 'المبلغ المستحق بالمقر:' : 'Pay at Venue:'}</span>
                <span className="font-black text-stone-900 text-sm">{totalPrice} EGP</span>
              </div>
            </div>

            <button
              onClick={onClose}
              id="booking-modal-done-btn"
              className="w-full py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              {isRtl ? 'تم، العودة' : 'Done & Close'}
            </button>
          </div>
        ) : (
          /* Booking Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Workshop Summary Card */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 border border-stone-200/80">
              <img
                src={workshop.coverImage}
                alt={workshop.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-stone-900 text-sm truncate">
                  {isRtl ? workshop.titleAr : workshop.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E05A47] shrink-0" />
                  <span className="truncate">{isRtl ? workshop.locationAreaAr : workshop.locationArea}</span>
                </div>
                <div className="text-xs font-bold text-[#E05A47] mt-0.5">
                  {workshop.price} EGP {isRtl ? 'للمقعد' : '/ seat'}
                </div>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {/* Inputs: Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'اسم المشترك الثلاثي *' : 'Attendee Name *'}
              </label>
              <div className="relative">
                <User className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="text"
                  required
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  placeholder={isRtl ? 'مثال: أحمد عبد الرحمن' : 'e.g. Youssef Nabil'}
                  className={`w-full py-2.5 ${
                    isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
                  } rounded-xl bg-white border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47]`}
                />
              </div>
            </div>

            {/* Inputs: Phone */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'رقم الهاتف (واتساب) *' : 'Phone / WhatsApp *'}
              </label>
              <div className="relative">
                <Phone className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="tel"
                  required
                  value={attendeePhone}
                  onChange={(e) => setAttendeePhone(e.target.value)}
                  placeholder={isRtl ? '010XXXXXXXX أو 011XXXXXXXX' : '010XXXXXXXX'}
                  className={`w-full py-2.5 ${
                    isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
                  } rounded-xl bg-white border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47]`}
                />
              </div>
            </div>

            {/* Seats count selector */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                  {isRtl ? 'عدد المقاعد المطلوب حجزها' : 'Number of Seats'}
                </label>
                <span className="text-xs text-stone-500">
                  {isRtl ? `متبقي ${workshop.availableSeats} مقاعد` : `${workshop.availableSeats} available`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4].filter((n) => n <= maxSeats).map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setSeatsCount(num)}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      seatsCount === num
                        ? 'bg-[#E05A47] border-[#E05A47] text-white shadow-xs'
                        : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    {num} {isRtl ? 'مقعد' : num === 1 ? 'Seat' : 'Seats'}
                  </button>
                ))}
              </div>
            </div>

            {/* Total Calculation */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 block">
                  {isRtl ? 'المجموع الإجمالي (دفع عند الحضور)' : 'Total (Pay at venue)'}
                </span>
                <span className="text-xs text-stone-600 font-medium">
                  {seatsCount} × {workshop.price} EGP
                </span>
              </div>
              <span className="text-2xl font-black text-stone-900">
                {totalPrice} EGP
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              id="confirm-booking-btn"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#E05A47] to-[#F3A83B] text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {isRtl ? 'تأكيد حجز المقعد الآن' : 'Confirm Seat Reservation'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
