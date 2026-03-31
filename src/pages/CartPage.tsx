import { useCart } from "../store/CartContext";

export default function CartPage() {
  const { items } = useCart();

  return (
    <div>
      <h2>Cart Page</h2>
      {items.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}
    </div>
  );
}
