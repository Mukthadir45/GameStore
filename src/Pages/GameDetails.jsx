import { useParams, useNavigate } from "react-router-dom";
import games from "../data/gamesData";
import "./GameDetails.css";

const GameDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const game = games.find((g) => g.id === parseInt(id));

  if (!game) return <h2>Game not found!</h2>;

  const handlePurchase = () => {
    navigate(`/payment/${game.id}`);
  };

  return (
    <div className="GameDetails">
      <div className="Banner">
        <img src={game.image} alt={game.title} className="BannerImage" />
      </div>

      <div className="DetailsContent">
        <h1 className="GameTitle">{game.title}</h1>
        <p className="GameDescription">{game.description}</p>
        <p className="Price">Price: ₹{game.price}</p>
        <p className="Specs">{game.specs}</p>

        <button className="BuyButton" onClick={handlePurchase}>
          Get Now
        </button>

        <h3 className="ScreenshotsTitle">Screenshots</h3>
        <div className="Screenshots">
          {game.screenshots.map((s, index) => (
            <img key={index} src={s} alt="screenshot" className="Screenshot" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
