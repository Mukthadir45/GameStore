import './Home.css'
import games from "../data/gamesData";
import { Link } from "react-router-dom"; 
import { useState } from "react";

const Home = () => {
  const [search, setSearch] = useState("");

  const handleScroll = () => {
    const gamesSection = document.getElementById("games-section");
    if (gamesSection) {
      gamesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().replace(/\s+/g, "")
      .includes(search.toLowerCase().replace(/\s+/g, ""))
  );

  return (
    <div>
      <div className="Hero">
        <img 
          src="https://steamunlocked.org/wp-content/themes/steamunlocked/img/steamunlocked-bg.jpg" 
          alt="" 
          className='HeroImage' 
        />

        <div className="HeroContent">
          <h1 className="HeroTitle">Get the game with license</h1>
          <p className="HeroSubtitle">With greatest deals on games</p>
          <button className="HeroButton" onClick={handleScroll}>
            Shop Now!
          </button>
        </div>
      </div>

      <div id="games-section" className="GamesSection">
        <h2 className="GamesHeading">Our Game Catalogue</h2>

        
        <input
          type="text"
          placeholder="Search games..."
          className="GameSearch"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="GameCards">
          {filteredGames.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: "20px" }}>No games found.</p>
          ) : (
            filteredGames.map((game) => (
              <div className="GameCard" key={game.id}>
                <img src={game.image} alt={game.title} className="GameImage" />
                <div className="GameInfo">
                  <h3 className="GameTitle">{game.title}</h3>
                  <div className="GameBottom">
                    <span className="Discount">{game.discount}</span>
                    <span className="Price">
                      {game.price === "FREE" ? "FREE" : `₹${game.price}`}
                    </span>
                    <Link to={`/game/${game.id}`}>
                      <button className="GetButton">Get</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Home;
