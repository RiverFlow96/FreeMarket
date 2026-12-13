import { useState } from "react";
import { Camera, Headphones, Heart, Keyboard, LampDesk, Search, Speaker, Watch } from "lucide-react";

const catalog = [
  { name: "Studio 01", type: "Headphones", group: "Audio", price: 89, icon: Headphones, color: "bg-orange-100 text-orange-950", detail: "Over-ear headphones with soft ear pads and a detachable cable." },
  { name: "Frame Mini", type: "Camera", group: "Travel", price: 149, icon: Camera, color: "bg-sky-100 text-sky-950", detail: "A pocket camera with a fixed lens and wrist strap." },
  { name: "Arc Light", type: "Desk lamp", group: "Office", price: 42, icon: LampDesk, color: "bg-lime-100 text-lime-950", detail: "Adjustable reading light with three brightness settings." },
  { name: "Tempo", type: "Watch", group: "Travel", price: 65, icon: Watch, color: "bg-rose-100 text-rose-950", detail: "An analog watch with a woven strap and a matte dial." },
  { name: "Type 75", type: "Keyboard", group: "Office", price: 115, icon: Keyboard, color: "bg-violet-100 text-violet-950", detail: "Compact mechanical keyboard with quiet switches and USB-C." },
  { name: "Echo Pocket", type: "Speaker", group: "Audio", price: 39, icon: Speaker, color: "bg-amber-100 text-amber-950", detail: "Portable speaker with Bluetooth and an integrated carry loop." },
];

export default function DemoCatalog() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [sort, setSort] = useState("featured");
  const [saved, setSaved] = useState<string[]>([]);

  const results = catalog.filter(item =>
    (group === "All" || group === item.group || (group === "Saved" && saved.includes(item.name))) &&
    [item.name, item.type, item.group].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  if (sort !== "featured") results.sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);

  return (
    <section lang="en" className="mx-auto max-w-6xl px-4 py-8 text-foreground sm:py-12">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">FreeMarket / Interactive demo</p>
      <h2 className="mt-2 font-heading text-3xl font-bold sm:text-5xl">Sample catalog</h2>
      <p className="mt-3 text-muted-foreground">Fictional products and prices in USD. Saved items reset on reload. No purchases.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 flex-1 basis-60 items-center gap-3 rounded-xl border bg-card px-4 focus-within:ring-2">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search sample products" placeholder="Search products" className="min-w-0 flex-1 py-3 outline-none" />
        </label>
        <select aria-label="Sort products" className="rounded-xl border bg-card px-4 py-3" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="my-5 flex flex-wrap items-center gap-2">
        {["All", "Audio", "Travel", "Office", "Saved"].map(label =>
          <button key={label} aria-pressed={group === label} onClick={() => setGroup(label)}
            className="rounded-full border px-4 py-2 text-sm font-medium aria-pressed:bg-foreground aria-pressed:text-background">
            {label}{label === "Saved" && ' (' + saved.length + ')'}
          </button>)}
        <span className="ml-auto text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "item" : "items"}</span>
      </div>
      {!results.length && <div className="py-10 text-center">
        <p>{group === "Saved" && !saved.length ? "Use the heart on a product to save it here." : "No matching items."}</p>
        <button className="mt-3 underline" onClick={() => { setGroup("All"); setQuery(""); }}>Show all products</button>
      </div>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map(({ name, type, group, price, icon: Icon, color, detail }) => {
          const selected = saved.includes(name);
          return (
            <article key={name} className="overflow-hidden rounded-2xl border bg-card text-card-foreground">
              <div className={'relative grid h-44 place-items-center ' + color}>
                <span className="absolute top-4 left-4 text-xs font-semibold uppercase tracking-widest">{group}</span>
                <Icon size={94} strokeWidth={1.25} aria-hidden="true" />
                <button aria-label={'Save ' + name} aria-pressed={selected}
                  onClick={() => setSaved(selected ? saved.filter(id => id !== name) : [...saved, name])}
                  className="absolute right-3 top-3 rounded-full bg-white p-3 text-slate-800 aria-pressed:text-rose-600">
                  <Heart size={18} fill={selected ? "currentColor" : "none"} />
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">{name}</h3><strong>${price}</strong>
                </div>
                <p className="text-muted-foreground">{type}</p>
                <details className="mt-4 border-t pt-3 text-sm">
                  <summary className="cursor-pointer font-semibold">Product details</summary>
                  <p className="mt-2">{detail}</p>
                </details>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
