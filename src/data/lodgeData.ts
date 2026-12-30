import { Room, Facility, AddOn, StayPackage, StayRate, GuestReview, LocalAttraction, FoxdaleFeature } from '../types';

export const LODGE_PHONE = '+260 57 452 4251';
export const WHATSAPP_PHONE = '+961 71 571 735';
export const WHATSAPP_LINK = 'https://wa.me/96171571735';
export const WHATSAPP_BACKUP_PHONE = '+260 57 452 4251';
export const WHATSAPP_BACKUP_LINK = 'https://wa.me/260574524251';
export const TELEGRAM_LINK = 'https://t.me/alodgezambia';
export const ADMIN_EMAIL = 'Najib.dahhan333@outlook.com';

export const BANK_DETAILS = {
  bankName: 'Ecobank Zambia',
  accountName: 'Najib Dahhan',
  accountNumber: '5615000010459',
  branch: 'Lusaka Main Branch',
  currency: 'ZMW (Zambian Kwacha)',
  purpose: '50% Reservation Deposit'
};

export const LODGE_ADDRESS = 'A Lodge Zambia, Olanimas Quarters, Off Zambezi Rd, Foxdale, Lusaka, Zambia';
export const GOOGLE_MAPS_LINK = 'https://maps.app.goo.gl/3a49aH3X4g5mgWeJA';
export const MAP_COORDINATES = { lat: -15.3707576, lng: 28.3187197 };

export const ROOMS_DATA: Room[] = [
  {
    id: 'deluxe',
    name: 'Accommodation (Suite)',
    tagline: 'Modern comfort with elegant room furnishings',
    pricePerNight: 'K749',
    numericPrice: 749,
    capacity: '2 Guests',
    size: '42 m²',
    bedType: 'King Size Bed',
    description: 'Designed for comfort and serenity, featuring high-end finishes, private en-suite bathroom with hot shower and toilet, air conditioning, television (TV), mini-fridge, wardrobe, and comfortable bedding.',
    amenities: ['Television (TV)', 'Air Conditioning', 'Private Bathroom & Hot Shower', 'Mini Fridge & Kettle', 'Wardrobe', 'High-speed Wi-Fi', 'Daily Housekeeping'],
    image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785461975/file_000000000aec820aba6c75774c2985a9_cssoap.png',
    galleryImages: [
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785461975/file_000000000aec820aba6c75774c2985a9_cssoap.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785462100/file_00000000c0ac820a84944ded99cc62d4_wtdgqa.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785462186/file_00000000ff30820a8ec095d5d695eeea_sisxoz.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785462258/file_0000000058e4820a924476770a032a5f_wz0brp.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785462322/file_000000008f6c820ab0c3a84bb971ce2e_e9rpig.png'
    ],
    videoUrl: 'https://res.cloudinary.com/ewsuif8l/video/upload/f_auto,q_auto/InShot_20260730_100104982_bnxlkw.mp4'
  },
  {
    id: 'signature',
    name: 'Accommodation (Garden Room)',
    tagline: 'Sophisticated design tailored for quiet rest & focus',
    pricePerNight: 'K749',
    numericPrice: 749,
    capacity: '2 Guests',
    size: '50 m²',
    bedType: 'Custom King Bed',
    description: 'Offers refined interiors with handcrafted wooden accents, workspace desk, wardrobe, mini-fridge, television (TV), air conditioning, and private en-suite bathroom.',
    amenities: ['Television (TV)', 'Air Conditioning', 'Private Bathroom & Hot Shower', 'Mini Fridge', 'Wardrobe', 'Executive Desk', 'High-speed Wi-Fi', 'Daily Housekeeping'],
    image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464032/watermark-removed-1785463420352_x0mdq3.png',
    galleryImages: [
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464032/watermark-removed-1785463420352_x0mdq3.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464018/watermark-removed-1785463264026_ooswvx.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785463999/watermark-removed-1785463736978_jebjl9.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785463985/watermark-removed-1785463613129_bwmba4.png'
    ],
    videoUrl: 'https://res.cloudinary.com/ewsuif8l/video/upload/f_auto,q_auto/InShot_20260730_100104982_bnxlkw.mp4'
  },
  {
    id: 'executive',
    name: 'Accommodation (Luxury Suite)',
    tagline: 'Unmatched elegance with dedicated living lounge area',
    pricePerNight: 'K749',
    numericPrice: 749,
    capacity: '2-3 Guests',
    size: '75 m²',
    bedType: 'Super King Bed',
    description: 'The pinnacle of comfort at A Lodge Zambia. Features an expansive living space, comfortable sofa seating, air conditioning, television (TV), mini-fridge, wardrobe, and private bathroom with hot shower.',
    amenities: ['Television (TV)', 'Air Conditioning', 'Private Living Lounge Area', 'Private Bathroom & Hot Shower', 'Mini Fridge', 'Wardrobe', 'High-speed Wi-Fi', 'Concierge Transport Assistance'],
    image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785460292/InShot_20260729_143030202_idjh84.jpg',
    galleryImages: [
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785460292/InShot_20260729_143030202_idjh84.jpg',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785460100/file_0000000013ec81f498452113d200c041_em7jth.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464917/watermark-removed-1785464807383_xbdy0b.png',
      'https://res.cloudinary.com/ewsuif8l/image/upload/v1785465027/file_00000000c5a481f4ba9064b7fa85b288_2_emtkmc.jpg'
    ],
    videoUrl: 'https://res.cloudinary.com/ewsuif8l/video/upload/f_auto,q_auto/InShot_20260730_100104982_bnxlkw.mp4'
  }
];

