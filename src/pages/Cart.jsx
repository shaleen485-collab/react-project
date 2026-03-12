import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "../layout.css";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);
  const [paymentDone, setPaymentDone] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handlePayNow = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setPaymentDone(true);
    // You can integrate payment gateway like Razorpay, Stripe here
  };

  if (paymentDone) {
    return (
      <div className="container">
        <div className="thank-you-container">
          <div className="thank-you-card">
            <div className="thank-you-icon">✓</div>
            <h1 className="thank-you-title">Thank You!</h1>
            <p className="thank-you-message">Your order has been placed successfully</p>
            <p className="thank-you-amount">Amount: ₹{total}</p>
            <button className="continue-btn" onClick={() => window.location.href = "/"}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cart.length === 0 && <p className="empty-cart">It feels so light add some products here</p>}

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <div>
            <p className="cart-name">{item.name}</p>
            <p className="cart-price">₹{item.price}</p>
          </div>

          <div className="cart-controls">
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h2 className="cart-total">Total: ₹{total}</h2>
          <button className="pay-now-btn" onClick={handlePayNow}>
            Pay Now
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
