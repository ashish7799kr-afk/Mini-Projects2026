import { useEffect, useState } from "react"
import MovieList from "./MovieList"

function Movie(){

  const[movie, setMovie] = useState([])

  const fetchMovie = async (query) => {
    // fetch(`http://www.omdbapi.com/?apikey=9236f6af&s=${query}`)
    const res = await fetch(`http://www.omdbapi.com/?apikey=9236f6af&s=${query}`)
    const data = await res.json();
    console.log(data);
    setMovie(data.Search || [])
  }
  // fetch(`http://www.omdbapi.com/?apikey=9236f6af&s=${query}`)
  useEffect(()=>{
     fetchMovie("Avengers")

  })

  const handleSearch = () =>{

  }

  return (
    <div>
         <h2>movie</h2>
         <form action="" onSubmit={handleSearch}>
           <input type="serch movie name"/>
           <button>Search</button>
         </form>
         <MovieList/>
    </div>
  )
}
export default Movie