export const ADDONS_DATA: AddOn[] = [
  {
    id: 'airport-transfer',
    name: 'VIP KK Airport Shuttle (Roundtrip)',
    price: 350,
    description: 'Private air-conditioned transfer between Kenneth Kaunda Airport & the lodge.',
    category: 'transport'
  },
  {
    id: 'fruit-basket',
    name: 'Fresh Fruit Basket & Refreshments',
    price: 250,
    description: 'Selection of fresh local seasonal fruits and chilled refreshments.',
    category: 'dining'
  },
  {
    id: 'iexplore-tour',
    name: 'iExplore Zambia City Excursion',
    price: 450,
    description: 'Guided day trip to Meanwood Mutumbi & Lusaka craft markets.',
    category: 'tour'
  },
  {
    id: 'gourmet-breakfast',
    name: 'In-Suite Gourmet Chef Breakfast',
    price: 150,
    description: 'Hot artisan Zambian & continental breakfast served directly to your room.',
    category: 'dining'
  },
  {
    id: 'express-laundry',
    name: 'Express Same-Day Laundry & Pressing',
    price: 200,
    description: 'Garment washing, ironing, and valet delivery during stay.',
    category: 'wellness'
  }
];

export const STAY_RATES_DATA: StayRate[] = [
  {
    id: 'accommodation',
    roomName: 'Accommodation',
    tagline: 'Luxury private rooms & suites in Foxdale, Lusaka',
    nightlyRate: 'K749',
    weeklyRate: 'K4,750',
    monthlyRate: 'K17,000',
    popular: true
  }
];

export const PACKAGES_DATA: StayPackage[] = [];

export const REVIEWS_DATA: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'David Chisanga',
    rating: 5,
    date: 'July 2026',
    category: 'Business',
    verified: true,
    title: 'An oasis of peace in Lusaka',
    comment: 'The Executive Suite exceeded all my expectations. High-speed internet, silent air conditioning, and immaculate security. The airport transfer was seamless!',
    roomStayed: 'Executive Suite'
  },
  {
    id: 'rev-2',
    author: 'Sarah & Mark Lawson',
    rating: 5,
    date: 'June 2026',
    category: 'Couples',
    verified: true,
    title: 'Perfect romantic weekend',
    comment: 'We stayed in the Signature Room for our anniversary. The terrace breakfast, quiet residential garden, and warm Zambian hospitality made it unforgettable.',
    roomStayed: 'Signature Room'
  },
  {
    id: 'rev-3',
    author: 'Grace Banda',
    rating: 5,
    date: 'May 2026',
    category: 'Families',
    verified: true,
    title: 'Feels truly like home',
    comment: 'Clean, safe, and amazingly comfortable. Located close to Foxdale and Meanwood, yet feels peaceful and private. Will definitely return!',
    roomStayed: 'Deluxe Suite'
  },
  {
    id: 'rev-4',
    author: 'Jean-Pierre Dubois',
    rating: 5,
    date: 'April 2026',
    category: 'Business',
    verified: true,
    title: 'Top notch service and design',
    comment: 'As a frequent traveler across East and Southern Africa, A Lodge Zambia stands out for its attention to detail, privacy, and fast staff response time.',
    roomStayed: 'Executive Suite'
  }
];

