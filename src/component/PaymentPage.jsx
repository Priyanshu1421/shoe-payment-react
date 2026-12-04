import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "./CartContext";
import Cart from "./Cart";

const PaymentPage = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setOrderSuccess(true);
    clearCart();
  };

  if (orderSuccess) {
    return (
      <div className="success-box">
        <h2>Payment Confirmed!</h2>
        <p>Thank you for your purchase. Your shoes are on the way.</p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <main className="main-layout">
      <section className="payment-section">
        <div className="payment-methods">
          <label>
            <input
              type="radio"
              name="method"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              name="method"
              value="card"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
            />
            Credit Card
          </label>
        </div>

        <form className="payment-form" onSubmit={handleConfirmPayment}>
          {paymentMethod === "card" ? (
            <div className="card-box">
              <div className="form-group">
                <label>Enter your card number:</label>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  maxLength="19"
                  required
                  value={cardDetails.cardNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Enter your card's expiry date:</label>
                <input
                  type="text"
                  name="expiryDate"
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                  value={cardDetails.expiryDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Enter your CVV number:</label>
                <input
                  type="password"
                  name="cvv"
                  placeholder="CVV"
                  maxLength="4"
                  required
                  value={cardDetails.cvv}
                  onChange={handleChange}
                />
              </div>
            </div>
          ) : (
            <div className="card-box">
              <p>Pay <strong>${totalAmount.toFixed(2)}</strong> in cash upon delivery.</p>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary confirm-btn"
            disabled={cart.length === 0}
          >
            Confirm Payment
          </button>
        </form>
      </section>

      <section className="cart-section">
        <Cart isPaymentPage={true} />
      </section>
    </main>
  );
};

export default PaymentPage;