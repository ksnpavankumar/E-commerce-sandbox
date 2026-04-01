import { ReactNode } from "react";
import { useCart } from "../../store/CartContext";
import { Link } from "react-router-dom";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const { items } = useCart();
  console.log("Main layout ");
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav style={{ padding: 20, background: "#111", color: "#fff" }}>
        <Link to="/" style={{ color: "#fff", marginRight: 20 }}>
          Home
        </Link>

        <Link to="/products" style={{ color: "#fff", marginRight: 20 }}>
          Products
        </Link>

        <Link to="/cart" style={{ color: "#fff" }}>
          Cart ({totalItems})
        </Link>
      </nav>

      <div style={{ padding: 20 }}>{children}</div>
    </>
  );
}
