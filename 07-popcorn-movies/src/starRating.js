import { useState } from "react"

const containerStlye ={
    display:'flex',
    alignItems:'center',
    gap:"16px"
}
const starContainerStlye ={
    display:'flex',
    gap:"4px"
}
const textStlye = {
    lineHeight:"1px",
    margin:"0",
}
export default function StarRating({ maxStar=5 }){
    const [rating, setRating] = useState(0);
    const [tempRating, setTempRating] = useState(0);
    function handleRating(rating){
        setRating(rating)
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
            <p style={textStlye}>{tempRating|| rating || ""}</p>
        </div>
    )
}

const starStyle = {
    cursor:'pointer'
}
const star = {
  fontSize: "20px",
  lineHeight: "1",
  display: "inline-block"
}
function Star({onRate, full, onHoverIn, onHoverOut}){
    return(
        <span role="button" style={starStyle} onClick={onRate} onMouseEnter={(onHoverIn)} onMouseLeave={(onHoverOut)}>
            { full ? 
                <span style={star}>★</span>
            :   <span style={star}>☆</span> 
            }        
        </span>
    ) 
}
