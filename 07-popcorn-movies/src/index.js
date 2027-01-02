import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import StarRating from './starRating';
import TextExpanderv1 from './textExpander';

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
    <App />
    {/* <TextExpanderv1 /> */}
    {/* <StarRating maxStar={"5"} messages={['Terrible', 'Bad', 'Okay', 'Good', 'Excellent']}/> */}
    {/* <StarRating maxStar={5} defaultRating={2}/> */}
    {/* <Test /> */}
  </React.StrictMode>
);
