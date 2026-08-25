import { Room, Facility, AddOn, StayPackage, StayRate, GuestReview, LocalAttraction, FoxdaleFeature } from '../types';

export const LODGE_PHONE = '+260 777 137 344';
export const WHATSAPP_PHONE = '+260 777 137 344';
export const WHATSAPP_LINK = 'https://wa.me/260777137344?text=Hello%20Mass%20View%20Lodge%2C%20I%20would%20like%20to%20enquire%20about%20accommodation%20and%20conference%20facilities.%20Please%20send%20me%20your%20current%20rates%20and%20availability.';
export const WHATSAPP_BACKUP_PHONE = '+260 777 137 344';
export const WHATSAPP_BACKUP_LINK = 'https://wa.me/260777137344?text=Hello%20Mass%20View%20Lodge%2C%20I%20would%20like%20to%20enquire%20about%20accommodation%20and%20conference%20facilities.%20Please%20send%20me%20your%20current%20rates%20and%20availability.';
export const TELEGRAM_LINK = 'https://wa.me/260777137344';
export const ADMIN_EMAIL = 'info@massviewlodge.com';

export const BANK_DETAILS = {
  bankName: 'Bank Transfer / Mobile Money',
  accountName: 'Mass View Lodge and Conference Center',
  accountNumber: 'Contact for Account Details',
  branch: 'Lusaka Branch',
  currency: 'ZMW (Zambian Kwacha)',
  purpose: 'Reservation Deposit'
};

export const LODGE_ADDRESS = 'Plot 19062, Thabo Mbeki Road, Mass Media Area, Lusaka, Zambia';
export const GOOGLE_MAPS_LINK = 'https://maps.google.com/?q=Plot+19062+Thabo+Mbeki+Road+Mass+Media+Area+Lusaka+Zambia';
export const MAP_COORDINATES = { lat: -15.4128, lng: 28.3242 };

