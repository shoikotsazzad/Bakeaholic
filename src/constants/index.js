export const BRAND = {
  name: 'Bakeaholic',
  tagline: 'Pastry & Cafe',
  description:
    'A dessert shop offering a good range of Pastry Cakes, Bakery items, Coffee & Waffles.',
  phone: '01926-713755',
  phoneIntl: '+880 1926-713755',
  address: 'Watch Tower, Lakeview Road, Madaripur, Bangladesh, 7900',
  addressShort: 'Lake View Rd, Madaripur 7900',
  facebook: 'https://www.facebook.com/profile.php?id=61557685863429',
  hours: 'Always Open',
  rating: '5.0',
  reviewCount: 4,
  logo: '/logo.jpg',
  heroImage: '/indoor.jpg',
  aboutImage: '/indoor.jpg',
};

export const NAV_LINKS = [
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/#about' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Contact', href: '/#contact' },
];

export const PRODUCTS = [
  { name: 'Pastry Cake', image: '/items/1.jpg', tag: 'BESTSELLER', category: 'Cakes' },
  { name: 'Special Cake', image: '/items/2.jpg', tag: 'CUSTOMER FAVORITE', category: 'Cakes' },
  { name: 'Celebration Cake', image: '/items/3.jpg', tag: '', category: 'Cakes' },
  { name: 'Bakery Items', image: '/items/4.jpg', tag: '', category: 'Bakery' },
  { name: 'White Frost Pastry', image: '/items/5.jpg', tag: 'SPECIALTY', category: 'Pastry' },
  { name: 'Dessert Cake', image: '/items/6.jpg', tag: '', category: 'Cakes' },
  { name: 'Signature Cake', image: '/items/7.jpg', tag: '', category: 'Cakes' },
  { name: 'Sweet Treat', image: '/items/8.jpg', tag: '', category: 'Pastry' },
  { name: 'Birthday Waffle', image: '/items/9.jpg', tag: '', category: 'Waffles' },
  { name: 'Celebration Waffle', image: '/items/10.jpg', tag: 'POPULAR', category: 'Waffles' },
];

export const OCCASIONS = [
  { label: 'Birthdays', image: '/items/9.jpg' },
  { label: 'Celebrations', image: '/items/10.jpg' },
  { label: 'Gifting', image: '/items/6.jpg' },
  { label: 'Daily Treats', image: '/items/7.jpg' },
];

