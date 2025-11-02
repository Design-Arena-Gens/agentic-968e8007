export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-base font-semibold">Settings</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-4">
          <h3 className="text-sm text-[var(--text-muted)]">Store</h3>
          <div className="mt-3 grid gap-3">
            <label className="grid gap-1 text-sm">
              <span>Name</span>
              <input className="rounded-md bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500" placeholder="Acme Inc." />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Timezone</span>
              <select className="rounded-md bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500">
                <option>UTC</option>
                <option>America/Los_Angeles</option>
                <option>America/New_York</option>
              </select>
            </label>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-sm text-[var(--text-muted)]">POS</h3>
          <div className="mt-3 grid gap-3">
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" defaultChecked className="accent-brand-500" />
              Enable barcode scanner
            </label>
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-brand-500" />
              Require PIN for refunds
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
