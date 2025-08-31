import { useParams } from "react-router-dom";
import games from "../data/gamesData";
import "./Payment.css";

const Payment = () => {
  const { id } = useParams();
  const game = games.find((g) => g.id === parseInt(id));

  if (!game) return <h2>Game not found!</h2>;

  const isFree = game.price === "FREE";
  const subtotal = isFree ? 0 : Number(game.price);
  const gst = +(subtotal * 0.03).toFixed(2);
  const total = +(subtotal + gst).toFixed(2); 

  const generateLicenseKey = () => {
    return "XXXX-XXXX-XXXX".replace(/X/g, () =>
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)]
    );
  };

  const handlePurchase = () => {
    let library = JSON.parse(localStorage.getItem("library")) || [];

    if (!library.some((g) => g.id === game.id)) {
      const licenseKey = generateLicenseKey();

      library.push({
        ...game,
        license: licenseKey, 
      });

      localStorage.setItem("library", JSON.stringify(library));
    }

    alert(
      isFree
        ? `✅ ${game.title} added to Library (FREE).`
        : `✅ Payment successful for ₹${total}. Game added to Library.`
    );
  };

  return (
    <div className="PaymentPage">
      <div className="PaymentContainer">
        <h2>Payment Summary</h2>
        <h3>{game.title}</h3>
        <img src={game.image} alt={game.title} className="GameImage" />

        <div className="PaymentSummary">
          <p><span>Subtotal</span><span>{isFree ? "FREE" : `₹${subtotal}`}</span></p>
          <p><span>GST (3%)</span><span>{isFree ? "₹0.00" : `₹${gst}`}</span></p>
          <hr />
          <p className="Total"><span>Total</span><span>{isFree ? "FREE" : `₹${total}`}</span></p>
        </div>

        <button className="PayButton" onClick={handlePurchase}>
          {isFree ? "Download Now" : `Pay ₹${total}`}
        </button>
      </div>
    </div>
  );
};

export default Payment;
