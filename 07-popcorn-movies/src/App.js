import { useEffect, useState } from "react";
import StarRating from "./starRating";

const tempMovieData = [
  {
    imdbID: "tt0111161",
    Title: "The Shawshank Redemption",
    Year: "1994",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt0111161",
    Title: "The Shawshank Redemption",
    Year: "1994",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
    runtime: 142,
    imdbRating: 9.3,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

const KEY = "ca9ade6a";
export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [isOpen2, setIsOpen2] = useState([]);
  const [watched, setWatched] = useState([]);
  const [isloading, setIsLoading] = useState(false)
  const [error, setError] = useState(" ");
  const [selectedId, setSelectedId] = useState(null)
  const tempQuery="Parasite"
  
  // use Effect // dependency array

  // useEffect(function () {
  //   console.log("After initial render")
  // }, []);

  // useEffect(function () {
  //   console.log("During every render")
  // });
  // useEffect(function () {
  //   console.log("D")
  // }, [query]);
  // console.log("During Render");

  function handleSelectedMovie(id){
    setSelectedId((selectedId) => selectedId === id ? null : id);
  }

  function handleCloseMovie(){
    setSelectedId(null);
  }
  function handleAddWatched(movie){
    setWatched((watched)=>[...watched,movie]);
  }
  function handleDeleteWatched(id){
    setWatched((watched) => watched.filter(movie => movie.imdbID !== id));
  }

  useEffect(function () {
    const controller = new AbortController();
    async function fetchMovies() {
        try{
          setIsLoading(true);
          setError("");
        const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,{signal:controller.signal}
        );
        if(!res.ok) throw new Error("Something went wrong with fetching movies");

        const data = await res.json();
        if (data.Response === "False") throw new Error("Movie not found");
        setMovies(data.Search);
        setError("");
        // console.log(data);
        }
        catch(err){
          // console.log(err.message)
          if(err.name !== "AbortError"){
            setError(err.message);
          }
        }
        finally{
          setIsLoading(false)
        }
      }
      if (query.length < 3){
        setMovies([]);
        setError("");
        return;
      }
      handleCloseMovie();
    fetchMovies();    
    return function(){
      controller.abort();
    }
}, [query]);

  return (
    <>
      <Navbar>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <NumResult movies={movies} />
      </Navbar>
      <Main>
        <Box>
          {/* {isloading ? <Loader /> : <MovieList movies={movies} />} */}
          {isloading && <Loader />}
          {!isloading && !error && <MovieList movies={movies} onSelectedMovie={handleSelectedMovie}  />}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
         {selectedId ? ( <MovieDetails selectedId={selectedId} onCloseMovie={handleCloseMovie} onAddWatched={handleAddWatched} watched={watched}/> ) : (
          <>
              <WatchedSummery watched={watched} />
              <WatchMovieList watched={watched} onDeleteWatched={handleDeleteWatched}/>
          </>
          )}
        </Box>
      </Main>
    </>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>PopcornMovies</h1>
    </div>
  )
}

function Navbar({ children }) {
  return (
    <nav className="nav-bar">
      {children}
    </nav>
  )
}

function Loader(){
  return(
    <p className="loader">Loading...</p>
  )
}

function ErrorMessage({message}){
  return(
    <p className="error">
      <span>🤔</span>{message}  
    </p>
  )
}

function Search({query, setQuery}) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  )
}

function NumResult({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  )
}

function Main({ children }) {
  return (
    <main className="main">
      {children}
    </main>
  )
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && (
        children
      )}
    </div>
  )
}

// function WatchedBox() {
//   const [isOpen2, setIsOpen2] = useState(true);
//   const [watched, setWatched] = useState(tempWatchedData);
//   return (
//     <div className="box">
//       <button
//         className="btn-toggle"
//         onClick={() => setIsOpen2((open) => !open)}
//       >
//         {isOpen2 ? "–" : "+"}
//       </button>
//       {isOpen2 && (
//         <>

//           <WatchedSummery watched={watched} />
//           <WatchMovieList watched={watched} />
//         </>
//       )}
//     </div>
//   )
// }

function MovieList({ movies ,onSelectedMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie movie={movie} key={movie.imdbID} onSelectedMovie={onSelectedMovie} />
      ))}
    </ul>
  )
}

function Movie({ movie , onSelectedMovie}) {
  return (
    <li onClick={() => onSelectedMovie(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  )
}

function MovieDetails({selectedId, onCloseMovie, onAddWatched, watched}){
  const [movie, setMovie]=useState({});
  const [isLoading,setIsLoading]=useState(false);
  const [userRating,setUserRating]=useState("");
  const isWatched = watched.map(movie => movie.imdbID).includes(selectedId);
  // console.log(isWatched);
  const isWatchedUserRating = watched.find(movie=>movie.imdbID===selectedId)?.userRating;
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Released: released,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;
    // KeyPress
  useEffect (function (){
    function CallBack(e){
      if(e.key === "Escape"){
        onCloseMovie();
        // console.log("Closing Movie");
      }
    }
    document.addEventListener("keydown", CallBack);
    return function(){
      document.removeEventListener("keydown", CallBack);
    }
  }, [onCloseMovie]);
  function handleAdd(){
    const newWatchMovie={
      imdbID:selectedId,
      title,
      year,
      poster,
      imdbRating:Number(imdbRating),
      runtime:Number(runtime.split(" ")[0]),
      userRating,
    }
    onAddWatched(newWatchMovie);
    onCloseMovie();
  }

  useEffect(function() {
    setIsLoading(true);
    async function getMovieDetails(){
      const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
        );
      const data = await res.json();
      // console.log(data);
      setMovie(data);
      setIsLoading(false);
    }
    getMovieDetails();
  }, [selectedId]);

  // update title on movie details appear
  useEffect (function(){
    if(!title) return;
    document.title=`Movie | ${title}`
    // cleanup function
    return function(){
      document.title=`PopcornMovies`;
      // console.log(`clean up effect for movie ${title}`)
    }
  }, [title])
  // close 


  return (
    <div className="details">
      { isLoading ? <Loader /> :
      <>
      <header>
        <button className="btn-back" onClick={onCloseMovie} ><span>&larr;</span></button>
        <img src={poster} alt={`Poster of ${movie}`} />
        <div className="details-overview">
          <h2>{title}</h2>
          <p>{released} &bull; {runtime}</p>
          
        </div>
      </header>
      <section>
        <div className="rating">
          {!isWatched ?  
          <>
            <StarRating maxStar={"10"} maxRating={10} size={24} onSetRating={setUserRating}/>
            {userRating > 0 && (
              <button className="btn-add" onClick={handleAdd}>+ Add to List</button>
            )}
          </> 
          :<p>You already rated this movie  {'🌟'}  {isWatchedUserRating}  </p>
          }
        </div>
        <p>
          <em>{plot}</em>
        </p>
        <p>Actors : {actors}</p>
      </section>
      <p>{selectedId}</p>
      </>
      }
    </div>
  )
}

function WatchedSummery({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  )
}

function WatchMovieList({ watched, onDeleteWatched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovies movie={movie} key={movie.imdbID} onDeleteWatched={onDeleteWatched} />
      ))}
    </ul>
  )
}

function WatchedMovies({ movie,onDeleteWatched }) {
  return (
    <li>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <button className="btn-delete" onClick={()=>onDeleteWatched(movie.imdbID)}>x</button>
      </div>
    </li>
  )
}
