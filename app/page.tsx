"use client";
import { useState, useMemo, useEffect } from "react";
import { MenuItem, Category, CartItem } from "@/types";
import MenuCard from "@/components/MenuCard";
import { menuData } from "@/data/menueData";
import Link from "next/link";
import Swal from "sweetalert2";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("restaurant-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });
  const Toast = Swal.mixin({
    toast: true,
    position: "top",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });

  useEffect(() => {
    localStorage.setItem("restaurant-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("restaurant-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // alert("تم إضافة الطبق إلى السلة");
    Toast.fire({
      icon: "success",
      title: "تم إضافة الطبق إلى السلة",
    });
  };

  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <main className="w-full max-w-6xl px-6 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-black mb-4 tracking-tight">
          قائمة المأكولات
        </h1>
        <div className="h-1 w-24 bg-[#C5A059] mx-auto rounded-full" />
      </header>

      <div className="sticky top-6 z-50 bg-white/80 backdrop-blur-xl border border-slate-200 p-4 rounded-[2rem] shadow-xl mb-12 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
          {["all", "breakfast", "lunch", "dinner", "drinks"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat
                  ? "bg-black text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {cat === "all" ? "الكل" : cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="ابحث..."
          className="flex-1 bg-slate-100 rounded-full py-2 px-6 outline-none"
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Link
          href="/cart"
          className="relative p-2 bg-amber-50 rounded-full hover:bg-amber-100 transition-colors"
        >
          <span className="text-2xl">🛒</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredItems.map((item) => (
          <MenuCard key={item.id} item={item} onAdd={() => addToCart(item)} />
        ))}
      </div>
    </main>
  );
}
