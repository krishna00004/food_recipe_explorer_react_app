import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function RecipeCard({ meal }) {
  const { isSignedIn } = useUser();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const saved = isSignedIn && isFavorite(meal.idMeal);

  const handleHeart = () => {
    if (!isSignedIn) return navigate('/sign-in');
    toggleFavorite(meal);
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/recipe/${meal.idMeal}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-leaf-50">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <h3 className="line-clamp-2 text-lg font-bold leading-snug">{meal.strMeal}</h3>
          {(meal.strCategory || meal.strArea) && (
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
              {meal.strCategory && <span className="rounded-full bg-leaf-50 px-2.5 py-1 text-leaf-700">{meal.strCategory}</span>}
              {meal.strArea && <span className="rounded-full bg-saffron-100 px-2.5 py-1 text-ink/80">{meal.strArea}</span>}
            </div>
          )}
        </div>
      </Link>
      <button
        onClick={handleHeart}
        aria-label={saved ? `Remove ${meal.strMeal} from favorites` : `Save ${meal.strMeal} to favorites`}
        aria-pressed={saved}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow transition hover:bg-white"
      >
        <svg viewBox="0 0 24 24" className={`h-5 w-5 ${saved ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-ink'}`} strokeWidth="2">
          <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" strokeLinejoin="round" />
        </svg>
      </button>
    </article>
  );
}
