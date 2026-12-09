import { Link } from 'react-router-dom';
import { RedirectToSignIn, SignedIn, SignedOut, useUser } from '@clerk/clerk-react';
import RecipeCard from '../components/RecipeCard.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

function FavoritesList() {
  const { user } = useUser();
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
        <img src={user.imageUrl} alt="" className="h-14 w-14 rounded-full" />
        <div>
          <p className="font-display text-lg font-bold">{user.fullName || user.username || 'Your profile'}</p>
          <p className="text-sm text-ink/60">{user.primaryEmailAddress?.emailAddress}</p>
        </div>
      </div>

      <h1 className="text-3xl font-extrabold">Your favorites</h1>

      {favorites.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5">
          <h2 className="text-xl font-bold">No favorites yet</h2>
          <p className="mt-2 text-ink/70">Tap the heart on any recipe to save it here.</p>
          <Link to="/recipes" className="btn-primary mt-5">Explore recipes</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((meal) => (
            <div key={meal.idMeal} className="flex flex-col gap-2">
              <RecipeCard meal={meal} />
              <button onClick={() => removeFavorite(meal.idMeal)} className="text-sm font-semibold text-red-600 hover:underline">
                Remove from favorites
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Favorites() {
  return (
    <>
      <SignedIn><FavoritesList /></SignedIn>
      <SignedOut><RedirectToSignIn /></SignedOut>
    </>
  );
}
