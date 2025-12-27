import { Category } from "@/types";

interface Props {
  active: Category;
  onFilter: (cat: Category) => void;
}

export default function CategoryBar({ active, onFilter }: Props) {
  const categories: Category[] = ["all", "breakfast", "lunch", "dinner", "drinks"];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onFilter(cat)}
          className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap border ${
            active === cat
              ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200"
              : "bg-white text-slate-500 border-slate-100 hover:border-slate-300"
          }`}
        >
          {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
}