// Full menu items extracted from menu boards (prices in BDT)
export const MENU_ITEMS = [
  // WAFFLE
  { name: 'Plain Waffle', category: 'Waffle', price: 130, image: '/items/9.jpg' },
  { name: 'Chocolate Waffle', category: 'Waffle', price: 160, image: '/items/10.jpg' },
  { name: 'Strawberry Waffle', category: 'Waffle', price: 160, image: '/items/9.jpg' },
  { name: 'Nutella Waffle', category: 'Waffle', price: 170, image: '/items/10.jpg' },
  { name: 'Lotus Waffle', category: 'Waffle', price: 190, image: '/items/9.jpg' },

  // JAR CAKE
  { name: 'Chocolate Jar Cake', category: 'Jar Cake', price: 200, image: '/items/1.jpg' },
  { name: 'Strawberry Jar Cake', category: 'Jar Cake', price: 200, image: '/items/2.jpg' },
  { name: 'Blueberry Jar Cake', category: 'Jar Cake', price: 210, image: '/items/3.jpg' },
  { name: 'Mango Jar Cake', category: 'Jar Cake', price: 200, image: '/items/6.jpg' },
  { name: 'Tiramisu Jar Cake', category: 'Jar Cake', price: 220, image: '/items/7.jpg' },

  // SLICE PASTRY
  { name: 'Chocolate Slice', category: 'Slice Pastry', price: 120, image: '/items/1.jpg' },
  { name: 'Red Velvet Slice', category: 'Slice Pastry', price: 120, image: '/items/2.jpg' },
  { name: 'Black Forest Slice', category: 'Slice Pastry', price: 130, image: '/items/3.jpg' },
  { name: 'White Forest Slice', category: 'Slice Pastry', price: 120, image: '/items/5.jpg' },

  // DESSERTS
  { name: 'Brownie', category: 'Desserts', price: 100, image: '/items/8.jpg' },
  { name: 'Pudding', category: 'Desserts', price: 90, image: '/items/4.jpg' },
  { name: 'Cheesecake', category: 'Desserts', price: 150, image: '/items/5.jpg' },

  // PASTRY / CAKES
  { name: 'Pastry Cake', category: 'Pastry Cake', price: 550, image: '/items/1.jpg', tag: 'BESTSELLER' },
  { name: 'Special Cake', category: 'Pastry Cake', price: 600, image: '/items/2.jpg', tag: 'CUSTOMER FAVORITE' },
  { name: 'Celebration Cake', category: 'Pastry Cake', price: 650, image: '/items/3.jpg' },
  { name: 'Dessert Cake', category: 'Pastry Cake', price: 580, image: '/items/6.jpg' },
  { name: 'Signature Cake', category: 'Pastry Cake', price: 700, image: '/items/7.jpg' },
  { name: 'White Frost Pastry', category: 'Pastry Cake', price: 500, image: '/items/5.jpg', tag: 'SPECIALTY' },

  // COFFEE (Hot)
  { name: 'Americano', category: 'Coffee', price: 70, image: '/outdoor.jpg' },
  { name: 'Cappuccino', category: 'Coffee', price: 90, image: '/outdoor.jpg' },
  { name: 'Latte', category: 'Coffee', price: 100, image: '/outdoor.jpg' },
  { name: 'Hot Chocolate', category: 'Coffee', price: 110, image: '/outdoor.jpg' },
  { name: 'Espresso', category: 'Coffee', price: 60, image: '/outdoor.jpg' },

  // COLD COFFEE
  { name: 'Cold Americano', category: 'Cold Coffee', price: 90, image: '/outdoor.jpg' },
  { name: 'Iced Latte', category: 'Cold Coffee', price: 120, image: '/outdoor.jpg' },
  { name: 'Cold Brew', category: 'Cold Coffee', price: 130, image: '/outdoor.jpg' },
  { name: 'Frappe', category: 'Cold Coffee', price: 140, image: '/outdoor.jpg' },
  { name: 'Mocha Frappe', category: 'Cold Coffee', price: 150, image: '/outdoor.jpg' },

  // TEA
  { name: 'Milk Tea', category: 'Tea', price: 50, image: '/outdoor.jpg' },
  { name: 'Green Tea', category: 'Tea', price: 60, image: '/outdoor.jpg' },
  { name: 'Lemon Tea', category: 'Tea', price: 60, image: '/outdoor.jpg' },
  { name: 'Ginger Tea', category: 'Tea', price: 55, image: '/outdoor.jpg' },

  // MILKSHAKES
  { name: 'Chocolate Milkshake', category: 'Milkshake', price: 130, image: '/items/1.jpg' },
  { name: 'Strawberry Milkshake', category: 'Milkshake', price: 130, image: '/items/2.jpg' },
  { name: 'Vanilla Milkshake', category: 'Milkshake', price: 120, image: '/items/5.jpg' },
  { name: 'Mango Milkshake', category: 'Milkshake', price: 130, image: '/items/6.jpg' },

  // SMOOTHIES
  { name: 'Mixed Berry Smoothie', category: 'Smoothie', price: 140, image: '/items/2.jpg' },
  { name: 'Mango Smoothie', category: 'Smoothie', price: 130, image: '/items/6.jpg' },
  { name: 'Banana Smoothie', category: 'Smoothie', price: 120, image: '/outdoor.jpg' },

  // MOCKTAIL
  { name: 'Blue Lagoon', category: 'Mocktail', price: 120, image: '/outdoor.jpg' },
  { name: 'Virgin Mojito', category: 'Mocktail', price: 100, image: '/outdoor.jpg' },
  { name: 'Fruit Punch', category: 'Mocktail', price: 100, image: '/outdoor.jpg' },
  { name: 'Lychee Cooler', category: 'Mocktail', price: 110, image: '/outdoor.jpg' },
  { name: 'Strawberry Lemonade', category: 'Mocktail', price: 120, image: '/items/2.jpg' },

  // JUICE
  { name: 'Orange Juice', category: 'Juice', price: 70, image: '/outdoor.jpg' },
  { name: 'Mixed Fruit Juice', category: 'Juice', price: 80, image: '/outdoor.jpg' },
  { name: 'Watermelon Juice', category: 'Juice', price: 70, image: '/outdoor.jpg' },

  // ICE CREAM
  { name: 'Vanilla Ice Cream', category: 'Ice Cream', price: 70, image: '/items/5.jpg' },
  { name: 'Chocolate Ice Cream', category: 'Ice Cream', price: 70, image: '/items/1.jpg' },
  { name: 'Strawberry Ice Cream', category: 'Ice Cream', price: 80, image: '/items/2.jpg' },
  { name: 'Mango Ice Cream', category: 'Ice Cream', price: 80, image: '/items/6.jpg' },
];

export const SERVICES = [
  { label: 'Dine-In', icon: '🍽️' },
  { label: 'Takeout', icon: '🥡' },
  { label: 'Delivery', icon: '🚚' },
  { label: 'Online Booking', icon: '📱' },
  { label: 'Curbside Pickup', icon: '🚗' },
  { label: 'Reservations', icon: '📅' },
];

export const REVIEWS = [
  {
    name: 'Saymoon Islam Shafin',
    rating: 5,
    text: 'Honestly, their waffle is better than WafleUp or Waffle time.',
    badge: 'Local Guide',
  },
  {
    name: 'Begum Nurjahan',
    rating: 5,
    text: 'Food: 5 / Service: 5. Everything was perfect!',
    badge: '',
  },
  {
    name: 'Zarif Khan',
    rating: 5,
    text: 'Loved the waffles, very crispy and delicious.',
    badge: 'Local Guide',
  },
];
