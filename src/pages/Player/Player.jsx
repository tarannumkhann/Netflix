import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
  const { id } = useParams();
  const navigate=useNavigate();

  const [apiMovie, setApiMovie] = useState({
    published_at: " ",
    name: "",
    type: "",
  });

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDRiY2MyMzUyZTAwNmFjNzU3NzI2OTM0ZjA5NDU5NSIsIm5iZiI6MTc1NjkwMjkzMC4yMTcsInN1YiI6IjY4YjgzNjEyNTM4NTAxNDUxYjRlNDg4NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xTGNlp9BDueQ6_4nHNC-v0Lr6bjTBIi0SarQ9zg_lTU",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiMovie(res.results[0]))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={()=>{ navigate(-2)}}/>
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiMovie.key}`}
        title="trailer"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiMovie.published_at.slice(0, 10)}</p>
        <p>{apiMovie.name}</p>
        <p>{apiMovie.type}</p>
      </div>
    </div>
  );
};

export default Player;
