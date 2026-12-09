export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-leaf-100 border-t-leaf-600" />
      <p className="text-sm text-ink/60">{label}</p>
    </div>
  );
}
