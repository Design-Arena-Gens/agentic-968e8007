export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Sales</h2>
        <div className="flex gap-2">
          <button className="btn btn-ghost">Filters</button>
          <button className="btn btn-primary">New Order</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="card p-4">
          <div className="text-xs text-[var(--text-muted)]">Today</div>
          <div className="mt-2 text-2xl font-semibold">$4,320</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-[var(--text-muted)]">This Week</div>
          <div className="mt-2 text-2xl font-semibold">$28,910</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-[var(--text-muted)]">This Month</div>
          <div className="mt-2 text-2xl font-semibold">$128,940</div>
        </div>
      </div>
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm text-[var(--text-muted)]">Recent Orders</h3>
          <button className="btn btn-ghost">View all</button>
        </div>
        <div className="mt-3 grid gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between bg-white/5 rounded-md px-3 py-2">
              <div className="text-sm">ORDER-{String(32450 + i)}</div>
              <div className="text-sm text-[var(--text-muted)]">$ {(120 + i * 13).toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
