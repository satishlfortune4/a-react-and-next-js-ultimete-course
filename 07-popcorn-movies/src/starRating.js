import { useState } from "react"
import PropTypes from "prop-types"

const containerStlye ={
    display:'flex',
    alignItems:'center',
    gap:"16px"
}
const starContainerStlye ={
    display:'flex',
    gap:"4px"
}

StarRating.propTypes={
    maxStar: PropTypes.number,
    messages: PropTypes.array,
    defaultRating: PropTypes.number,
    onSetRating: PropTypes.func,
    color: PropTypes.string,
    size: PropTypes.number,
}

export default function StarRating({ 
    maxStar=5,
    color="#fcc419",
    size=48,
    messages=[],
    defaultRating=0,
    onSetRating,
}){
    const [rating, setRating] = useState(defaultRating);
    const [tempRating, setTempRating] = useState(0);    
    const textStlye = {
        lineHeight:"1",
        margin:"0",
        color,
        fontSize:`${size / 1.5}px`
    }
    function handleRating(rating){
        setRating(rating);
        onSetRating(rating);     
    }
    return (
        <div style={containerStlye}>
            <div style={starContainerStlye}>
                {Array.from({length:maxStar},(_,i) =>(
                  <Star 
                  key={i} 
                  onRate={()=>handleRating(i +1)} 
                  onHoverIn={() => setTempRating(i +1)}
                  onHoverOut={() => setTempRating(0)}
                  full={tempRating ? tempRating>i+1 : rating >= i + 1} 
                  />
                ))}
            </div>
            <p style={textStlye}>
                {messages.length === maxStar
                ? messages[tempRating ? tempRating - 1 : rating - 1]
                : tempRating || rating || ""}
            </p>
        </div>
    )
}

const starStyle = {
    cursor:'pointer'
}
const star = {
  fontSize: "16px",
  lineHeight: "1",
  display: "inline-block",
 color:"#fcc419",
}
const fill = {
    color:"#fcc419",
}
function Star({onRate, full, onHoverIn, onHoverOut}){
    return(
        <span role="button" style={starStyle} onClick={onRate} onMouseEnter={(onHoverIn)} onMouseLeave={(onHoverOut)}>
            { full ? 
                <span style={{ ...star, ...fill }}>★</span>
            :   <span style={star}>☆</span> 
            }        
        </span>
    ) 
}
