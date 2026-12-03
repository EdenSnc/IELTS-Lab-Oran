export default function AccountLoading() {
  return (
    <div className="min-h-screen bg-paper px-6 pb-24 pt-32" aria-busy="true" aria-label="Loading account">
      <div className="mx-auto max-w-4xl animate-pulse space-y-6">
        <div className="h-4 w-28 rounded bg-rule/80" />
        <div className="h-10 w-64 rounded-lg bg-rule/80" />

        <div className="rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8">
          <div className="h-3 w-20 rounded bg-rule/70" />
          <div className="mt-3 h-7 w-44 rounded bg-rule/80" />
          <div className="mt-5 space-y-3">
            <div className="h-16 w-full rounded-xl bg-paper" />
            <div className="h-16 w-full rounded-xl bg-paper" />
          </div>
        </div>

        <div className="rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8">
          <div className="h-3 w-20 rounded bg-rule/70" />
          <div className="mt-3 h-7 w-48 rounded bg-rule/80" />
          <div className="mt-5 h-24 w-full rounded-xl bg-paper" />
        </div>
      </div>
    </div>
  );
}
