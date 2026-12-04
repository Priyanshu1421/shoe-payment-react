import { BrowserRouter, Routes, Route } from "react-router";
import { CartProvider } from "./component/CartContext";
import Navbar from "./component/Navbar";
import StorePage from "./component/StorePage";
import PaymentPage from "./component/PaymentPage";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<StorePage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;