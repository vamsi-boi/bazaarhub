import { Link } from 'react-router-dom';

const CATEGORY_ICONS = {
  beauty: '💄', fragrances: '🌸', furniture: '🪑', groceries: '🛒', 'home-decoration': '🏠',
  'kitchen-accessories': '🍳', laptops: '💻', 'mens-shirts': '👔', 'mens-shoes': '👞',
  'mens-watches': '⌚', 'mobile-accessories': '📱', motorcycle: '🏍️', 'skin-care': '✨',
  smartphones: '📱', 'sports-accessories': '⚽', sunglasses: '🕶️', tablets: '📱',
  tops: '👕', vehicle: '🚗', 'womens-bags': '👜', 'womens-dresses': '👗',
  'womens-jewellery': '💍', 'womens-shoes': '👠', 'womens-watches': '⌚',
};

export default function CategoryCard({ category }) {
  const icon = CATEGORY_ICONS[category.slug] || '📦';
  return (
    <Link to={`/products?category=${category.slug}`}
      className="flex flex-col items-center gap-2 p-4 min-w-[100px] bg-white rounded-2xl shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-100 hover:border-teal-200 group">
      <span className="text-3xl group-hover:animate-bounce-in">{icon}</span>
      <span className="text-xs font-semibold text-slate-700 text-center whitespace-nowrap">{category.name}</span>
    </Link>
  );
}

export { CATEGORY_ICONS };