export const ROOMS_DATA: Room[] = [
  {
    id: 'deluxe',
    name: 'Standard Deluxe Room',
    tagline: 'Comfortable & well-appointed room for business and leisure travelers',
    pricePerNight: 'Contact for Rates',
    numericPrice: 0,
    capacity: '2 Guests',
    size: 'Spacious',
    bedType: 'Queen / King Bed',
    description: 'Designed for comfort and restful stays at Mass View Lodge. Features comfortable bedding, private en-suite bathroom with hot shower, air conditioning, television, executive work desk, and high-speed Wi-Fi.',
    amenities: ['Air Conditioning', 'En-Suite Bathroom & Hot Shower', 'Television', 'Executive Work Desk', 'High-Speed Wi-Fi', 'Daily Housekeeping', 'Secure Parking Access'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41551-large.mp4'
  },
  {
    id: 'signature',
    name: 'Executive Double Room',
    tagline: 'Spacious executive room with refined furnishings and serene ambience',
    pricePerNight: 'Contact for Rates',
    numericPrice: 0,
    capacity: '2 Guests',
    size: 'Executive',
    bedType: 'King Size Bed',
    description: 'Offers generous living space with plush bedding, dedicated workspace, en-suite bathroom, air conditioning, television, tea/coffee facilities, and seamless access to conference and dining areas.',
    amenities: ['King Bed', 'Air Conditioning', 'En-Suite Bathroom & Hot Water', 'Tea & Coffee Station', 'Wardrobe & Workspace', 'High-Speed Wi-Fi', 'Room Service Access'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41551-large.mp4'
  },
  {
    id: 'executive',
    name: 'Conference & Event Suite',
    tagline: 'Premium lodging ideal for conference delegates and extended stays',
    pricePerNight: 'Contact for Rates',
    numericPrice: 0,
    capacity: '2-4 Guests',
    size: 'Suite',
    bedType: 'Super King Bed',
    description: 'A spacious accommodation suite tailored for corporate guests, delegates attending workshops, and visitors seeking comfort in the Mass Media Area. Includes sitting area, premium amenities, and concierge support.',
    amenities: ['Sitting Lounge Area', 'Air Conditioning', 'En-Suite Bathroom', 'Work & Meeting Table', 'High-Speed Wi-Fi', '24/7 Front Desk Support', 'Event Booking Assistance'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxury-living-room-41551-large.mp4'
  }
];

export const ADDONS_DATA: AddOn[] = [
  {
    id: 'conference-hall',
    name: 'Conference & Meeting Hall Booking',
    price: 0,
    description: 'Equipped event and conference venue for corporate meetings, workshops, trainings, and seminars.',
    category: 'tour'
  },
  {
    id: 'catering-service',
    name: 'Event Catering & Tea Breaks',
    price: 0,
    description: 'Fresh meal packages, buffet catering, refreshments, and tea/coffee stations for meetings and private events.',
    category: 'dining'
  },
  {
    id: 'event-grounds',
    name: 'Outdoor Grounds for Celebrations',
    price: 0,
    description: 'Venue space for birthdays, anniversaries, social gatherings, and private celebrations.',
    category: 'wellness'
  },
  {
    id: 'laundry-service',
    name: 'Guest Laundry & Housekeeping',
    price: 0,
    description: 'Professional laundry and garment care services during your stay.',
    category: 'wellness'
  }
];

export const STAY_RATES_DATA: StayRate[] = [
  {
    id: 'deluxe',
    roomName: 'Standard Deluxe Room',
    tagline: 'Comfortable room with work desk & en-suite bathroom',
    nightlyRate: 'Contact Us',
    weeklyRate: 'Contact Us',
    monthlyRate: 'Contact Us',
    popular: true
  },
  {
    id: 'signature',
    roomName: 'Executive Double Room',
    tagline: 'Spacious room with king bed & executive amenities',
    nightlyRate: 'Contact Us',
    weeklyRate: 'Contact Us',
    monthlyRate: 'Contact Us',
    popular: false
  },
  {
    id: 'executive',
    roomName: 'Conference & Event Suite',
    tagline: 'Master suite with private lounge & workspace',
    nightlyRate: 'Contact Us',
    weeklyRate: 'Contact Us',
    monthlyRate: 'Contact Us',
    popular: false
  }
];

export const PACKAGES_DATA: StayPackage[] = [];

export const REVIEWS_DATA: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Guest Reviewer',
    rating: 5,
    date: 'Recent Stay',
    category: 'Business',
    verified: true,
    title: 'Convenient location in Mass Media Area',
    comment: 'Mass View Lodge is in a strategic location along Thabo Mbeki Road. Perfect for attending workshops and meetings in Lusaka. Clean rooms, secure parking, and friendly staff.',
    roomStayed: 'Standard Deluxe Room'
  },
  {
    id: 'rev-2',
    author: 'Event Organizer',
    rating: 5,
    date: 'Recent Event',
    category: 'Business',
    verified: true,
    title: 'Excellent conference venue and hospitality',
    comment: 'We held our corporate workshop here and everything was well-coordinated. The conference facilities, catering, and accommodation met all our expectations.',
    roomStayed: 'Executive Double Room'
  },
  {
    id: 'rev-3',
    author: 'Satisfied Guest',
    rating: 5,
    date: 'Recent Stay',
    category: 'Families',
    verified: true,
    title: 'Comfortable stay and hospitable service',
    comment: 'Peaceful ambience, clean facilities, and great customer care. Highly recommended for anyone looking for accommodation or event space in Lusaka.',
    roomStayed: 'Conference & Event Suite'
  }
];

export const FOXDALE_COURT_FEATURES: FoxdaleFeature[] = [
  {
    id: 'feat-conf',
    name: 'Conference & Meeting Rooms',
    category: 'Events & Corporate',
    description: 'Equipped venues suitable for conferences, meetings, corporate workshops, and seminars in Mass Media Area.',
    iconName: 'Building2'
  },
  {
    id: 'feat-restaurant',
    name: 'Restaurant & Dining',
    category: 'Food & Refreshments',
    description: 'Catering and dining options for lodge guests, delegates, and private functions.',
    iconName: 'Utensils'
  },
  {
    id: 'feat-events',
    name: 'Celebrations & Social Events',
    category: 'Private Functions',
    description: 'Versatile indoor and outdoor spaces for birthdays, anniversaries, family gatherings, and banquets.',
    iconName: 'Smile'
  },
  {
    id: 'feat-wifi',
    name: 'High-Speed Wi-Fi',
    category: 'Connectivity',
    description: 'Reliable internet connection available throughout the lodge for work and leisure.',
    iconName: 'Zap'
  },
  {
    id: 'feat-security',
    name: '24/7 Security & Gated Parking',
    category: 'Safety & Parking',
    description: 'Secure, gated premises with on-site security personnel and ample parking for guests and attendees.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'feat-location',
    name: 'Prime Mass Media Location',
    category: 'Access & Transit',
    description: 'Located at Plot 19062, Thabo Mbeki Road with fast access to major commercial hubs, embassies, and Lusaka CBD.',
    iconName: 'Landmark'
  }
];

export const LOCAL_ATTRACTIONS: LocalAttraction[] = [
  {
    id: 'attraction-mass-media',
    name: 'Mass Media Area & Thabo Mbeki Corridor',
    category: 'Shopping & Nearby',
    distance: 'On-site / Immediate',
    driveTime: '1 min',
    description: 'Central hub housing media institutions, corporate headquarters, government agencies, and diplomatic missions.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Plot+19062+Thabo+Mbeki+Road+Mass+Media+Area+Lusaka+Zambia'
  },
  {
    id: 'attraction-eastpark',
    name: 'EastPark Mall & Arcades Shopping Complex',
    category: 'Dining',
    distance: '~3.5 km',
    driveTime: '5–7 min drive',
    description: 'Major shopping and lifestyle centers featuring dining, banking halls, cafes, supermarkets, and entertainment.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=East+Park+Mall+Lusaka'
  },
  {
    id: 'attraction-cbd',
    name: 'Lusaka Central Business District (CBD)',
    category: 'Tours & Culture',
    distance: '~5 km',
    driveTime: '8–10 min drive',
    description: 'The economic heart of Zambia with central banks, ministries, corporate head offices, and commercial establishments.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Lusaka+CBD+Zambia'
  },
  {
    id: 'attraction-airport',
    name: 'Kenneth Kaunda International Airport (LUN)',
    category: 'Transit',
    distance: '~20 km',
    driveTime: '25 min drive',
    description: 'Zambia’s primary international gateway connecting Lusaka to regional and international destinations.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Kenneth+Kaunda+International+Airport+Lusaka'
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: 'conference-facilities',
    name: 'Conference & Event Facilities',
    description: 'Spacious meeting rooms and conference venues equipped for workshops, seminars, board meetings, and corporate retreats.',
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'accommodation',
    name: 'Comfortable Accommodation',
    description: 'Well-appointed, clean, and restful guest rooms with en-suite bathrooms, air conditioning, and working spaces.',
    iconName: 'Shirt',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'restaurant-catering',
    name: 'Restaurant & Catering Services',
    description: 'Delicious on-site dining and full catering packages for meetings, conference tea breaks, and private celebrations.',
    iconName: 'Utensils',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'event-grounds',
    name: 'Event Grounds & Venue Space',
    description: 'Versatile grounds suitable for birthday parties, anniversaries, corporate social events, and celebratory gatherings.',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'free-wifi',
    name: 'High-Speed Wi-Fi',
    description: 'Fast and dependable wireless internet across guest rooms, meeting areas, and public spaces.',
    iconName: 'Wifi',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'secure-parking',
    name: 'Secure On-Site Parking',
    description: 'Gated parking with 24/7 security personnel ensuring safety for resident guests and event attendees.',
    iconName: 'Car',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'backup-power',
    name: 'Backup Power & Utilities',
    description: 'Reliable backup power systems ensuring uninterrupted electricity, lighting, and water supply throughout your stay.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'front-desk',
    name: '24-Hour Reception & Guest Support',
    description: 'Friendly and responsive front desk team ready to assist with reservations, event inquiries, and guest services.',
    iconName: 'Clock',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
  }
];

export const TRANSLATIONS = {
  en: {
    home: 'Home',
    rooms: 'Accommodation',
    packages: 'Stay Rates',
    guide: 'Location & Guide',
    reviews: 'Reviews',
    facilities: 'Facilities & Events',
    about: 'About',
    contact: 'Contact',
    bookNow: 'Book Now',
    tagline: 'Mass View Lodge — Lusaka, Zambia',
    subtagline: 'Comfortable accommodation and conference center located on Thabo Mbeki Road in the Mass Media Area.',
    selectDates: 'Select Dates',
    checkIn: 'Check-In',
    checkOut: 'Check-Out',
    guests: 'Guests',
    viewDetails: 'View Details',
    videoTour: 'Video Tour',
    gallery: 'Photo Gallery',
    perNight: 'Contact for Rates',
    verifiedProperty: 'Verified Lodge & Conference Center',
    guaranteedBooking: 'Direct WhatsApp & Phone Booking',
    fastResponse: '24/7 Reception & Concierge',
    freeCancellation: 'Flexible Booking Inquiries'
  },
  ny: {
    home: 'Pakhomo',
    rooms: 'Zipinda',
    packages: 'Mitengo',
    guide: 'Malo & Kalozera',
    reviews: 'Maganizo',
    facilities: 'Zithandizo',
    about: 'Za Ife',
    contact: 'Lankhulani',
    bookNow: 'Sunga Tsopano',
    tagline: 'Mass View Lodge — Lusaka, Zambia',
    subtagline: 'Malo abwino ogonapo komanso ochitirapo misonkhano pa Thabo Mbeki Road mu Mass Media Area.',
    selectDates: 'Sankhani Masiku',
    checkIn: 'Kufika',
    checkOut: 'Kunyamuka',
    guests: 'Alesi',
    viewDetails: 'Onera Tsatanetsatane',
    videoTour: 'Onera Kanema',
    gallery: 'Zithunzi Zonse',
    perNight: 'Funsani Mitengo',
    verifiedProperty: 'Malo Okhazikika Ogonapo',
    guaranteedBooking: 'Kusunga Mwachindunji',
    fastResponse: 'Ogwira Ntchito Maola 24',
    freeCancellation: 'Kufuta Kosavuta'
  }
};
