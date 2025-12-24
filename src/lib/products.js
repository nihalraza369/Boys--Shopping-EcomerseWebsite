// Centralized product mock data used by Category and Product pages
export const baseMockProducts = {
  'shalwar-kameez': [
    { id: 'sk1', name: 'Classic Black Shalwar Kameez', price: 45.00, Image: "https://i.pinimg.com/736x/77/ea/8c/77ea8cbc64fd70a1cd94d9863b45e061.jpg", rating: 4.5, reviews: 120, tag: 'Best Seller', category: 'shalwar-kameez', sizes: ['S','M','L','XL'], colors: ['Black','Navy','White']},
    { id: 'sk2', name: 'Embroidered Brown Kurta Set', price: 65.00, Image: "https://i.pinimg.com/736x/6f/b9/b8/6fb9b88ee53c7df64b0ce1bd0f37e9a5.jpg", rating: 4.8, reviews: 95, category: 'shalwar-kameez', sizes: ['S','M','L'], colors: ['Brown','Tan']},
    { id: 'sk3', name: 'Festive Light Blue Set', price: 75.00, Image: "https://i.pinimg.com/736x/dd/80/20/dd8020b690831d782317606522b6e481.jpg", rating: 4.6, reviews: 70, category: 'shalwar-kameez' },
    { id: 'sk4', name: 'Casual Green Kurta', price: 35.00, Image: "https://akm-img-a-in.tosshub.com/indiatoday/images/photo_gallery/202304/183786143_457807541985784_1069565146975699327_n.jpg", rating: 4.3, reviews: 150, category: 'shalwar-kameez' },
  ],
  'pant-shirts': [
    { id: 'ps1', name: 'Checkered Pant Shirt Set', price: 50.00, Image: "https://i.pinimg.com/736x/80/a3/41/80a34132c11d214272d962866d036586.jpg", rating: 4.7, reviews: 110, category: 'pant-shirts', sizes: ['2Y','4Y','6Y','8Y'], colors: ['Blue Check','Red Check'] },
    { id: 'ps2', name: 'Denim Shirt with Khaki Pants', price: 55.00, Image: "https://i.pinimg.com/736x/58/3b/bf/583bbf9a994b572a74cddb51bd45b818.jpg", rating: 4.4, reviews: 80, category: 'pant-shirts' },
    { id: 'ps3', name: 'Linen Shirt and Pant Combo', price: 60.00, Image: "https://i.pinimg.com/736x/6f/f6/10/6ff610074ef18e0d9b1a91dd8d564c50.jpg", rating: 4.9, reviews: 60, category: 'pant-shirts' },
    { id: 'ps4', name: 'Striped Shirt with Navy Pants', price: 48.00, Image: "https://i.pinimg.com/736x/22/76/b0/2276b0b58b5908764f4ed70317fbe6df.jpg", rating: 4.2, reviews: 130, category: 'pant-shirts' },
  ],
  'shirt-trousers': [
    { id: 'st1', name: 'Formal White Shirt & Trousers', price: 70.00, Image: "https://i.pinimg.com/736x/68/fa/0b/68fa0b1a8327163d5d35f797a395d7b8.jpg", rating: 4.6, reviews: 90, category: 'shirt-trousers' },
    { id: 'st2', name: 'Beige Chinos with Pink Shirt', price: 62.00, Image: "https://i.pinimg.com/736x/82/61/16/826116ebd135c9b7a2c549b6660b66ea.jpg", rating: 4.5, reviews: 100, category: 'shirt-trousers' },
  ],
  'new-arrivals': [
    { id: 'na1', name: 'Summer Print T-Shirt', price: 25.00, Image: "https://i.pinimg.com/736x/db/0a/47/db0a47df64754fd94c035fcbbcca8b6c.jpg", rating: 4.8, reviews: 200, category: 'new-arrivals' },
  ],
  'sale': [
    { id: 'sale1', name: 'Previous Season Kurta', price: 22.50, originalPrice: 45.00, Image: "https://i.pinimg.com/736x/dd/80/20/dd8020b690831d782317606522b6e481.jpg", rating: 4.2, reviews: 90, category: 'sale' },
    { id: 'sale2', name: 'Casual T-Shirt', price: 17.50, originalPrice: 25.00, Image: "https://i.pinimg.com/736x/7d/d9/09/7dd909868a8a4f7428fdee5548c20e09.jpg", rating: 4.0, reviews: 110, category: 'sale' },
  ]
};

export const allProducts = Object.values(baseMockProducts).flat();

export function getProductById(id) {
  return allProducts.find(p => p.id === id);
}

export default baseMockProducts;
