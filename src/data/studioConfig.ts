export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  samplePrice: string;
  billingNote: string;
  popular?: boolean;
  features: string[];
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: 'Dumbbell' | 'Flame' | 'HeartPulse' | 'UserCheck' | 'Users';
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experienceLabel: string;
  image: string;
  bio: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  tag: string;
  quote: string;
  rating: number;
}

/**
 * CENTRALIZED DEMO CONFIGURATION
 * Update the values below with Zest Fitness Studio's official details before going live.
 */
export const STUDIO_CONFIG = {
  brandName: 'Zest Fitness Studio',
  locationShort: 'HSR Sector 7, Bangalore',
  fullAddress: 'HSR Layout, Sector 7, Bengaluru, Karnataka 560102 (Exact Street Address Placeholder)',
  // Configurable WhatsApp & Phone placeholders (replace with real 10-digit number with country code, e.g., '919876543210')
  whatsappNumber: '919800000000',
  displayPhone: '+91 98XXX XXXXX',
  emailPlaceholder: 'hello@zestfitness-demo.example',
  hoursPlaceholder: 'Mon – Sat: 5:30 AM – 10:30 PM | Sun: 7:00 AM – 2:00 PM (Sample Hours)',
  mapsSearchQuery: 'HSR+Layout+Sector+7+Bengaluru+Karnataka',
  demoNotice: 'Sales Demonstration Preview — Sample pricing, placeholder contact details & illustrative profiles shown.',
};

export const FACILITIES: FacilityItem[] = [
  {
    id: 'equipment',
    title: 'Modern Gym Equipment',
    category: 'Commercial Grade',
    description:
      'Ergonomic pin-loaded and plate-loaded machines, calibrated free weights, and Olympic lifting platforms.',
    iconName: 'Dumbbell',
  },
  {
    id: 'strength',
    title: 'Strength Training Zone',
    category: 'Power & Hypertrophy',
    description:
      'Dedicated squat racks, deadlift stations, competition benches, and progressive overload training setups.',
    iconName: 'Flame',
  },
  {
    id: 'cardio',
    title: 'Cardio & Conditioning',
    category: 'Endurance',
    description:
      'Commercial treadmills, air bikes, rowing ergometers, and elliptical trainers for heart-rate zone work.',
    iconName: 'HeartPulse',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    category: '1-on-1 Coaching',
    description:
      'Tailored workout programming, form correction, and accountability check-ins aligned to your fitness goals.',
    iconName: 'UserCheck',
  },
  {
    id: 'group-fitness',
    title: 'Group Fitness Studio',
    category: 'Community Sessions',
    description:
      'High-energy small-group functional circuits, HIIT, mobility flows, and core conditioning sessions.',
    iconName: 'Users',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    samplePrice: '₹2,499',
    billingNote: 'Demo Price / month',
    features: [
      'Full gym floor & strength zone access',
      'Cardio & conditioning equipment',
      'Locker & shower amenities (Placeholder)',
      '1 introductory orientation session',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    samplePrice: '₹6,499',
    billingNote: 'Demo Price / 3 months',
    features: [
      'Everything in Monthly plan',
      'Initial body composition check-in',
      'Custom starter workout split',
      'Access to select group sessions',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    duration: '6 Months',
    samplePrice: '₹11,499',
    billingNote: 'Demo Price / 6 months',
    popular: true,
    features: [
      'Everything in Quarterly plan',
      'Bi-monthly progress assessment',
      '1 complimentary personal training trial',
      'Flexible freeze option (Placeholder)',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    duration: '12 Months',
    samplePrice: '₹18,999',
    billingNote: 'Demo Price / year',
    features: [
      'Full year unlimited studio access',
      'Priority group class booking',
      'Quarterly 1-on-1 coaching check-ins',
      'Best value per month (Demo)',
    ],
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-1',
    name: 'Coach Profile 01 (Sample)',
    role: 'Head Strength Coach',
    specialization: 'Strength & Conditioning • Barbell Mechanics',
    experienceLabel: 'Illustrative Profile',
    image: '/images/trainer-1.jpg',
    bio: 'Placeholder bio for lead strength coach specializing in structured hypertrophy, compound lifts, and athletic conditioning.',
  },
  {
    id: 'trainer-2',
    name: 'Coach Profile 02 (Sample)',
    role: 'Functional & HIIT Specialist',
    specialization: 'HIIT • Fat Loss • Mobility & Core',
    experienceLabel: 'Illustrative Profile',
    image: '/images/trainer-2.jpg',
    bio: 'Placeholder bio for functional training specialist leading high-energy group circuits and sustainable fat-loss programs.',
  },
  {
    id: 'trainer-3',
    name: 'Coach Profile 03 (Sample)',
    role: 'Personal Transformation Coach',
    specialization: 'Hypertrophy • Beginner Foundations',
    experienceLabel: 'Illustrative Profile',
    image: '/images/trainer-3.jpg',
    bio: 'Placeholder bio for 1-on-1 personal trainer focused on form mastery, progressive overload, and busy-professional routines.',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Modern Equipment',
    description:
      'Well-maintained, commercial-grade machines, free weights, and functional rigs designed for safe, effective training.',
  },
  {
    number: '02',
    title: 'Expert Guidance',
    description:
      'Attentive floor coaches who prioritize proper lifting technique, structured progression, and injury-free training.',
  },
  {
    number: '03',
    title: 'Flexible Memberships',
    description:
      'Clear monthly, quarterly, half-yearly, and yearly options with straightforward terms tailored to your schedule.',
  },
  {
    number: '04',
    title: 'Supportive Fitness Community',
    description:
      'An encouraging, distraction-free atmosphere in HSR Sector 7 where beginners and seasoned lifters thrive together.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    author: 'Sample Member A',
    tag: 'Illustrative Review • Strength Member',
    quote:
      '"Placeholder testimonial: Clean equipment, zero overcrowding during morning hours, and trainers who actually check your form."',
    rating: 5,
  },
  {
    id: 'review-2',
    author: 'Sample Member B',
    tag: 'Illustrative Review • Group Fitness',
    quote:
      '"Placeholder testimonial: The evening functional sessions keep me consistent after work in HSR. Great energy and supportive crowd."',
    rating: 5,
  },
  {
    id: 'review-3',
    author: 'Sample Member C',
    tag: 'Illustrative Review • Personal Training',
    quote:
      '"Placeholder testimonial: Started as a complete beginner and felt comfortable from day one. Clear guidance and structured workouts."',
    rating: 5,
  },
];
