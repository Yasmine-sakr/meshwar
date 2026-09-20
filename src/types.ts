export type ViewMode = 'home' | 'detail' | 'host' | 'account';

export type WorkshopCategory =
  | 'All'
  | 'Cake Decorating'
  | 'Pottery'
  | 'Resin Art'
  | 'Handmade Crafts';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  workshopId: string;
  userId?: string;
  userName: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string; // formatted date
  createdAtTimestamp?: number;
}

export interface Workshop {
  id: string;
  title: string;
  titleAr: string;
  category: Exclude<WorkshopCategory, 'All'>;
  categoryAr: string;
  instructorName: string;
  instructorNameAr: string;
  instructorBio: string;
  instructorBioAr: string;
  instructorRating: number;
  reviewsCount: number;
  dateTime: string;
  dateTimeAr: string;
  dateISO?: string; // YYYY-MM-DD for accurate date filtering
  duration: string;
  durationAr: string;
  locationArea: string;
  locationAreaAr: string;
  fullAddress: string;
  fullAddressAr: string;
  price: number; // in EGP
  totalSeats: number;
  availableSeats: number;
  coverImage: string;
  description: string;
  descriptionAr: string;
  materialsIncluded: string[];
  materialsIncludedAr: string[];
  isUserHosted?: boolean;
  createdAt?: string;
}

export interface Booking {
  id: string;
  workshopId: string;
  workshop: Workshop;
  attendeeName: string;
  attendeePhone: string;
  seatsCount: number;
  totalPaid: number;
  bookingDate: string;
  notes?: string;
  userId?: string;
}

export type PriceFilter = 'all' | 'under120' | '120-150' | 'above150';

export type DateFilter = 'all' | 'this-weekend' | 'next-7-days' | 'this-month' | 'custom';

export type SortOption =
  | 'relevance'
  | 'popularity'
  | 'price-low'
  | 'price-high'
  | 'date-soonest';

