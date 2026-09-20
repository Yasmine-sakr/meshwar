import React from 'react';
import { Calendar, MapPin, User, Users, ArrowRight, ArrowLeft, Star, Sparkles } from 'lucide-react';
import { Workshop } from '../types';

interface WorkshopCardProps {
  workshop: Workshop;
  onSelect: (workshop: Workshop) => void;
  lang: 'en' | 'ar';
  accountBadge?: {
    text: string;
    variant: 'booked' | 'hosted';
  };
  onCancelBooking?: (workshopId: string) => void;
}

export const WorkshopCard: React.FC<WorkshopCardProps> = ({
  workshop,
  onSelect,
  lang,
  accountBadge,
  onCancelBooking
}) => {
  const isRtl = lang === 'ar';

  const categoryColor = (category: string) => {
    switch (category) {
      case 'Cake Decorating':
        return 'bg-[#F3A83B]/15 text-[#b06f14] border-[#F3A83B]/30';
      case 'Pottery':
        return 'bg-[#E05A47]/15 text-[#C44634] border-[#E05A47]/30';
      case 'Resin Art':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Handmade Crafts':
      default:
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    }
  };

  return (
    <div
      id={`workshop-card-${workshop.id}`}
      className="group bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-stone-300 transition-all duration-300 flex flex-col overflow-hidden h-full transform hover:-translate-y-1"
    >
      {/* Card Header & Image */}
      <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
        <img
          src={workshop.coverImage}
          alt={workshop.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          {/* Category Tag */}
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide backdrop-blur-md shadow-xs border ${categoryColor(
              workshop.category
            )} bg-white/95`}
          >
            {isRtl ? workshop.categoryAr : workshop.category}
          </span>

          {/* Account status badge or Rating badge */}
          {accountBadge ? (
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold text-white shadow-xs ${
                accountBadge.variant === 'hosted'
                  ? 'bg-gradient-to-r from-[#E05A47] to-[#F3A83B]'
                  : 'bg-stone-900'
              }`}
            >
              {accountBadge.text}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white">
              <Star className="w-3 h-3 text-[#F3A83B] fill-[#F3A83B]" />
              <span>{workshop.instructorRating}</span>
              <span className="text-stone-300 text-[10px]">({workshop.reviewsCount})</span>
            </span>
          )}
        </div>

        {/* Bottom image overlay: Price in EGP */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div className="bg-stone-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-baseline gap-1">
            <span className="text-lg font-black text-[#F3A83B]">
              {workshop.price}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-200">
              {isRtl ? 'ج.م / للمقعد' : 'EGP / seat'}
            </span>
          </div>

          <div className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-stone-800 flex items-center gap-1 shadow-xs">
            <Users className="w-3.5 h-3.5 text-[#E05A47]" />
            <span>
              {workshop.availableSeats > 0
                ? isRtl
                  ? `باقي ${workshop.availableSeats} مقاعد`
                  : `${workshop.availableSeats} seats left`
                : isRtl
                ? 'اكتمل العدد'
                : 'Fully Booked'}
            </span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          {/* Title */}
          <h3
            onClick={() => onSelect(workshop)}
            className="font-bold text-lg text-stone-900 group-hover:text-[#E05A47] transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {isRtl ? workshop.titleAr : workshop.title}
          </h3>

          {/* Instructor & Location info */}
          <div className="space-y-2 text-xs text-stone-600">
            {/* Instructor */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-700 font-bold text-xs border border-stone-200">
                <User className="w-3.5 h-3.5 text-[#E05A47]" />
              </div>
              <span className="font-semibold text-stone-800">
                {isRtl ? workshop.instructorNameAr : workshop.instructorName}
              </span>
              {workshop.isUserHosted && (
                <span className="text-[10px] font-bold text-[#E05A47] bg-[#E05A47]/10 px-2 py-0.5 rounded-md">
                  {isRtl ? 'أنت المدرب' : 'Hosted by you'}
                </span>
              )}
            </div>

            {/* Date & Time */}
            <div className="flex items-center gap-2 text-stone-600">
              <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="line-clamp-1">{isRtl ? workshop.dateTimeAr : workshop.dateTime}</span>
            </div>

            {/* Location in Minya */}
            <div className="flex items-center gap-2 text-stone-600">
              <MapPin className="w-3.5 h-3.5 text-[#E05A47] shrink-0" />
              <span className="line-clamp-1 font-medium text-stone-700">
                {isRtl ? workshop.locationAreaAr : workshop.locationArea}
              </span>
            </div>
          </div>
        </div>

        {/* Card Footer: Action button */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          {onCancelBooking && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCancelBooking(workshop.id);
              }}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 py-2 px-3 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
            >
              {isRtl ? 'إلغاء الحجز' : 'Cancel Seat'}
            </button>
          )}

          <button
            onClick={() => onSelect(workshop)}
            id={`view-details-btn-${workshop.id}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-stone-800 bg-stone-100 hover:bg-[#E05A47] hover:text-white transition-all duration-200 cursor-pointer group/btn"
          >
            <span>{isRtl ? 'عرض التفاصيل' : 'View Details'}</span>
            {isRtl ? (
              <ArrowLeft className="w-3.5 h-3.5 group-hover/btn:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