export const FOXDALE_COURT_FEATURES: FoxdaleFeature[] = [
  {
    id: 'foxdale-pick-n-pay',
    name: 'Pick n Pay Supermarket',
    category: 'Groceries & Essentials',
    description: 'Fully stocked supermarket with fresh produce, bakery, gourmet snacks, wines, and everyday personal essentials.',
    iconName: 'ShoppingCart'
  },
  {
    id: 'foxdale-cafes',
    name: 'Cafes & Coffee Shops',
    category: 'Breakfast & Coffee',
    description: 'Cozy artisan coffee spots serving espresso, fresh pastries, quick breakfasts, and outdoor garden seating.',
    iconName: 'Coffee'
  },
  {
    id: 'foxdale-icecream',
    name: 'Ice Cream & Dessert Shop',
    category: 'Sweet Treats',
    description: 'Delicious artisan ice creams, gelato, milkshakes, and sweet desserts enjoyed by guests, couples, and kids.',
    iconName: 'IceCream'
  },
  {
    id: 'foxdale-restaurants',
    name: 'Restaurants & Dining',
    category: 'Lunch & Dinner',
    description: 'Diverse dining options offering charcoal-grilled steaks, local Zambian fare, pizza, and international menus.',
    iconName: 'Utensils'
  },
  {
    id: 'foxdale-atms',
    name: '24/7 ATMs & Banking',
    category: 'Financial Services',
    description: 'Multiple automated teller machines (Standard Chartered, Stanbic, Zanaco) for quick international card withdrawals.',
    iconName: 'Landmark'
  },
  {
    id: 'foxdale-playground',
    name: 'Children’s Playground',
    category: 'Family Recreation',
    description: 'Safe, enclosed outdoor play area with swings and play structures for children and family relaxation.',
    iconName: 'Trees'
  }
];

