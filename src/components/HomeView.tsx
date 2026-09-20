import React, { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  ChevronDown,
  Check,
  Compass,
  MapPin,
  Calendar,
  ArrowUpDown,
  Filter,
  RotateCcw
} from 'lucide-react';
import { Workshop, WorkshopCategory, PriceFilter, DateFilter, SortOption } from '../types';
import { WorkshopCard } from './WorkshopCard';

interface HomeViewProps {
  workshops: Workshop[];
  onSelectWorkshop: (workshop: Workshop) => void;
  lang: 'en' | 'ar';
}

const CATEGORIES: WorkshopCategory[] = [
  'All',
  'Cake Decorating',
  'Pottery',
  'Resin Art',
  'Handmade Crafts'
];

const CATEGORY_NAMES_AR: Record<WorkshopCategory, string> = {
  All: 'الكل',
  'Cake Decorating': 'تزيين الكيك',
  Pottery: 'صناعة الفخار',
  'Resin Art': 'فن الريزن',
  'Handmade Crafts': 'أعمال وحرف يدوية'
};

export const HomeView: React.FC<HomeViewProps> = ({
  workshops,
  onSelectWorkshop,
  lang
}) => {
  const isRtl = lang === 'ar';

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WorkshopCategory>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Sorting state
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  // Filter & Sort Logic
  const filteredAndSortedWorkshops = useMemo(() => {
    // 1. Filter
    const filtered = workshops.filter((workshop) => {
      // Category match
      if (selectedCategory !== 'All' && workshop.category !== selectedCategory) {
        return false;
      }

      // Price match
      if (priceFilter === 'under120' && workshop.price >= 120) return false;
      if (priceFilter === '120-150' && (workshop.price < 120 || workshop.price > 150)) return false;
      if (priceFilter === 'above150' && workshop.price <= 150) return false;

      // Date Range match
      if (dateFilter === 'this-weekend') {
        // Oct 23, 24, 25 (Friday, Saturday, Sunday) or weekend keywords
        const isWeekend =
          workshop.dateTime.includes('Friday') ||
          workshop.dateTime.includes('Saturday') ||
          workshop.dateTime.includes('Sunday') ||
          workshop.dateTimeAr.includes('الجمعة') ||
          workshop.dateTimeAr.includes('السبت') ||
          workshop.dateTimeAr.includes('الأحد') ||
          ['2026-10-23', '2026-10-24', '2026-10-25'].includes(workshop.dateISO || '');
        if (!isWeekend) return false;
      } else if (dateFilter === 'next-7-days') {
        // Oct 20 to Oct 27
        if (workshop.dateISO) {
          if (workshop.dateISO > '2026-10-27' || workshop.dateISO < '2026-10-20') {
            return false;
          }
        }
      } else if (dateFilter === 'this-month') {
        // Any October workshop
        if (workshop.dateISO && !workshop.dateISO.startsWith('2026-10')) {
          return false;
        }
      } else if (dateFilter === 'custom') {
        if (customStartDate && workshop.dateISO && workshop.dateISO < customStartDate) {
          return false;
        }
        if (customEndDate && workshop.dateISO && workshop.dateISO > customEndDate) {
          return false;
        }
      }

      // Search query match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = workshop.title.toLowerCase().includes(query) || workshop.titleAr.includes(query);
        const matchInstructor =
          workshop.instructorName.toLowerCase().includes(query) ||
          workshop.instructorNameAr.includes(query);
        const matchLocation =
          workshop.locationArea.toLowerCase().includes(query) ||
          workshop.locationAreaAr.includes(query) ||
          workshop.fullAddress.toLowerCase().includes(query) ||
          workshop.fullAddressAr.includes(query);
        const matchCategory =
          workshop.category.toLowerCase().includes(query) || workshop.categoryAr.includes(query);
        const matchDesc =
          workshop.description.toLowerCase().includes(query) ||
          workshop.descriptionAr.includes(query);

        if (!matchTitle && !matchInstructor && !matchLocation && !matchCategory && !matchDesc) {
          return false;
        }
      }

      return true;
    });

    // 2. Sort
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity': {
          // Sort by highest rating first, then most reviews
          if (b.instructorRating !== a.instructorRating) {
            return b.instructorRating - a.instructorRating;
          }
          return b.reviewsCount - a.reviewsCount;
        }
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'date-soonest': {
          const dateA = a.dateISO || '9999';
          const dateB = b.dateISO || '9999';
          return dateA.localeCompare(dateB);
        }
        case 'relevance':
        default:
          return 0; // maintain default curated order
      }
    });
  }, [
    workshops,
    selectedCategory,
    priceFilter,
    dateFilter,
    customStartDate,
    customEndDate,
    searchQuery,
    sortBy
  ]);

  const handleScrollToGrid = () => {
    const gridEl = document.getElementById('workshops-section');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    priceFilter !== 'all' ||
    dateFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    customStartDate !== '' ||
    customEndDate !== '' ||
    sortBy !== 'relevance';

  const clearFilters = () => {
    setSelectedCategory('All');
    setPriceFilter('all');
    setDateFilter('all');
    setCustomStartDate('');
    setCustomEndDate('');
    setSearchQuery('');
    setSortBy('relevance');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* 1. Landing Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16 bg-gradient-to-b from-[#F3A83B]/10 via-[#FAF8F5] to-[#FAF8F5] rounded-3xl border border-stone-200/60 shadow-xs px-6 sm:px-12 text-center max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Subtle Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E05A47]/20 shadow-xs text-xs sm:text-sm font-bold text-[#E05A47]">
            <Sparkles className="w-4 h-4 text-[#F3A83B]" />
            <span>
              {isRtl
                ? 'اكتشف شغفك وشارك في ورش وأنشطة إبداعية بالمنيا'
                : 'Interactive Creative Workshops in Minya'}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
            {isRtl ? (
              <>
                بوابتك للتجارب الإبداعية والورش الحِرفية في{' '}
                <span className="text-[#E05A47] underline decoration-[#F3A83B] decoration-4 underline-offset-8">
                  المنيا
                </span>
              </>
            ) : (
              <>
                Your Gateway to Creative Hands-On Experiences in{' '}
                <span className="text-[#E05A47] underline decoration-[#F3A83B] decoration-4 underline-offset-8">
                  Minya
                </span>
              </>
            )}
          </h1>

          {/* Subtitle explaining the core job */}
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {isRtl
              ? 'اكسر روتين المقاهي التقليدي واستمتع بتجارب حية وممتعة: من تشكيل الفخار وتزيين الكيك، إلى فن الريزن والأعمال اليدوية مع أمهر صُنّاع وحرفيي المنيا.'
              : 'Break the traditional cafe routine! Discover pottery, cake decorating, resin art, and handmade crafts guided by talented local artisans in Minya. Book a seat or host your own session.'}
          </p>

          {/* Call To Action Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="explore-workshops-cta-btn"
              onClick={handleScrollToGrid}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E05A47] to-[#d64e3c] text-white font-bold text-base shadow-lg shadow-[#E05A47]/30 hover:shadow-xl hover:shadow-[#E05A47]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer inline-flex items-center justify-center gap-3"
            >
              <Compass className="w-5 h-5" />
              <span>{isRtl ? 'استكشف الورش المتاحة' : 'Explore Workshops'}</span>
            </button>
          </div>

          {/* Highlights */}
          <div className="pt-6 grid grid-cols-3 gap-3 max-w-lg mx-auto border-t border-stone-200/60 text-xs sm:text-sm text-stone-600 font-medium">
            <div className="text-center">
              <span className="font-extrabold text-[#E05A47] block text-base sm:text-lg">100%</span>
              <span>{isRtl ? 'أدوات متضمنة' : 'Materials Included'}</span>
            </div>
            <div className="text-center border-x border-stone-200">
              <span className="font-extrabold text-[#F3A83B] block text-base sm:text-lg">
                {isRtl ? 'مرونة' : 'Flexible'}
              </span>
              <span>
                {isRtl
                  ? 'جلسات مدتها قصيرة تناسب النشاط'
                  : 'Short sessions tailored to the activity'}
              </span>
            </div>
            <div className="text-center">
              <span className="font-extrabold text-stone-900 block text-base sm:text-lg">Minya</span>
              <span>{isRtl ? 'مواقع قريبة منك' : 'Across Minya'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Advanced Search, Filter & Sort Section */}
      <section id="workshops-section" className="scroll-mt-24 space-y-6">
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-stone-200 shadow-sm space-y-5">
          {/* Search Input */}
          <div className="relative">
            <Search className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-4' : 'left-4'} w-5 h-5 text-stone-400`} />
            <input
              type="text"
              id="workshops-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isRtl
                  ? 'ابحث باسم الورشة، المدرب، أو المنطقة (مثل: فخار، مريم، كورنيش النيل، ريزن)...'
                  : 'Search workshop title, instructor, or Minya area (e.g. Pottery, Mariam, Corniche, Resin)...'
              }
              className={`w-full py-3.5 ${
                isRtl ? 'pr-12 pl-10' : 'pl-12 pr-10'
              } rounded-2xl bg-stone-50 border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white text-sm transition-all`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-3' : 'right-3'} p-1 text-stone-400 hover:text-stone-700 rounded-md cursor-pointer`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Chips: Categories */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-stone-500 uppercase tracking-wider">
              <span>{isRtl ? 'التصنيف' : 'Category'}</span>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#E05A47] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'إعادة ضبط كل الفلاتر' : 'Reset all filters'}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    id={`filter-chip-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#E05A47] text-white shadow-sm shadow-[#E05A47]/30'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    <span>{isRtl ? CATEGORY_NAMES_AR[cat] : cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date Range Filter Section */}
          <div className="pt-3 border-t border-stone-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E05A47]" />
                <span>{isRtl ? 'تصفية حسب التاريخ والموعد:' : 'Filter by Date Range:'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="filter-date-all"
                onClick={() => setDateFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dateFilter === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'جميع المواعيد' : 'All Dates'}
              </button>

              <button
                id="filter-date-weekend"
                onClick={() => setDateFilter('this-weekend')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dateFilter === 'this-weekend'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'نهاية هذا الأسبوع (الجمعة/السبت)' : 'This Weekend (Fri/Sat)'}
              </button>

              <button
                id="filter-date-7days"
                onClick={() => setDateFilter('next-7-days')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dateFilter === 'next-7-days'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'خلال الـ 7 أيام القادمة' : 'Next 7 Days'}
              </button>

              <button
                id="filter-date-month"
                onClick={() => setDateFilter('this-month')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dateFilter === 'this-month'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'خلال هذا الشهر (أكتوبر)' : 'This Month (October)'}
              </button>

              <button
                id="filter-date-custom"
                onClick={() => setDateFilter(dateFilter === 'custom' ? 'all' : 'custom')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1 ${
                  dateFilter === 'custom'
                    ? 'bg-[#E05A47] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>{isRtl ? 'تحديد فترة مخصصة' : 'Custom Dates'}</span>
              </button>
            </div>

            {/* Custom Date Picker Range */}
            {dateFilter === 'custom' && (
              <div className="pt-2 flex flex-wrap items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-700">{isRtl ? 'من:' : 'From:'}</span>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="py-1 px-2.5 rounded-lg bg-white border border-stone-200 text-stone-800 text-xs focus:ring-1 focus:ring-[#E05A47]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-700">{isRtl ? 'إلى:' : 'To:'}</span>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="py-1 px-2.5 rounded-lg bg-white border border-stone-200 text-stone-800 text-xs focus:ring-1 focus:ring-[#E05A47]"
                  />
                </div>

                {(customStartDate || customEndDate) && (
                  <button
                    onClick={() => {
                      setCustomStartDate('');
                      setCustomEndDate('');
                    }}
                    className="text-stone-500 hover:text-stone-800 underline cursor-pointer"
                  >
                    {isRtl ? 'مسح التواريخ' : 'Clear dates'}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Price Range Filter Section */}
          <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider shrink-0">
                {isRtl ? 'سعر المقعد:' : 'Price Range:'}
              </span>
              <button
                id="filter-price-all"
                onClick={() => setPriceFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  priceFilter === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'جميع الأسعار' : 'All Prices'}
              </button>
              <button
                id="filter-price-under120"
                onClick={() => setPriceFilter('under120')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  priceFilter === 'under120'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'أقل من 120 ج.م' : 'Under 120 EGP'}
              </button>
              <button
                id="filter-price-120-150"
                onClick={() => setPriceFilter('120-150')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  priceFilter === '120-150'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? '120 - 150 ج.م' : '120 - 150 EGP'}
              </button>
              <button
                id="filter-price-above150"
                onClick={() => setPriceFilter('above150')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  priceFilter === 'above150'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isRtl ? 'أكثر من 150 ج.م' : 'Above 150 EGP'}
              </button>
            </div>
          </div>
        </div>

        {/* Results Header: Count & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-stone-900">
              {isRtl ? 'ورش وتجارب نهاية الأسبوع' : 'Available Workshops in Minya'}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E05A47]/10 text-[#E05A47]">
              {filteredAndSortedWorkshops.length} {isRtl ? 'ورشة' : 'workshops'}
            </span>
          </div>

          {/* Sort By Selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-bold text-stone-600 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#E05A47]" />
              <span>{isRtl ? 'ترتيب حسب:' : 'Sort by:'}</span>
            </label>
            <div className="relative">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none bg-white border border-stone-200 py-2 px-3.5 pr-8 rounded-xl text-xs font-semibold text-stone-800 shadow-2xs hover:border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#E05A47] cursor-pointer"
              >
                <option value="relevance">{isRtl ? 'الأكثر ملاءمة (المميزة)' : 'Relevance / Recommended'}</option>
                <option value="popularity">{isRtl ? 'الأعلى تقييماً وشهرة' : 'Popularity (Top Rated)'}</option>
                <option value="price-low">{isRtl ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price-high">{isRtl ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="date-soonest">{isRtl ? 'الأقرب موعداً' : 'Date: Soonest First'}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute top-1/2 -translate-y-1/2 right-2.5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 3. Workshops Responsive Grid */}
        {filteredAndSortedWorkshops.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedWorkshops.map((workshop) => (
              <WorkshopCard
                key={workshop.id}
                workshop={workshop}
                onSelect={onSelectWorkshop}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-white rounded-3xl border border-stone-200 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#F3A83B] flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-stone-800">
              {isRtl ? 'لم نجد ورش تطابق هذا البحث والفلاتر' : 'No workshops match your filters'}
            </h3>
            <p className="text-stone-500 text-sm max-w-md mx-auto">
              {isRtl
                ? 'جرب توسيع نطاق المواعيد، مسح الفلاتر المحددة، أو اختيار تصنيف مختلف لاستكشاف ورش المنيا.'
                : 'Try adjusting your search terms, clearing the date range, or resetting filters.'}
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 rounded-xl bg-stone-900 text-white font-semibold text-sm hover:bg-stone-800 transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isRtl ? 'عرض كل الورش والمواعيد' : 'Show All Workshops'}</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
