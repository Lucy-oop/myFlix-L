import React, { useState, useEffect } from 'react'
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useNavigate,useParams } from 'react-router-dom';

const Player = () => {
  const {id} = useParams();/* getting id from url */
  const navigate = useNavigate();/* for navigation back to home page */

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  })
/* under code is from TMDB => video => write random number like(693134) and copy fetch request */
useEffect(()=>{ /*put code of TMDB inside useEffect*/
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MmNlMjQzMGY1MWRkNGNiNDk5YjVjMTVjN2Y5MDk4ZiIsIm5iZiI6MTc2NTQxMDkzNS4zNTMsInN1YiI6IjY5M2EwODc3YjVjM2QwNzNiOGFlOWY0NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.h1POF5YBh2ZSBWaSZ3iVzsgEV0SsQSSLp1BfAS0YvVw'
    }
  };

  if (!id) return;

  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results && res.results[0] ? res.results[0] : {}))
    .catch(err => console.error(err));

},[id])







  return (
    <div className='player'>
       <img src={back_arrow_icon} alt="back" onClick={()=>{navigate('/')}} style={{cursor: 'pointer'}}/> 
      <iframe width='90%' height='90%'
       src={`https://www.youtube.com/embed/${apiData.key}`}/* 10 mins Tralier api */
       title='trailer' frameBorder="0" allowFullScreen></iframe>

        <div className='player-info'>
          <p>{apiData.published_at}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>

        </div>

      </div>
  )
}

export default Player;
