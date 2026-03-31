import type { Product } from "../features/products/types";

const mockProducts: Product[] = [
  {
    id: 1,
    title: "iPhone 15",
    price: 80000,
    rating: 4.5,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    title: "Nike Shoes",
    price: 6000,
    rating: 4.2,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    title: "Headphones",
    price: 3000,
    rating: 4.0,
    image: "https://via.placeholder.com/200",
  },
];

export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProducts);
    }, 800);
  });
}
