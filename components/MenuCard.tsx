import { MenuItem } from "@/types";
import Image from "next/image";

// Added onAdd to the interface to handle the button click
interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  return (
    <div className="fade-in group flex flex-col bg-white rounded-[2.5rem] border border-slate-100 p-4 hover:shadow-2xl transition-all duration-500">
      {/* Image Container */}
      <div className="relative h-60 w-full rounded-[2rem] overflow-hidden bg-slate-50">
        <Image 
          src={item.thumbnail} 
          alt={item.title} 
          fill 
          sizes="(max-w-768px) 100vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          priority={false}
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-1 rounded-full shadow-lg z-10">
          <span className="font-black text-slate-900">{item.price} ج.م</span>
        </div>
      </div>

      {/* Content */}
      <div className="mt-6 px-2 text-right flex flex-col flex-1">
        <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#C5A059] transition-colors">
          {item.title}
        </h3>
        
        <p className="mt-2 text-slate-500 text-sm leading-relaxed line-clamp-2 h-10">
          {item.description}
        </p>

        {/* Ingredients */}
        <div className="mt-4 flex flex-wrap gap-2">
          {item.ingredients.slice(0, 4).map((ing, i) => (
            <span 
              key={i} 
              className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg"
            >
              {ing}
            </span>
          ))}
        </div>
        
        {/* Spacer to push button to bottom if descriptions have different lengths */}
        <div className="flex-1" />

        <button 
          onClick={() => onAdd(item)}
          className="w-full mt-6 py-4 bg-black text-white text-sm font-black rounded-2xl hover:bg-[#C5A059] transition-all active:scale-95 shadow-lg shadow-slate-200 hover:shadow-amber-200/50"
        >
          إضافة إلى السلة
        </button>
      </div>
    </div>
  );
}