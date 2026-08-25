export interface Room {
  id: string;
  name: string;
  tagline: string;
  pricePerNight: string;
  numericPrice: number;
  capacity: string;
  size: string;
  bedType: string;
  description: string;
  amenities: string[];
  image: string;
  galleryImages: string[];
  videoUrl?: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  iconName: string;
  image: string;
}

export type NavTab = 'home' | 'rooms' | 'packages' | 'guide' | 'reviews' | 'facilities' | 'about' | 'contact';
export type RoomTab = 'deluxe' | 'signature' | 'executive';
export type Language = 'en' | 'ny';

export interface AddOn {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'dining' | 'transport' | 'tour' | 'wellness';
}

export interface StayRate {
  id: string;
  roomName: string;
  tagline: string;
  nightlyRate: string;
  weeklyRate: string;
  monthlyRate: string;
  popular?: boolean;
}

export interface StayPackage {
  id: string;
  title: string;
  tagline: string;
  roomId: string;
  pricePerNight: number;
  image: string;
  includes: string[];
  badge: string;
  popular?: boolean;
}

export interface GuestReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  category: 'Couples' | 'Business' | 'Families' | 'Solo';
  verified: boolean;
  title: string;
  comment: string;
  roomStayed: string;
}

export interface FoxdaleFeature {
  id: string;
  name: string;
  category: string;
  description: string;
  iconName: string;
}

export interface LocalAttraction {
  id: string;
  name: string;
  category: 'Nature' | 'Tours & Culture' | 'Dining' | 'Transit' | 'Shopping & Nearby';
  distance: string;
  driveTime: string;
  description: string;
  image?: string;
  mapUrl?: string;
  isIconBased?: boolean;
}

export interface GuestPreferences {
  bedType: string;
  floor: string;
  pillow: string;
  specialRequests: string;
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  packageId?: string;
  selectedAddOns: string[];
  preferences: GuestPreferences;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  paymentMethod: 'card' | 'mobile_money' | 'pay_at_lodge';
}

export interface ConfirmedReservation extends BookingDetails {
  bookingCode: string;
  totalNights: number;
  roomPriceTotal: number;
  addOnsTotal: number;
  grandTotal: number;
  createdAt: string;
}
