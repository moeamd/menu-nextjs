export type Category =
  | "all"
  | "breakfast"
  | "lunch"
  | "dinner"
  | "desserts"
  | "drinks"
  | "dessert";

export interface MenuItem {
  id: number;
  title: string;
  category: Category;
  description: string;
  thumbnail: string;
  ingredients: string[];
  price: number;
}
export interface CartItem extends MenuItem {
  quantity: number;
}