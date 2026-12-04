import { shoesData } from "./shoesData";
import { useCart } from "./CartContext";

const ShoeList = () => {
  const { addToCart } = useCart();

  return (
    <div className="shoe-grid">
      {shoesData.map((shoe) => (
        <div key={shoe.id} className="shoe-card">
          <div className="shoe-img-box">
            <img src={shoe.image} alt={shoe.name} />
          </div>
          <div className="shoe-info">
            <h3>{shoe.name}</h3>
            <p className="price">${shoe.price}</p>
            <button className="btn-primary" onClick={() => addToCart(shoe)}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShoeList;