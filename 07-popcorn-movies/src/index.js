import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
import StarRating from './starRating';

function Test(){
  const [movieRating, setMovieRating] = useState(0);
  return(
    <div>
      <StarRating color='blue' maxStar={10} onSetRating={setMovieRating} />
      <p>This Movie was {movieRating} star</p>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <StarRating maxStar={"5"} messages={['Terrible', 'Bad', 'Okay', 'Good', 'Excellent']}/>
    <StarRating maxStar={5} defaultRating={2}/>
    <Test />
  </React.StrictMode>
);
