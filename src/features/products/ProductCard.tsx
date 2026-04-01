import { useCart } from "../../store/CartContext";
import type { Product } from "./types";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  console.log("product card");
  return (
    <>
      <div style={cardStyle}>
        <img src={product.image} style={imageStyle} />

        <h3>{product.title}</h3>

        <p>₹ {product.price}</p>

        <p>⭐ {product.rating}</p>

        <button style={buttonStyle} onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </>
  );
}

const cardStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: 16,
  borderRadius: 8,
  width: 200,
};

const imageStyle: React.CSSProperties = {
  width: "100%",
  height: 150,
  objectFit: "cover",
};

const buttonStyle: React.CSSProperties = {
  marginTop: 10,
  padding: "8px 12px",
  cursor: "pointer",
};
