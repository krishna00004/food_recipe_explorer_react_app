import { useEffect, useState } from 'react';

export default function SearchBar({ initialValue = '', onSearch, placeholder = 'Search recipes, e.g. chicken, pasta…' }) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => setValue(initialValue), [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2" role="search">
      <label htmlFor="recipe-search" className="sr-only">Search recipes</label>
      <input
        id="recipe-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 rounded-full border border-leaf-100 bg-white px-5 py-3 shadow-sm placeholder:text-ink/40 focus:border-leaf-500 focus:outline-none"
      />
      <button type="submit" className="btn-primary px-6">Search</button>
    </form>
  );
}
