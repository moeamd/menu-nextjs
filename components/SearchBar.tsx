import { Search } from "lucide-react"; // Optional: install lucide-react or use an SVG

export default function SearchBar({ onSearch }: { onSearch: (term: string) => void }) {
  return (
    <div className="relative w-full md:max-w-xs">
      <input
        type="text"
        onChange={(e) => onSearch(e.target.value)}
        placeholder="ابحث عن طبق..."
        className="w-full bg-slate-100/50 border border-slate-200 rounded-2xl py-3 px-12 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-none transition-all text-right"
      />
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-slate-400" />
      </div>
    </div>
  );
}