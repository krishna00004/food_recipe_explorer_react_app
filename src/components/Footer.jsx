export default function Footer() {
  return (
    <footer className="border-t border-leaf-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-ink/60">
        Recipe data from{' '}
        <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="font-semibold text-leaf-700 underline">
          TheMealDB
        </a>
        . Built with React, Vite, Tailwind CSS and Clerk.
      </div>
    </footer>
  );
}
