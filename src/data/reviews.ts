export interface Review {
  stars: 4 | 5;
  text: string;
  author: string;
}

export const REVIEWS: Review[] = [
  {
    stars: 5,
    text: 'Hands down one of the best cappuccinos in Johannesburg South. The vibe is super cozy and welcoming—it feels like your favorite local spot the moment you walk in.',
    author: 'Local Guide • Google Review',
  },
  {
    stars: 5,
    text: 'Friendly staff, great breakfast prices, and the R70 Lab Breakfast with free coffee is unbeatable value. Easy free parking right outside too!',
    author: 'Eastcliff Regular • Google Review',
  },
  {
    stars: 5,
    text: 'Hosted a private spit braai event here and the team nailed it. The quirky atmosphere, helpful service, and amazing food made it a night to remember.',
    author: 'Private Event Guest • Google Review',
  },
  {
    stars: 4,
    text: 'Loved the Vector Chicken Prego and great Wi-Fi for getting a bit of work done over coffee. Cozy seating inside and out.',
    author: 'Verified Visitor • Google Review',
  },
];

export const AMENITIES: { icon: string; label: string }[] = [
  { icon: '🅿️', label: 'Free Parking' },
  { icon: '🛜', label: 'Free Wi-Fi' },
  { icon: '🌿', label: 'Indoor & Outdoor' },
  { icon: '♿', label: 'Wheelchair Ready' },
  { icon: '💳', label: 'Cards Accepted' },
  { icon: '🛍️', label: 'Takeaway & Mr D' },
];
