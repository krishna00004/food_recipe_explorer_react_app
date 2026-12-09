import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/recipes?category=${encodeURIComponent(category.strCategory)}`}
      className="flex flex-col items-center rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <img src={category.strCategoryThumb} alt="" loading="lazy" className="h-20 w-20 object-contain" />
      <span className="mt-2 font-semibold">{category.strCategory}</span>
    </Link>
  );
}
