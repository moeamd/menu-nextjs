import { MenuItem } from "@/types";
import MenuCard from "./MenuCard";

// Added onAdd to the interface here
interface MenuListProps {
  items: MenuItem[];
  onAdd: (item: MenuItem) => void; 
}

export default function MenuList({ items, onAdd }: MenuListProps) {
  if (items.length === 0) {
    return (
      <div className="w-full py-32 text-center">
        <div className="text-6xl mb-6">🔍</div>
        <h3 className="text-xl font-bold text-slate-800">لا توجد نتائج</h3>
        <p className="text-slate-400">جرب البحث عن كلمة أخرى أو تغيير التصنيف</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} onAdd={onAdd} />
      ))}
    </div>
  );
}