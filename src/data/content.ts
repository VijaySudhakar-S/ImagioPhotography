export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Pre-Wedding' | 'Engagement' | 'Bridal Portraits' | 'Traditional';
  image: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'A Royal Heritage Wedding',
    category: 'Weddings',
    image: 'hero/1.webp',
    description: 'Capturing the grandiosity of a royal union in Coimbatore.'
  },
  {
    id: '2',
    title: 'The Golden Hour Glow',
    category: 'Pre-Wedding',
    image: 'hero/2.webp',
    description: 'A romantic pre-wedding session amidst nature.'
  },
  {
    id: '3',
    title: 'Grace & Tradition',
    category: 'Bridal Portraits',
    image: 'hero/3.webp',
    description: 'Detail-oriented bridal portraits showcasing South Indian elegance.'
  },
  {
    id: '4',
    title: 'Sacred Rituals',
    category: 'Traditional',
    image: 'hero/4.webp',
    description: 'Candid moments from traditional ceremonies.'
  },
  {
    id: '5',
    title: 'The Engagement Promise',
    category: 'Engagement',
    image: 'hero/5.webp',
  },
  {
    id: '6',
    title: 'Ethereal Bridal Beauty',
    category: 'Bridal Portraits',
    image: '6.webp',
  },
  {
    id: '7',
    title: 'Vibrant Celebrations',
    category: 'Traditional',
    image: '7.webp',
  },
  {
    id: '8',
    title: 'Mountain Love',
    category: 'Pre-Wedding',
    image: '8.webp',
  },
  {
    id: '9',
    title: 'Mountain Love',
    category: 'Pre-Wedding',
    image: '9.webp',
  },
  {
    id: '10',
    title: 'Mountain Love',
    category: 'Pre-Wedding',
    image: '10.webp',
  }
];

export const servicesData: Service[] = [
  {
    id: '1',
    title: 'Wedding Coverage',
    description: 'Comprehensive cinematic wedding documentation capturing every secret glance and grand celebration.',
    image: '8.webp'
  },
  {
    id: '2',
    title: 'Pre-Wedding Shoots',
    description: 'Creative and emotional storytelling sessions at picturesque locations that reflect your unique bond.',
    image: 'hero/4.webp'
  },
  {
    id: '3',
    title: 'Bridal Portraits',
    description: 'High-end, detail-focused portraits that celebrate the bride\'s elegance and the artistry of her traditional attire.',
    image: '9.webp'
  },
  {
    id: '4',
    title: 'Ceremonies',
    description: 'Expertly capturing the nuances and sacred rituals of traditional Indian weddings with cultural sensitivity.',
    image: '10.webp'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Priya & Rahul',
    role: 'Coimbatore Client',
    content: 'Imagio Photography didn\'t just take photos; they captured the soul of our wedding. Every time we look at the album, we relive the emotions.'
  },
  {
    id: '2',
    name: 'Anjali S.',
    role: 'Bridal Portrait Client',
    content: 'The attention to detail in my bridal session was incredible. They made me feel so comfortable, and the results are like a dream.'
  },
  {
    id: '3',
    name: 'Karthik Raja',
    role: 'Karur Client',
    content: 'Professional, creative, and extremely patient. They captured our traditional rituals perfectly without missing a single beat.'
  }
];

