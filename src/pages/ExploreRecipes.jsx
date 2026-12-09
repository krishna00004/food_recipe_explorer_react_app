import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import {
  filterByArea,
  filterByCategory,
  getAreas,
  getCategories,
  getDefaultMeals,
  searchMeals,
} from '../services/recipeApi.js';

export default function ExploreRecipes() {
  // Filters live in the URL so results can be shared and the back button works.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const area = params.get('area') || '';

  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    Promise.all([getCategories(), getAreas()])
      .then(([cats, ars]) => {
        setCategories(cats);
        setAreas(ars);
      })
      .catch(() => { /* filters are optional; recipe errors are shown below */ });
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    async function load() {
      let list;
      if (q) {
        list = await searchMeals(q);
        if (category) list = list.filter((m) => m.strCategory === category);
        if (area) list = list.filter((m) => m.strArea === area);
      } else if (category && area) {
        const [byCat, byArea] = await Promise.all([filterByCategory(category), filterByArea(area)]);
        const ids = new Set(byArea.map((m) => m.idMeal));
        list = byCat.filter((m) => ids.has(m.idMeal));
      } else if (category) {
        list = await filterByCategory(category);
      } else if (area) {
        list = await filterByArea(area);
      } else {
        list = await getDefaultMeals();
      }
      // Filter endpoints don't return category/area, so fill them from the active filter.
      return list.map((m) => ({
        ...m,
        strCategory: m.strCategory || category || undefined,
        strArea: m.strArea || area || undefined,
      }));
    }

    load()
      .then((list) => !cancelled && setMeals(list))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, [q, category, area, attempt]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const hasFilters = q || category || area;
  const selectClass =
    'w-full rounded-full border border-leaf-100 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-leaf-500 focus:outline-none';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Explore recipes</h1>

      <div className="mt-6 space-y-3">
        <SearchBar initialValue={q} onSearch={(value) => updateParam('q', value)} />
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="category" className="sr-only">Category</label>
            <select id="category" value={category} onChange={(e) => updateParam('category', e.target.value)} className={selectClass}>
              <option value="">All categories</option>
              {categories.map((c) => <option key={c.idCategory} value={c.strCategory}>{c.strCategory}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="area" className="sr-only">Cuisine</label>
            <select id="area" value={area} onChange={(e) => updateParam('area', e.target.value)} className={selectClass}>
              <option value="">All cuisines</option>
              {areas.map((a) => <option key={a.strArea} value={a.strArea}>{a.strArea}</option>)}
            </select>
          </div>
          <button onClick={() => setParams({})} disabled={!hasFilters} className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40">
            Clear filters
          </button>
        </div>
      </div>

      <div className="mt-8">
        {loading && <Loader label="Finding recipes…" />}
        {!loading && error && <ErrorMessage message={error} onRetry={() => setAttempt((a) => a + 1)} />}
        {!loading && !error && meals.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5">
            <h2 className="text-xl font-bold">No recipes found</h2>
            <p className="mt-2 text-ink/70">Try a different search term, or clear a filter.</p>
            <button onClick={() => setParams({})} className="btn-primary mt-5">Show all recipes</button>
          </div>
        )}
        {!loading && !error && meals.length > 0 && (
          <>
            <p className="mb-4 text-sm text-ink/60">{meals.length} recipe{meals.length === 1 ? '' : 's'}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {meals.map((m) => <RecipeCard key={m.idMeal} meal={m} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
