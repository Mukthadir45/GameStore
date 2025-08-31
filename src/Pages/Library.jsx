import "./Library.css";
import { useState, useEffect } from "react";

const Library = () => {
  const [library, setLibrary] = useState([]);

  useEffect(() => {
    const storedLibrary = JSON.parse(localStorage.getItem("library")) || [];
    setLibrary(storedLibrary);
  }, []);

  return (
    <div className="LibraryPage">
      <h2 className="LibraryHeading">Your Library</h2>
      {library.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "30px" }}>
          No games in your library yet.
        </p>
      ) : (
        <div className="LibraryList">
          {library.map((game) => (
            <div className="LibraryItem" key={game.id}>
              <img src={game.image} alt={game.title} className="LibraryImage" />
              
              <div className="LibraryDetails">
                <h3 className="LibraryTitle">{game.title}</h3>
                <p className="LicenseKey">License Key: {game.license}</p>
              </div>

              <button className="PlayButton">Play</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;
