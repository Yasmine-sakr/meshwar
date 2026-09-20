import { Review } from '../types';

export const INITIAL_REVIEWS: Review[] = [
  // Workshop 1: Cake Decorating Masterclass
  {
    id: 'rev-101',
    workshopId: 'meshwar-1',
    userName: 'Salma El-Sherif',
    rating: 5,
    comment: 'تجربة رائعة جداً في وسط البلد بالمنيا! الشيف مريم صبورة وشرحت تكنيك زهور كريمة الزبدة خطوة بخطوة. أخذت كيكتي للبيت وكانت ممتازة.',
    createdAt: 'Oct 12, 2026',
    createdAtTimestamp: 1791800000000
  },
  {
    id: 'rev-102',
    workshopId: 'meshwar-1',
    userName: 'Nouran Adel',
    rating: 5,
    comment: 'Loved the hands-on practice and the carry box. Better than standard cafe outings with friends. The tools provided were high quality.',
    createdAt: 'Oct 14, 2026',
    createdAtTimestamp: 1791972800000
  },
  {
    id: 'rev-103',
    workshopId: 'meshwar-1',
    userName: 'Mahmoud Tarek',
    rating: 4,
    comment: 'الورشة منظمة جداً والأجواء مبهجة ومختلفة عن أي نشاط في المنيا. أنصح كل الشباب بتجربتها.',
    createdAt: 'Oct 15, 2026',
    createdAtTimestamp: 1792059200000
  },

  // Workshop 2: Traditional Egyptian Pottery Workshop
  {
    id: 'rev-201',
    workshopId: 'meshwar-2',
    userName: 'Omar Khaled',
    rating: 5,
    comment: 'The location on Corniche El Nile at sunset was breathtaking! Hassan is a true artisan master. Centering the clay is so therapeutic.',
    createdAt: 'Oct 10, 2026',
    createdAtTimestamp: 1791627200000
  },
  {
    id: 'rev-202',
    workshopId: 'meshwar-2',
    userName: 'Dina Fawzy',
    rating: 5,
    comment: 'تجربة الفخار اليدوي على النيل لا تعوّض! الأسطى حسن جعل التشكيل سهل وممتع حتى لو كنت أول مرة تمسك طين. استلمت فازتي بعد الحرق وكانت تحفة.',
    createdAt: 'Oct 16, 2026',
    createdAtTimestamp: 1792145600000
  },
  {
    id: 'rev-203',
    workshopId: 'meshwar-2',
    userName: 'Kareem Mostafa',
    rating: 4,
    comment: 'Great relaxing afternoon. The Aswan clay was authentic and the atmosphere was friendly and inspiring.',
    createdAt: 'Oct 17, 2026',
    createdAtTimestamp: 1792232000000
  },

  // Workshop 3: Handmade Resin Accessories & Coasters
  {
    id: 'rev-301',
    workshopId: 'meshwar-3',
    userName: 'Yara Sameh',
    rating: 5,
    comment: 'المهندسة علياء أستاذة في فن الريزن! شرحت نسب الخلط وطرق تفريغ الفقاعات بأمان. صنعت قطعتين جيود بورق الذهب والزهور الطبيعية.',
    createdAt: 'Oct 11, 2026',
    createdAtTimestamp: 1791713600000
  },
  {
    id: 'rev-302',
    workshopId: 'meshwar-3',
    userName: 'Heba Magdy',
    rating: 5,
    comment: 'Best resin workshop in Minya! All protective gear was provided and we took home beautiful geode coasters and pendants.',
    createdAt: 'Oct 13, 2026',
    createdAtTimestamp: 1791886400000
  },

  // Workshop 4: Bead Jewelry & Crafts Workshop
  {
    id: 'rev-401',
    workshopId: 'meshwar-4',
    userName: 'Farida Hossam',
    rating: 5,
    comment: 'شهد مبدعة جداً! الورشة لطيفة ومبهجة وطلعت بأسورة وسلسلة هاتف بالخرز واللؤلؤ. الخامات ممتازة.',
    createdAt: 'Oct 8, 2026',
    createdAtTimestamp: 1791454400000
  },
  {
    id: 'rev-402',
    workshopId: 'meshwar-4',
    userName: 'Menna Allah',
    rating: 4,
    comment: 'Super fun craft session. Great value for money (100 EGP) and the velvet pouch was a cute touch.',
    createdAt: 'Oct 15, 2026',
    createdAtTimestamp: 1792059200000
  },

  // Workshop 5: Canvas Painting & Acrylics Session
  {
    id: 'rev-501',
    workshopId: 'meshwar-5',
    userName: 'Ahmed Rashad',
    rating: 5,
    comment: 'أول مرة أرسم على كانفاس في حياتي وسارة شجعتني ورسمت منظر الغروب في المنيا وكان روعة! المكان بجوار قصر الثقافة رايق.',
    createdAt: 'Oct 9, 2026',
    createdAtTimestamp: 1791540800000
  },
  {
    id: 'rev-502',
    workshopId: 'meshwar-5',
    userName: 'Mariam Ezzat',
    rating: 5,
    comment: 'An inspiring 3-hour escape from routine. High quality paints and brushes that we got to keep!',
    createdAt: 'Oct 14, 2026',
    createdAtTimestamp: 1791972800000
  },

  // Workshop 6: Bento Cake Painting Fun
  {
    id: 'rev-601',
    workshopId: 'meshwar-6',
    userName: 'Rehab Nabil',
    rating: 5,
    comment: 'كيكة البينتو كانت لطيفة جداً ولذيذة، واستمتعنا برسم الباستيل والكتابة عليها في المنيا الجديدة. كافيه سويت باليت منظم.',
    createdAt: 'Oct 12, 2026',
    createdAtTimestamp: 1791800000000
  },

  // Workshop 7: Macrame & Wall Hanging Art
  {
    id: 'rev-701',
    workshopId: 'meshwar-7',
    userName: 'Sherine Gamal',
    rating: 5,
    comment: 'ريم فنانة صبورة علمتنا عقد المكرمية المربعة واللولبية، الحبال قطن مصري متين وعلقت القطعة في صالون البيت.',
    createdAt: 'Oct 11, 2026',
    createdAtTimestamp: 1791713600000
  },

  // Workshop 8: Polymer Clay Keychains & Mugs
  {
    id: 'rev-801',
    workshopId: 'meshwar-8',
    userName: 'Ziad Hany',
    rating: 5,
    comment: 'ورشة الصلصال الحراري مع آية كانت ممتعة جداً، زينت مج سيراميك وصنعت ميدالية مفاتيح مميزة.',
    createdAt: 'Oct 13, 2026',
    createdAtTimestamp: 1791886400000
  }
];
