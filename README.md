# PantryPal: Food Recipe Explorer

A responsive recipe discovery app. Search real recipes, browse by category and cuisine, read full cooking instructions, and save favorites after signing in.

Recipe data comes from [TheMealDB](https://www.themealdb.com/api.php). Authentication is handled by [Clerk](https://clerk.com).

## Screenshots

_Add screenshots to a `screenshots/` folder and link them here:_

| Home | Categore | Explore Recipe | Favorite Recipe |
| --- | --- | --- | --- |
| ![Home](screenshots/home.png) | ![Categore](screenshots/categore.png) | ![Explore Recipe](screenshots/explore.png) | ![Favorite Recipe](screenshots/favorite.png) |

## Features

- **Home**: hero search, popular categories, featured recipes, recently discovered recipes
- **Explore**: search by name, filter by category and cuisine, loading, error and empty states
- **Recipe details**: image, category, cuisine, ingredients with measurements, full instructions, YouTube tutorial link
- **Authentication**: sign up, sign in, sign out, profile button, signed-in user info
- **Favorites**: save and remove recipes, stored in `localStorage` per signed-in user
- **Responsive**: mobile menu, and grids that adapt from phone to desktop

## Tech stack

- React 18 (functional components and hooks) with JavaScript (ES6+), no TypeScript
- Vite
- Tailwind CSS v3
- React Router DOM v6
- Clerk (`@clerk/clerk-react`)
- Fetch API

## Project structure

```
src/
├── components/
│   ├── CategoryCard.jsx
│   ├── ErrorMessage.jsx
│   ├── Footer.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   ├── RecipeCard.jsx
│   └── SearchBar.jsx
├── context/
│   └── FavoritesContext.jsx
├── pages/
│   ├── ExploreRecipes.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── RecipeDetails.jsx
│   ├── SignIn.jsx
│   └── SignUp.jsx
├── services/
│   └── recipeApi.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm
- A free Clerk account

### Install and run

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
cp .env.example .env      # Windows: copy .env.example .env
```

Add your Clerk key to `.env` (see below), then start the dev server:

```bash
npm run dev
```

Open http://localhost:5173.

### Other scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Configure Clerk

1. Go to https://dashboard.clerk.com and click **Create application**.
2. Pick the sign-in methods you want (email, Google, and so on) and create the app.
3. Open **API Keys** and copy the **Publishable key** (it starts with `pk_test_`).
4. Paste it into your `.env` file:

   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
   ```

5. Restart `npm run dev`. Vite reads environment variables only at startup.

**Security:** only the publishable key belongs in this project. Never add a Clerk secret key (`sk_...`) to frontend code. `.env` is listed in `.gitignore` so it is not committed.

If the key is missing, the app shows a setup message instead of a blank page.

## API endpoints used

Base URL: `https://www.themealdb.com/api/json/v1/1/`

| Purpose                | Endpoint                   |
| ---------------------- | -------------------------- |
| Search by name         | `search.php?s=chicken`     |
| Search by first letter | `search.php?f=a`           |
| Recipe details         | `lookup.php?i=52772`       |
| Random recipe          | `random.php`               |
| Categories             | `categories.php`           |
| List of cuisines       | `list.php?a=list`          |
| Filter by category     | `filter.php?c=Seafood`     |
| Filter by cuisine      | `filter.php?a=Indian`      |

All calls live in `src/services/recipeApi.js`. TheMealDB supports one filter per request, so category plus cuisine is combined in the app by matching recipe IDs from both lists.

## How favorites work

Favorites are saved in the browser's `localStorage` under the key `recipe-explorer:favorites:<clerkUserId>`, so each signed-in user has a separate list. They persist across reloads but not across browsers or devices. For cross-device sync, store them in a database behind an authenticated API.

## How to test each feature

1. **Home**: type a term in the hero search and submit. You should land on Explore with results. Click a category card to open Explore filtered by it.
2. **Explore**: search "chicken", then choose a category and a cuisine, alone and together. Search "zzzz" to see the empty message. Turn on Offline in browser DevTools and search to see the error with a **Try again** button.
3. **Recipe details**: open any card and check the image, category, cuisine, ingredients with measurements, instructions and the video link (when the recipe has one). **Back to recipes** returns to Explore.
4. **Authentication**: sign up, sign out from the profile menu, then sign in again. Your name and avatar appear in the navbar, and your profile appears on the Favorites page.
5. **Favorites**: while signed out, the heart sends you to sign-in. While signed in, save recipes from cards or the details page, open **Favorites**, remove one, then reload to confirm the rest persist. Sign in as a second user to confirm the lists are separate.
6. **Responsive layout**: use the browser's device toolbar at about 375px (hamburger menu, one column), 768px (two columns) and desktop (three to four columns).

## Deployment

1. Run `npm run build` and deploy the `dist/` folder to a static host such as Vercel or Netlify. Configure the host to serve `index.html` for all routes so React Router URLs work on refresh.
2. Add `VITE_CLERK_PUBLISHABLE_KEY` as an environment variable in the host's settings.
3. For production, use your Clerk production keys and add your deployed domain in the Clerk dashboard.

## Troubleshooting

- **"Clerk key missing" screen**: `.env` does not exist, or the variable name is wrong. It must be exactly `VITE_CLERK_PUBLISHABLE_KEY`. Restart the dev server after editing.
- **Recipes don't load**: check your internet connection and that https://www.themealdb.com is reachable. The app shows an error with a retry button.
- **Page not found on refresh after deploying**: configure your host to rewrite all routes to `index.html`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Food Recipe Explorer"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Credits

- Recipe data and images: [TheMealDB](https://www.themealdb.com)
- Authentication: [Clerk](https://clerk.com)
