export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Customers</h2>
        <button className="btn btn-primary">New Customer</button>
      </div>
      <div className="card p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-md bg-white/5 p-3">
              <div className="font-medium">Alex Johnson</div>
              <div className="text-sm text-[var(--text-muted)]">alex.johnson{i}@company.com</div>
              <div className="mt-2 text-sm">Orders: {6 + i}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
