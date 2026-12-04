import { useNavigate } from "react-router";
import { useCart } from "./CartContext";

const Cart = ({ isPaymentPage = false }) => {
  const { cart, addToCart, removeFromCart, totalAmount } = useCart();
  const navigate = useNavigate();

  return (
    <aside className="cart-panel">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>${item.price}</p>
              </div>

              {!isPaymentPage ? (
                <div className="qty-controls">
                  <button onClick={() => removeFromCart(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </div>
              ) : (
                <span className="qty-badge">Qty: {item.quantity}</span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <h3>Total: ${totalAmount.toFixed(2)}</h3>

        {!isPaymentPage ? (
          <button
            className="btn-primary full-width"
            disabled={cart.length === 0}
            onClick={() => navigate("/payment")}
          >
            Proceed to Payment
          </button>
        ) : (
          <button
            className="btn-secondary full-width"
            onClick={() => navigate("/")}
          >
            Go back to Shopping
          </button>
        )}
      </div>
    </aside>
  );
};

export default Cart;