export type MenuCategory = 'morning' | 'burgers' | 'coffee';

export interface MenuItem {
  id: string;
  code: string;
  cat: MenuCategory;
  name: string;
  price: number;
  tag: string;
  desc: string;
  featured?: boolean;
}

export const MENU_CATEGORIES: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'morning', label: 'Morning Synthesis' },
  { id: 'burgers', label: 'Burgers & Pregos' },
  { id: 'coffee', label: 'Coffee Bar' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'br-01',
    code: 'BR-01',
    cat: 'morning',
    name: 'Basic Lab',
    price: 50,
    tag: 'Classic',
    desc: '1 egg cooked to your liking, choice of bacon or pork sausage, grilled tomato, and golden toast.',
  },
  {
    id: 'br-02',
    code: 'BR-02',
    cat: 'morning',
    name: 'Lab Breakfast',
    price: 70,
    tag: 'Free Drink!',
    desc: 'The full breakfast experience engineered to jumpstart your day — includes a Free Coffee or Juice!',
    featured: true,
  },
  {
    id: 'br-03',
    code: 'BR-03',
    cat: 'morning',
    name: 'Cheese & Mushroom Omelette',
    price: 90,
    tag: '3-Egg',
    desc: 'Savory 3-egg omelette prepared with fresh sautéed mushrooms, melted grated cheese, and served with toast.',
  },
  {
    id: 'hb-01',
    code: 'HB-01',
    cat: 'burgers',
    name: 'Vector Prego (Chicken)',
    price: 80,
    tag: 'Popular',
    desc: 'Succulent, spiced chicken prego served inside a fresh, lightly toasted Portuguese roll.',
  },
  {
    id: 'hb-02',
    code: 'HB-02',
    cat: 'burgers',
    name: 'Porcine Prego (Pork)',
    price: 83,
    tag: 'Bun Theory',
    desc: 'Tender, savory pork prego cooked to perfection and served in a fresh Portuguese roll.',
  },
  {
    id: 'hb-03',
    code: 'HB-03',
    cat: 'burgers',
    name: 'Gourmet Lab Burger',
    price: 95,
    tag: 'Signature',
    desc: 'Crafted to an exact science with a juicy patty, crisp toppings, and fresh toasted bun.',
  },
  {
    id: 'coffee-cap',
    code: 'BL-01',
    cat: 'coffee',
    name: 'Signature Cappuccino',
    price: 35,
    tag: 'Must-Try',
    desc: 'Velvety microfoam poured over a rich, balanced espresso shot. Regularly praised in Google Reviews.',
    featured: true,
  },
  {
    id: 'coffee-amer',
    code: 'BL-02',
    cat: 'coffee',
    name: 'Americano / Espresso',
    price: 28,
    tag: 'Precision',
    desc: 'Bold single or double extraction for maximum aroma and crema. Takeaway ready.',
  },
  {
    id: 'coffee-juice',
    code: 'BL-03',
    cat: 'coffee',
    name: 'Fresh Chilled Juice',
    price: 25,
    tag: 'Refresher',
    desc: 'Refreshing chilled juice to pair with your Morning Synthesis breakfast or afternoon prego.',
  },
];
