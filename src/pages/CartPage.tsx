import { useCart } from "../store/CartContext";

export default function CartPage() {
  const { items,removeFromCart } = useCart();

  if (items.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  return (
    <div>
      <h2>Cart Items</h2>

      {items.map((item) => (
        <div key={item.id} style={itemStyle}>
          <img src={item.image} style={imageStyle} />

          <div>
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <button onClick={()=> removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const itemStyle: React.CSSProperties = {
  display: "flex",
  gap: 20,
  marginBottom: 20,
  borderBottom: "1px solid #ddd",
  paddingBottom: 10,
};

const imageStyle: React.CSSProperties = {
  width: 80,
  height: 80,
  objectFit: "cover",
};
