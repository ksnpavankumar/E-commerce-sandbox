import { useCart } from "../store/CartContext";

export default function CartPage() {
  console.log("cart page");
  const { items, removeFromCart, increaseQty, decreaseQty } = useCart();

  const totalPrice = items.reduce((sum, items) => {
    return sum + items.price * items.quantity;
  }, 0);
  if (items.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  return (
    <div>
      <h2>Cart Items</h2>
      <h1>Total Price: {totalPrice}</h1>

      {items.map((item) => (
        <div key={item.id} style={itemStyle}>
          <img src={item.image} style={imageStyle} />

          <div>
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <div>
              <button onClick={() => decreaseQty(item.id)}>-</button>

              <span style={{ margin: "0 10px" }}>{item.quantity}</span>

              <button onClick={() => increaseQty(item)}>+</button>
            </div>

            <button onClick={() => removeFromCart(item.id)}>Remove</button>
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
