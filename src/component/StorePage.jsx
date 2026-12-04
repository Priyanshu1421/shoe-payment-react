import ShoeList from "./ShoeList";
import Cart from "./Cart";

const StorePage = () => {
  return (
    <main className="main-layout">
      <section className="products-section">
        <ShoeList />
      </section>
      <section className="cart-section">
        <Cart isPaymentPage={false} />
      </section>
    </main>
  );
};

export default StorePage;