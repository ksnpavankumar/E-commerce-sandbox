import { useCallback, useEffect, useState } from "react";
import type { Product } from "../features/products/types";
import { fetchProducts } from "../services/ProductService";
import ProductCard from "../features/products/ProductCard";
import { useCart } from "../store/CartContext";

export default function ProductListingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const { addToCart } = useCart();

  console.log("product list page");
  useEffect(() => {
    async function load() {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleAddToCart = useCallback(
    (product: Product) => {
      addToCart(product);
    },
    [addToCart]
  );

  const filteredProducts =
    search.trim() === ""
      ? products
      : products.filter((p) => {
          return p.title.toLowerCase().includes(search.trim().toLowerCase());
        });
  if (loading) {
    return <h2> Loading Products .... </h2>;
  }
  return (
    <>
      <div>
        <input
          placeholder="Search Products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div style={gridStyle}>
        {filteredProducts.length === 0 ? (
          <h2>No products found</h2>
        ) : (
          filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={handleAddToCart} />
          ))
        )}
      </div>
    </>
  );
}

const gridStyle: React.CSSProperties = {
  display: "flex",
  gap: 20,
  flexWrap: "wrap",
};
