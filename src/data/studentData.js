
const categories = [
  { name: 'Party Wear', description: 'Dresses and outfits for parties, dinners and celebrations' },
  { name: 'Outerwear', description: 'Coats, jackets and layers' },
  { name: 'Everyday', description: 'Comfortable pieces for daily wear' },
  { name: 'Traditional Wear', description: 'Traditional and festive outfits' },
];

const clothes = [
  {
    title: 'Linen Wrap Dress',
    description: 'An effortless linen-blend wrap dress with a softly structured silhouette. Made for dinners, celebrations and warm afternoons.',
    category: 'Party Wear', gender: 'women', size: 'M', item_condition: 'Excellent',
    rent_price: 38, buy_price: 112, stock: 3, image_url: '/images/linen-wrap-dress.jpg',
  },
  {
    title: 'Classic Wool Coat',
    description: 'Warm, clean belted wool coat in a sand tone. A timeless outer layer for cold evenings.',
    category: 'Outerwear', gender: 'women', size: 'M', item_condition: 'Excellent',
    rent_price: 45, buy_price: 148, stock: 2, image_url: '/images/classic-wool-coat.jpg',
  },
  {
    title: 'Textured Cardigan',
    description: 'Soft knitted cardigan with button front. Easy layering for everyday outfits.',
    category: 'Everyday', gender: 'women', size: 'M', item_condition: 'Excellent',
    rent_price: 24, buy_price: 72, stock: 4, image_url: '/images/textured-cardigan.jpg',
  },
  {
    title: 'Sand Utility Jacket',
    description: 'Lightweight utility jacket with a relaxed fit for casual wear.',
    category: 'Everyday', gender: 'women', size: 'L', item_condition: 'Good',
    rent_price: 29, buy_price: 88, stock: 2, image_url: '/images/sand-utility-jacket.jpg',
  },
  {
    title: 'Relaxed Tailored Set',
    description: 'Two-piece relaxed tailored set for festive and traditional occasions.',
    category: 'Traditional Wear', gender: 'men', size: 'M', item_condition: 'Excellent',
    rent_price: 40, buy_price: 138, stock: 2, image_url: '/images/relaxed-tailored-set.jpg',
  },
  {
    title: 'Midnight Slip Dress',
    description: 'Satin slip dress in midnight black for evening events.',
    category: 'Party Wear', gender: 'women', size: 'S', item_condition: 'Good',
    rent_price: 35, buy_price: 99, stock: 1, image_url: '/images/midnight-slip-dress.jpg',
  },
];

export { categories, clothes };
