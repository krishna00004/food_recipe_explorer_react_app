// All TheMealDB calls live here.
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1/';

async function request(endpoint) {
  let res;
  try {
    res = await fetch(BASE_URL + endpoint);
  } catch {
    throw new Error('Could not reach the recipe service. Check your internet connection.');
  }
  if (!res.ok) throw new Error(`The recipe service returned an error (${res.status}). Please try again.`);
  try {
    return await res.json();
  } catch {
    throw new Error('The recipe service sent an unreadable response. Please try again.');
  }
}

// TheMealDB returns { meals: null } when nothing matches.
const toList = (data, key = 'meals') => (Array.isArray(data?.[key]) ? data[key] : []);

export async function searchMeals(query) {
  return toList(await request(`search.php?s=${encodeURIComponent(query)}`));
}

export async function searchMealsByLetter(letter) {
  return toList(await request(`search.php?f=${encodeURIComponent(letter)}`));
}

export async function getMealById(id) {
  const meals = toList(await request(`lookup.php?i=${encodeURIComponent(id)}`));
  return meals[0] || null;
}

export async function getRandomMeal() {
  const meals = toList(await request('random.php'));
  return meals[0] || null;
}

export async function getCategories() {
  return toList(await request('categories.php'), 'categories');
}

export async function getAreas() {
  return toList(await request('list.php?a=list'));
}

export async function filterByCategory(category) {
  return toList(await request(`filter.php?c=${encodeURIComponent(category)}`));
}

export async function filterByArea(area) {
  return toList(await request(`filter.php?a=${encodeURIComponent(area)}`));
}

// Several random recipes, without duplicates.
export async function getRandomMeals(count = 4) {
  const results = await Promise.all(Array.from({ length: count }, () => getRandomMeal()));
  const seen = new Set();
  return results.filter((m) => m && !seen.has(m.idMeal) && seen.add(m.idMeal));
}

// Default browse list for the Explore page: a mix of letters.
export async function getDefaultMeals() {
  const lists = await Promise.all(['a', 'b', 'c', 's'].map(searchMealsByLetter));
  return lists.flat();
}

// Turn strIngredient1..20 / strMeasure1..20 into a clean list.
export function getIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) items.push({ name, measure: measure || '' });
  }
  return items;
}
