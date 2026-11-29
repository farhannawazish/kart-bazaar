export const initialProducts = [
  {
    id: 'p-1001',
    name: 'Wireless Earbuds',
    category: 'Electronics',
    price: 1299,
    stock: 18,
    rating: 4.8,
    description: 'Clear, balanced sound and all-day comfort in a compact, easy-to-carry design.',
    imageUrl:
      'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1002',
    name: 'Everyday Phone Stand',
    category: 'Accessories',
    price: 349,
    stock: 32,
    rating: 4.6,
    description: 'A sturdy adjustable stand that keeps your phone at a comfortable viewing angle.',
    imageUrl:
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1003',
    name: 'USB-C Hub 7-in-1',
    category: 'Electronics',
    price: 899,
    stock: 3,
    rating: 4.7,
    description: 'Connect your everyday devices with seven useful ports in one compact hub.',
    imageUrl:
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1004',
    name: 'Laptop Sleeve',
    category: 'Accessories',
    price: 599,
    stock: 12,
    rating: 4.5,
    description: 'A soft, protective sleeve for carrying your laptop wherever the day takes you.',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1005',
    name: 'Desk Lamp',
    category: 'Home',
    price: 1499,
    stock: 9,
    rating: 4.9,
    description: 'Warm, focused light and a minimal silhouette for your desk or bedside table.',
    imageUrl:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1006',
    name: 'Travel Tumbler',
    category: 'Home',
    price: 749,
    stock: 24,
    rating: 4.6,
    description: 'Keep your favourite drink close in this reusable, spill-resistant tumbler.',
    imageUrl:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1007',
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 649,
    stock: 2,
    rating: 4.4,
    description: 'A comfortable, responsive wireless mouse for a tidy and productive workspace.',
    imageUrl:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p-1008',
    name: 'Canvas Tote Bag',
    category: 'Lifestyle',
    price: 499,
    stock: 15,
    rating: 4.7,
    description: 'A versatile everyday tote made for errands, books, and little adventures.',
    imageUrl:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85',
  },
];

export const initialOrders = [
  {
    id: '1084',
    customer: 'Priya Sharma',
    items: 'Wireless Earbuds',
    amount: 1299,
    status: 'Pending',
    date: '22 Mar 2026',
  },
  {
    id: '1083',
    customer: 'Rahul Verma',
    items: 'Phone Stand',
    amount: 349,
    status: 'Shipped',
    date: '21 Mar 2026',
  },
  {
    id: '1082',
    customer: 'Ananya Singh',
    items: 'USB-C Hub',
    amount: 899,
    status: 'Delivered',
    date: '20 Mar 2026',
  },
  {
    id: '1081',
    customer: 'Vikram Nair',
    items: 'Laptop Sleeve',
    amount: 599,
    status: 'Shipped',
    date: '19 Mar 2026',
  },
];

export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}
