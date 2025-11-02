export default function InventoryPage() {
  const items = Array.from({ length: 8 }).map((_, i) => ({
    sku: `SKU-${1000 + i}`,
    name: ["Headphones", "Keyboard", "Smartwatch", "Phone Case", "USB-C Cable", "Laptop Stand", "Webcam", "Charger"][i],
    stock: 20 + i * 3,
    price: (19 + i * 7).toFixed(2),
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Inventory</h2>
        <div className="flex gap-2">
          <button className="btn btn-ghost">Export</button>
          <button className="btn btn-primary">Add Item</button>
        </div>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5 text-[var(--text-muted)]">
            <tr>
              <th className="text-left font-medium px-4 py-3">SKU</th>
              <th className="text-left font-medium px-4 py-3">Name</th>
              <th className="text-left font-medium px-4 py-3">Stock</th>
              <th className="text-left font-medium px-4 py-3">Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, idx) => (
              <tr key={it.sku} className={idx % 2 ? "bg-white/0" : "bg-white/5"}>
                <td className="px-4 py-3">{it.sku}</td>
                <td className="px-4 py-3">{it.name}</td>
                <td className="px-4 py-3">{it.stock}</td>
                <td className="px-4 py-3">${it.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
