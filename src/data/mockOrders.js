export const mockOrders = [
  {
    id: 'LM-482901-44',
    userId: 'usr-demo',
    createdAt: '2026-05-06',
    status: 'Delivered',
    total: 407.52,
    items: [
      { productId: 'p-1003', name: 'AeroFit Smart Training Watch', price: 179, quantity: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80' },
      { productId: 'p-1008', name: 'Pulse Portable Speaker', price: 119, quantity: 1, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=300&q=80' },
    ],
    shipping: { name: 'Aarav Sharma', city: 'Mumbai', country: 'India' },
  },
  {
    id: 'LM-391155-28',
    userId: 'usr-demo',
    createdAt: '2026-05-16',
    status: 'Processing',
    total: 246.24,
    items: [
      { productId: 'p-1005', name: 'Ceramic Skincare Set', price: 96, quantity: 2, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=300&q=80' },
    ],
    shipping: { name: 'Aarav Sharma', city: 'Mumbai', country: 'India' },
  },
];
