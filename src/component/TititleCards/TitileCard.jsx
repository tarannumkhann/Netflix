import React, { useEffect, useRef, useState } from "react";
import "./TitileCard.css";
import { Link } from "react-router-dom";
import cards_data from "../../assets/cards/Cards_data";

const TitileCard = ({ title, category }) => {
  const cardsRef = useRef();

  const [apiData, setApiData] = useState([]);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDRiY2MyMzUyZTAwNmFjNzU3NzI2OTM0ZjA5NDU5NSIsIm5iZiI6MTc1NjkwMjkzMC4yMTcsInN1YiI6IjY4YjgzNjEyNTM4NTAxNDUxYjRlNDg4NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xTGNlp9BDueQ6_4nHNC-v0Lr6bjTBIi0SarQ9zg_lTU",
    },
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, idx) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={idx}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitileCard;
