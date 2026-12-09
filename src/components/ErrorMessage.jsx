export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center" role="alert">
      <h3 className="text-lg font-bold text-red-800">Something went wrong</h3>
      <p className="mt-1 text-sm text-red-700">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary mt-4">Try again</button>
      )}
    </div>
  );
}
