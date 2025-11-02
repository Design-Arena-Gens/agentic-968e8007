export default function Page() {
  const stats = [
    { label: "Revenue (MTD)", value: "$128,940", delta: "+8.4%" },
    { label: "Orders", value: "2,341", delta: "+3.2%" },
    { label: "Avg. Order Value", value: "$55.06", delta: "+1.1%" },
    { label: "Customers", value: "18,204", delta: "+0.9%" },
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-4">
            <div className="text-xs text-[var(--text-muted)]">{s.label}</div>
            <div className="mt-2 flex items-baseline gap-2">
              <div className="text-2xl font-semibold">{s.value}</div>
              <div className="text-xs text-emerald-400">{s.delta}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:gap-6 grid-cols-1 lg:grid-cols-3">
        <div className="card p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-[var(--text-muted)]">Sales Overview</h2>
            <div className="text-xs text-[var(--text-muted)]">Last 30 days</div>
          </div>
          <div className="mt-4 h-56 rounded-md bg-white/5" />
        </div>
        <div className="card p-4">
          <h2 className="text-sm text-[var(--text-muted)]">Top Products</h2>
          <div className="mt-3 space-y-3">
            {["Wireless Headphones", "Smartwatch", "Keyboard", "Mouse"].map((p, i) => (
              <div className="flex items-center justify-between" key={p}>
                <span className="text-sm">{p}</span>
                <span className="text-sm text-[var(--text-muted)]">${(2200 - i * 240).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