export const LOCAL_ATTRACTIONS: LocalAttraction[] = [
  {
    id: 'attraction-foxdale',
    name: 'Foxdale Court Shopping Mall',
    category: 'Shopping & Nearby',
    distance: '~300 m',
    driveTime: '3 min walk',
    description: 'Located just a short walk away. Features Pick n Pay supermarket, cafes, ice cream shop, restaurants, ATMs, and a kids playground.',
    image: 'https://res.cloudinary.com/ewsuif8l/image/upload/f_auto,q_auto/v1785400167/orig_rfepwu.jpg',
    mapUrl: 'https://maps.google.com/?q=Foxdale+Court+Lusaka'
  },
  {
    id: 'attraction-waterfall',
    name: 'Meanwood Mutumbi Waterfall',
    category: 'Nature',
    distance: '~6 km',
    driveTime: '10 min drive',
    description: 'A serene natural cascade tucked away in Lusaka, ideal for peaceful morning walks, photography, and nature picnics.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Meanwood+Mutumbi+Waterfall+Lusaka'
  },
  {
    id: 'attraction-iexplore',
    name: 'iExplore Zambia Tours',
    category: 'Tours & Culture',
    distance: '~1.5 km',
    driveTime: '3 min drive',
    description: 'Premier local tour guides offering customized Lusaka city historical walks, craft market visits, and day safari excursions.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=iExplore+Zambia+Lusaka'
  },
  {
    id: 'attraction-flave',
    name: 'Flave Restaurant',
    category: 'Dining',
    distance: '~3 km',
    driveTime: '5 min drive',
    description: 'Fine dining establishment serving a fusion of traditional Zambian delicacies, charcoal-grilled meats, and international cuisine.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Flave+Restaurant+Lusaka'
  },
  {
    id: 'attraction-airport',
    name: 'Kenneth Kaunda International Airport (LUN)',
    category: 'Transit',
    distance: '~15 km',
    driveTime: '20–25 min drive',
    description: 'Lusaka’s main international gateway. A Lodge Zambia provides seamless private airport pick-up and drop-off transfers 24/7.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    mapUrl: 'https://maps.google.com/?q=Kenneth+Kaunda+International+Airport+Lusaka'
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: 'security-cctv',
    name: '24/7 Security & CCTV',
    description: 'Round-the-clock guarded perimeter and continuous HD CCTV surveillance for complete peace of mind.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'free-wifi',
    name: 'Free High-Speed WiFi',
    description: 'Unrestricted high-speed internet access available throughout all suites and outdoor lounge areas.',
    iconName: 'Wifi',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'parking',
    name: 'Private Secure Parking',
    description: 'Spacious, well-lit, and secure private parking space located right within the lodge premises.',
    iconName: 'Car',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mini-fridge',
    name: 'In-Suite Mini Fridge',
    description: 'Compact in-room refrigerator to keep your drinks, fruits, and snacks perfectly chilled.',
    iconName: 'Snowflake',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'microwave',
    name: 'Microwave Oven',
    description: 'Modern in-suite microwave oven for easy meal warming whenever you desire.',
    iconName: 'Microwave',
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cleaning-included',
    name: '24/7 Cleaning Included',
    description: 'Daily housekeeping and round-the-clock room cleaning service included with every stay.',
    iconName: 'ConciergeBell',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'laundry-ironing',
    name: 'Clothes Washing & Ironing',
    description: 'On-demand laundry, full washing, and professional press and ironing services available upon request.',
    iconName: 'Shirt',
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80'
  }
];

export const TRANSLATIONS = {
  en: {
    home: 'Home',
    rooms: 'Rooms',
    packages: 'Stay Rates',
    guide: 'Local Guide',
    reviews: 'Reviews',
    facilities: 'Facilities',
    about: 'About',
    contact: 'Contact',
    bookNow: 'Book Now',
    tagline: "Lusaka's Home of Comfort",
    subtagline: 'A space to rest, relax, and feel at home.',
    selectDates: 'Select Dates',
    checkIn: 'Check-In',
    checkOut: 'Check-Out',
    guests: 'Guests',
    viewDetails: 'View Details',
    videoTour: 'Video Tour',
    gallery: 'Photo Gallery',
    perNight: '/ Night',
    verifiedProperty: '100% Verified Property',
    guaranteedBooking: 'Instant Reservation Confirmation',
    fastResponse: '15-Min Fast Host Response',
    freeCancellation: 'Free Cancellation up to 24h'
  },
  ny: {
    home: 'Pakhomo',
    rooms: 'Zipinda',
    packages: 'Zokondweretsa',
    guide: 'Malo Yina',
    reviews: 'Maganizo',
    facilities: 'Zithandizo',
    about: 'Za Ife',
    contact: 'Lankhulani',
    bookNow: 'Sunga Tsopano',
    tagline: 'Malo a Mungwiro mu Lusaka',
    subtagline: 'Malo opumulira, opanga mtima kukhala wosangalala.',
    selectDates: 'Sankhani Masiku',
    checkIn: 'Kufika',
    checkOut: 'Kunyamuka',
    guests: 'Alesi',
    viewDetails: 'Onera Tsatanetsatane',
    videoTour: 'Onera Kanema',
    gallery: 'Zithunzi Zonse',
    perNight: '/ Usiku',
    verifiedProperty: 'Malo Wotsimikizika',
    guaranteedBooking: 'Kusunga Tsopano',
    fastResponse: 'Kuyankha mwa Mphindi 15',
    freeCancellation: 'Kufuta Kwa Dera Za Mphulupulu'
  }
};
