import React, { useState } from 'react';
import {
  Sparkles,
  User,
  BookOpen,
  Tag,
  Package,
  Calendar,
  DollarSign,
  MapPin,
  CheckCircle2,
  Image as ImageIcon,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { Workshop, WorkshopCategory } from '../types';

interface HostViewProps {
  onAddWorkshop: (newWorkshop: Workshop) => void;
  lang: 'en' | 'ar';
}

const CATEGORY_OPTIONS: { id: Exclude<WorkshopCategory, 'All'>; labelEn: string; labelAr: string }[] = [
  { id: 'Cake Decorating', labelEn: 'Cake Decorating', labelAr: 'تزيين الكيك والحلويات' },
  { id: 'Pottery', labelEn: 'Pottery', labelAr: 'صناعة الفخار والخزف' },
  { id: 'Resin Art', labelEn: 'Resin Art', labelAr: 'فن الريزن والإيبوكسي' },
  { id: 'Handmade Crafts', labelEn: 'Handmade Crafts', labelAr: 'أعمال وحرف يدوية' }
];

const VENUE_OPTIONS = [
  { en: 'Downtown Minya (Artisan Loft / Workspace)', ar: 'وسط البلد، المنيا (مساحة عمل / استوديو)' },
  { en: 'Corniche El Nile (Open Courtyard / Cafe terrace)', ar: 'كورنيش النيل (فناء مفتوح / تراس)' },
  { en: 'University District (Student Cultural Hub)', ar: 'حي الجامعة (مركز طلابي ثقافي)' },
  { en: 'New Minya (Creative Studio Space)', ar: 'المنيا الجديدة (استوديو إبداعي)' },
  { en: 'I have my own studio / workshop venue in Minya', ar: 'لدي مشغل أو ورشة خاصة في المنيا' }
];

const PRESET_IMAGES = [
  {
    category: 'Pottery',
    url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1000&q=80',
    title: 'Pottery & Clay'
  },
  {
    category: 'Cake Decorating',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    title: 'Cake Decorating'
  },
  {
    category: 'Resin Art',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    title: 'Resin Art'
  },
  {
    category: 'Handmade Crafts',
    url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1000&q=80',
    title: 'Canvas Painting'
  }
];

export const HostView: React.FC<HostViewProps> = ({ onAddWorkshop, lang }) => {
  const isRtl = lang === 'ar';

  const [instructorName, setInstructorName] = useState('');
  const [workshopTitle, setWorkshopTitle] = useState('');
  const [category, setCategory] = useState<Exclude<WorkshopCategory, 'All'>>('Cake Decorating');
  const [requiredMaterials, setRequiredMaterials] = useState('');
  const [preferredDateTime, setPreferredDateTime] = useState('');
  const [pricePerAttendee, setPricePerAttendee] = useState('140');
  const [venuePreference, setVenuePreference] = useState(VENUE_OPTIONS[0].en);
  const [description, setDescription] = useState('');
  const [seats, setSeats] = useState('10');
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES[1].url);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instructorName.trim() || !workshopTitle.trim()) {
      setError(isRtl ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields');
      return;
    }

    const priceNum = Number(pricePerAttendee) || 120;
    const seatsNum = Number(seats) || 10;

    // Materials list parsing
    const materialsArray = requiredMaterials.trim()
      ? requiredMaterials
          .split('\n')
          .map((m) => m.trim())
          .filter(Boolean)
      : [
          'All crafting tools and foundation items provided',
          'Attendees take home their finished handmade piece',
          'Protective workshop gear and instruction manual'
        ];

    const categoryObj = CATEGORY_OPTIONS.find((c) => c.id === category);

    const newWorkshop: Workshop = {
      id: `meshwar-${Date.now()}`,
      title: workshopTitle.trim(),
      titleAr: workshopTitle.trim(),
      category: category,
      categoryAr: categoryObj ? categoryObj.labelAr : category,
      instructorName: instructorName.trim(),
      instructorNameAr: instructorName.trim(),
      instructorBio: `Local Minya artisan and instructor hosting hands-on sessions in ${category}.`,
      instructorBioAr: `مدرب وحرفي محلي بالمنيا يقدم ورشاً تفاعلية حية في ${categoryObj?.labelAr || category}.`,
      instructorRating: 5.0,
      reviewsCount: 1,
      dateTime: preferredDateTime.trim() || 'Upcoming Weekend • 4:00 PM - 7:00 PM',
      dateTimeAr: preferredDateTime.trim() || 'عطلة نهاية الأسبوع القادمة • 4:00 م - 7:00 م',
      duration: '3 Hours',
      durationAr: '3 ساعات',
      locationArea: venuePreference.split('(')[0].trim(),
      locationAreaAr: venuePreference.split('(')[0].trim(),
      fullAddress: `${venuePreference}, Minya`,
      fullAddressAr: `${venuePreference}، المنيا`,
      price: priceNum,
      totalSeats: seatsNum,
      availableSeats: seatsNum,
      coverImage: selectedImage,
      description:
        description.trim() ||
        `Join this hands-on workshop in Minya to learn step-by-step techniques and leave with your own creative masterpiece!`,
      descriptionAr:
        description.trim() ||
        `انضم لهذه الورشة العملية التفاعلية في المنيا لتتعلم الأساسيات خطوة بخطوة وتصنع قطعتك بيدك!`,
      materialsIncluded: materialsArray,
      materialsIncludedAr: materialsArray,
      isUserHosted: true,
      createdAt: new Date().toISOString()
    };

    onAddWorkshop(newWorkshop);
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto pb-16 space-y-8">
      {/* Title & Introduction Banner */}
      <div className="bg-gradient-to-br from-[#E05A47] via-[#e56856] to-[#F3A83B] p-8 sm:p-10 rounded-3xl text-white shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>{isRtl ? 'للحرفيين وأصحاب المهارات بالمنيا' : 'For Local Instructors & Artisans'}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
          {isRtl
            ? 'قدّم ورشة عمل / اطلب مساحة تدريب في المنيا'
            : 'Host a Workshop / Request Space in Minya'}
        </h1>

        <p className="text-white/90 text-sm sm:text-base max-w-2xl leading-relaxed">
          {isRtl
            ? 'هل تمتلك مهارة في الفخار، تزيين الكيك، الريزن، أو المشغولات اليدوية؟ أعلن عن ورشتك، وسنوفر لك الحضور ومساحات التدريب المجهزة داخل مدينة المنيا.'
            : 'Are you skilled in pottery, baking, resin crafting, embroidery, or painting? Fill out this form to host your single-day workshop. We connect you directly with eager youth & students in Minya.'}
        </p>
      </div>

      {submitted ? (
        /* Confirmation State */
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 text-center space-y-6 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-black text-stone-900">
              {isRtl ? 'تم إضافة ورشتك بنجاح إلى مشوار!' : 'Your Workshop Has Been Published!'}
            </h2>
            <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
              {isRtl
                ? `ورشتك "${workshopTitle}" أصبحت الآن معروضة في الصفحة الرئيسية بالمنيا، ومدرجة في حسابك الشخصي لتبدأ في استقبال المتدربين.`
                : `"${workshopTitle}" has been added to the workshops grid and listed under your profile. Students and attendees in Minya can now discover and reserve seats.`}
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setSubmitted(false);
                setWorkshopTitle('');
                setRequiredMaterials('');
                setDescription('');
              }}
              className="px-6 py-3 rounded-xl bg-stone-100 text-stone-700 font-bold text-sm hover:bg-stone-200 transition-colors cursor-pointer"
            >
              {isRtl ? 'تقديم ورشة أخرى' : 'Host Another Workshop'}
            </button>
          </div>
        </div>
      ) : (
        /* The Host Form */
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-8"
        >
          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 1. Instructor Name */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'اسم المدرب / الحرفي *' : 'Instructor Name *'}
              </label>
              <div className="relative">
                <User className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="text"
                  required
                  id="host-instructor-name"
                  value={instructorName}
                  onChange={(e) => setInstructorName(e.target.value)}
                  placeholder={isRtl ? 'مثال: أسماء علي' : 'e.g. Ahmed Mahmoud'}
                  className={`w-full py-3 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white`}
                />
              </div>
            </div>

            {/* 2. Workshop Title */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'عنوان الورشة *' : 'Workshop Title *'}
              </label>
              <div className="relative">
                <BookOpen className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="text"
                  required
                  id="host-workshop-title"
                  value={workshopTitle}
                  onChange={(e) => setWorkshopTitle(e.target.value)}
                  placeholder={isRtl ? 'مثال: ورشة صناعة الشموع المعطرة' : 'e.g. Scented Soy Candle Making'}
                  className={`w-full py-3 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white`}
                />
              </div>
            </div>

            {/* 3. Category */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'التصنيف *' : 'Category *'}
              </label>
              <select
                id="host-category"
                value={category}
                onChange={(e) => {
                  const newCat = e.target.value as Exclude<WorkshopCategory, 'All'>;
                  setCategory(newCat);
                  const preset = PRESET_IMAGES.find((p) => p.category === newCat);
                  if (preset) setSelectedImage(preset.url);
                }}
                className="w-full py-3 px-4 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white cursor-pointer"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {isRtl ? opt.labelAr : opt.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Preferred Date / Time */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'الموعد المفضل (اليوم والوقت) *' : 'Preferred Date / Time *'}
              </label>
              <div className="relative">
                <Calendar className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="text"
                  required
                  id="host-preferred-datetime"
                  value={preferredDateTime}
                  onChange={(e) => setPreferredDateTime(e.target.value)}
                  placeholder={isRtl ? 'الجمعة، 5:00 م - 8:00 م' : 'e.g. Saturday, Oct 31 • 4:00 PM - 7:00 PM'}
                  className={`w-full py-3 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white`}
                />
              </div>
            </div>

            {/* 5. Price per Attendee (in EGP) */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'سعر المقعد للمتدرب (بالجنيه EGP) *' : 'Price per Attendee (in EGP) *'}
              </label>
              <div className="relative">
                <DollarSign className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-stone-400`} />
                <input
                  type="number"
                  min="30"
                  max="1000"
                  required
                  id="host-price"
                  value={pricePerAttendee}
                  onChange={(e) => setPricePerAttendee(e.target.value)}
                  className={`w-full py-3 ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} rounded-xl bg-stone-50 border border-stone-200 text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white`}
                />
              </div>
            </div>

            {/* 6. Venue Preference */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'المكان المفضل في المنيا *' : 'Venue Preference in Minya *'}
              </label>
              <select
                id="host-venue-preference"
                value={venuePreference}
                onChange={(e) => setVenuePreference(e.target.value)}
                className="w-full py-3 px-4 rounded-xl bg-stone-50 border border-stone-200 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white cursor-pointer"
              >
                {VENUE_OPTIONS.map((v, i) => (
                  <option key={i} value={v.en}>
                    {isRtl ? v.ar : v.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 7. Required Materials */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                {isRtl ? 'الخامات المطلوبة (وما سيأخذه المتدرب معه للبيت) *' : 'Required Materials & Take-Home Items *'}
              </label>
              <span className="text-xs text-stone-400">
                {isRtl ? 'اكتب كل عنصر في سطر جديد' : 'One item per line'}
              </span>
            </div>
            <textarea
              rows={3}
              required
              id="host-materials"
              value={requiredMaterials}
              onChange={(e) => setRequiredMaterials(e.target.value)}
              placeholder={
                isRtl
                  ? 'مثال:\n- قوالب سيليكون وشمع صويا طبيعي\n- زيوت عطرية وفتائل قطنية\n- برطمانات زجاجية أنيقة لأخذ الشموع للبيت'
                  : 'e.g.\n- Natural soy wax flakes & essential scents\n- Cotton wicks and centering tools\n- Amber glass jars to take home'
              }
              className="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white"
            />
          </div>

          {/* 8. Workshop Description */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              {isRtl ? 'وصف مختصر للورشة وما سيتعلمه المتدربون' : 'Short Workshop Description'}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                isRtl
                  ? 'اشرح ما سيتعلمه المشترك خلال الساعات التدريبية بأسلوب مشجع...'
                  : 'Describe what participants will do and make during this session...'
              }
              className="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E05A47] focus:bg-white"
            />
          </div>

          {/* Visual Theme / Cover photo presets */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              {isRtl ? 'صورة الغلاف للورشة' : 'Cover Photo'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PRESET_IMAGES.map((img, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSelectedImage(img.url)}
                  className={`relative rounded-xl overflow-hidden aspect-16/10 border-2 transition-all cursor-pointer ${
                    selectedImage === img.url
                      ? 'border-[#E05A47] shadow-md scale-102'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 inset-x-1 text-[10px] font-bold text-white bg-black/60 backdrop-blur-xs py-0.5 rounded text-center truncate">
                    {img.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-4">
            <button
              type="submit"
              id="host-submit-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E05A47] to-[#F3A83B] text-white font-extrabold text-base shadow-lg shadow-[#E05A47]/25 hover:shadow-xl hover:shadow-[#E05A47]/35 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>{isRtl ? 'نشر الورشة في مشوار' : 'Submit & Host Workshop'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
