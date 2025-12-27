"use client";
import { useState, useEffect } from "react";
import { CartItem } from "@/types";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("restaurant-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("restaurant-cart", JSON.stringify(cart));
  }, [cart]);

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

const removeItem = (id: number) => {
  Swal.fire({
    title: "هل أنت متأكد؟",
    text: "سيتم حذف هذا الطبق من سلة المشتريات",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#1a1a1a",
    cancelButtonColor: "#d33",
    confirmButtonText: "نعم، احذف",
    cancelButtonText: "إلغاء",
    background: "#ffffff",
    customClass: {
      popup: 'rounded-[2rem]',
      confirmButton: 'rounded-xl px-6 py-2',
      cancelButton: 'rounded-xl px-6 py-2',
    }
  }).then((result) => {
    if (result.isConfirmed) {
      setCart(prev => prev.filter(item => item.id !== id));
      
      Swal.fire({
        title: "تم الحذف!",
        text: "تمت إزالة الطبق بنجاح.",
        icon: "success",
        confirmButtonColor: "#C5A059",
        customClass: {
          popup: 'rounded-[2rem]'
        }
      });
    }
  });
};

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen w-full max-w-4xl px-6 py-16 mx-auto flex flex-col items-center">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 mb-2">
          سلة المشتريات
        </h1>
        <div className="h-1 w-20 bg-[#C5A059] mx-auto rounded-full" />
      </header>

      {cart.length === 0 ? (
        <div className="w-full max-w-lg bg-white rounded-[2.5rem] border border-slate-100 p-12 text-center shadow-xl shadow-slate-200/50">
          <div className="text-6xl mb-6">🛒</div>
          <p className="text-slate-400 text-lg font-medium mb-8">
            السلة فارغة حالياً..
          </p>
          <Link
            href="/"
            className="inline-block bg-black text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#C5A059] transition-all active:scale-95"
          >
            العودة للقائمة
          </Link>
        </div>
      ) : (
        <div className="w-full space-y-8 fade-in">
          {/* Items List */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-6 p-6 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
              >
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 text-right">
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-[#C5A059] font-black mt-1">
                    {item.price} ج.م
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white border border-slate-100 p-1.5 rounded-2xl shadow-sm">
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-xl hover:bg-black hover:text-white transition-colors font-bold"
                  >
                    +
                  </button>
                  <span className="font-black text-lg w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-xl hover:bg-black hover:text-white transition-colors font-bold"
                  >
                    -
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="p-3 text-red-400 hover:bg-red-50 rounded-2xl transition-all"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl shadow-slate-300">
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">
                إجمالي الفاتورة
              </p>
              <h2 className="text-4xl font-black">
                {totalPrice} <span className="text-lg text-[#C5A059]">ج.م</span>
              </h2>
            </div>
            <button className="w-full md:w-auto bg-[#C5A059] text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-white hover:text-black transition-all active:scale-95">
              تأكيد الطلب الآن
            </button>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="text-slate-400 font-bold hover:text-black transition-colors"
            >
              متابعة التسوق
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
