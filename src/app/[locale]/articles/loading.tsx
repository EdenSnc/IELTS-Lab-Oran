export default function ArticlesLoading() {
  return (
    <div className="min-h-screen bg-paper px-6 pb-24 pt-32" aria-busy="true" aria-label="Loading guides">
      <div className="mx-auto max-w-5xl animate-pulse">
        <div className="h-4 w-32 rounded bg-rule/80" />
        <div className="mt-4 h-10 w-3/4 max-w-lg rounded-lg bg-rule/80" />
        <div className="mt-3 h-5 w-full max-w-2xl rounded bg-rule/60" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-rule bg-white p-6 shadow-soft"
            >
              <div className="h-3 w-24 rounded bg-rule/70" />
              <div className="mt-4 h-6 w-5/6 rounded bg-rule/80" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full rounded bg-rule/50" />
                <div className="h-4 w-4/5 rounded bg-rule/50" />
              </div>
              <div className="mt-6 h-4 w-28 rounded bg-rule/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
