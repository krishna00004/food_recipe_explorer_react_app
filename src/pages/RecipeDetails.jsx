import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { getIngredients, getMealById } from '../services/recipeApi.js';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSignedIn } = useUser();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    getMealById(id)
      .then((m) => !cancelled && setMeal(m))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [id, attempt]);

  const backLink = (
    <Link to="/recipes" className="btn-secondary mb-6">Back to recipes</Link>
  );

  if (loading) return <Loader label="Loading recipe…" />;

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        {backLink}
        <ErrorMessage message={error} onRetry={() => setAttempt((a) => a + 1)} />
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <h1 className="text-2xl font-bold">Recipe not found</h1>
        <p className="mt-2 text-ink/70">We couldn't find a recipe with that ID.</p>
        <Link to="/recipes" className="btn-primary mt-5">Browse recipes</Link>
      </div>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = (meal.strInstructions || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const saved = isSignedIn && isFavorite(meal.idMeal);
  const handleSave = () => (isSignedIn ? toggleFavorite(meal) : navigate('/sign-in'));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {backLink}

      <div className="grid gap-8 md:grid-cols-2">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded-3xl object-cover shadow-md" />
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{meal.strMeal}</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
            {meal.strCategory && <span className="rounded-full bg-leaf-100 px-3 py-1 text-leaf-700">{meal.strCategory}</span>}
            {meal.strArea && <span className="rounded-full bg-saffron-100 px-3 py-1">{meal.strArea} cuisine</span>}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={handleSave} className={saved ? 'btn-secondary' : 'btn-primary'}>
              {saved ? 'Remove from favorites' : isSignedIn ? 'Save to favorites' : 'Sign in to save'}
            </button>
            {meal.strYoutube && (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="btn-secondary">
                Watch video tutorial
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:col-span-1">
          <h2 className="text-xl font-bold">Ingredients</h2>
          <ul className="mt-4 divide-y divide-leaf-100">
            {ingredients.map((ing, i) => (
              <li key={`${ing.name}-${i}`} className="flex justify-between gap-3 py-2 text-sm">
                <span>{ing.name}</span>
                <span className="text-right font-semibold text-ink/70">{ing.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="md:col-span-2">
          <h2 className="text-xl font-bold">Instructions</h2>
          <div className="mt-4 max-w-prose space-y-4 leading-relaxed">
            {steps.map((step, i) => <p key={i}>{step}</p>)}
          </div>
        </section>
      </div>
    </div>
  );
}
