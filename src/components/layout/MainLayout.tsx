import { ReactNode } from "react";
import { useCart } from "../../store/CartContext";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const { items } = useCart();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav style={{ padding: 20, background: "#111", color: "#fff" }}>
        E-Commerce | Cart ({totalItems})
      </nav>

      <div style={{ padding: 20 }}>{children}</div>
    </>
  );
}
