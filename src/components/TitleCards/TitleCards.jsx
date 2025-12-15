import React,{useEffect , useRef, useState} from 'react'
import './TitleCards.css';
import { Link } from 'react-router-dom';/* import Link from react-router-dom for linking to player page */



const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MmNlMjQzMGY1MWRkNGNiNDk5YjVjMTVjN2Y5MDk4ZiIsIm5iZiI6MTc2NTQxMDkzNS4zNTMsInN1YiI6IjY5M2EwODc3YjVjM2QwNzNiOGFlOWY0NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.h1POF5YBh2ZSBWaSZ3iVzsgEV0SsQSSLp1BfAS0YvVw'
  }
};

const TitleCards = ({title, category}) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const handleWheel = (event)=> {
    event.preventDefault();
    if (cardsRef.current) cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {
    const fetchCategory = category ? category : 'now_playing';
    fetch(`https://api.themoviedb.org/3/movie/${fetchCategory}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results || []))
      .catch(err => console.error(err));

    const el = cardsRef.current;
    if (el) el.addEventListener("wheel", handleWheel);
    return () => { if (el) el.removeEventListener("wheel", handleWheel); };
  }, [category]);

  return (
    <div className='title-cards'>
        <h2>{title?title:"Popular on Netflix"}</h2>

        <div className='card-list' ref={cardsRef}>
         {apiData.map((card, index) => {
        return <Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path || card.poster_path || ''}`} alt={card.original_title || ''} />
            <p>{card.original_title}</p>

        </Link>
       })}
    </div>
    </div>
  )
}

export default TitleCards