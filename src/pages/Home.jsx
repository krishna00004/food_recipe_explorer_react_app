import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { getCategories, getRandomMeals, searchMealsByLetter } from '../services/recipeApi.js';

export default function Home() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    const letter = 'abcdefghijklmnopqrstuvwy'[Math.floor(Math.random() * 24)];

    Promise.all([getCategories(), getRandomMeals(4), searchMealsByLetter(letter)])
      .then(([cats, rand, byLetter]) => {
        if (cancelled) return;
        setCategories(cats.slice(0, 8));
        setFeatured(rand);
        setRecent(byLetter.slice(0, 4));
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, [attempt]);

  const handleSearch = (q) => navigate(q ? `/recipes?q=${encodeURIComponent(q)}` : '/recipes');
  const hero = featured[0];

  return (
    <>
      <section className="bg-leaf-700 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              What are we cooking tonight?
            </h1>
            <p className="mt-4 max-w-md text-lg text-leaf-100">
              Search thousands of real recipes, browse by cuisine, and save the ones worth making again.
            </p>
            <div className="mt-7 max-w-lg">
              <SearchBar onSearch={handleSearch} />
            </div>
            <Link to="/recipes" className="mt-5 inline-flex rounded-full bg-saffron-400 px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-saffron-500">
              Explore recipes
            </Link>
          </div>

          <div className="hidden md:block">
            {hero ? (
              <Link to={`/recipe/${hero.idMeal}`} className="relative block overflow-hidden rounded-3xl shadow-xl">
                <img src={hero.strMealThumb} alt={hero.strMeal} className="aspect-square w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <p className="text-sm text-white/80">Today's pick</p>
                  <p className="font-display text-xl font-bold">{hero.strMeal}</p>
                </div>
              </Link>
            ) : (
              <div className="aspect-square rounded-3xl bg-leaf-600" />
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12">
        {loading && <Loader label="Fetching recipes…" />}
        {error && <ErrorMessage message={error} onRetry={() => setAttempt((a) => a + 1)} />}

        {!loading && !error && (
          <>
            <section>
              <div className="mb-5 flex items-end justify-between">
                <h2 className="text-2xl font-bold">Popular categories</h2>
                <Link to="/recipes" className="text-sm font-semibold text-leaf-700 hover:underline">See all recipes</Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {categories.map((c) => <CategoryCard key={c.idCategory} category={c} />)}
              </div>
            </section>

            <section>
              <h2 className="mb-5 text-2xl font-bold">Featured recipes</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((m) => <RecipeCard key={m.idMeal} meal={m} />)}
              </div>
            </section>

            <section>
              <h2 className="mb-5 text-2xl font-bold">Recently discovered</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {recent.map((m) => <RecipeCard key={m.idMeal} meal={m} />)}
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}
