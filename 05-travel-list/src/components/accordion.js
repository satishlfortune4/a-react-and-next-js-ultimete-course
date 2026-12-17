import { useState } from "react";

export default function Accordion({data}) {
    const [curOpen, setcurOpen] = useState(null);  
    return (
        <>
     <h2 className="accordion-h2">Accordion</h2>
    <div className="Accordion">
        {data.map((el,i)=> (<AccordionItem curOpen={curOpen} onOpen={setcurOpen} title={el.title} text={el.text} num={i} key={el.title}/>))}
    </div>
    </>)
}

function AccordionItem({num, title, text, curOpen, onOpen}){
    const isOpen=num===curOpen;
    function handleToggle(){
        onOpen(isOpen ? null : num)
    }  
    return (
        <div className={`item ${isOpen ? "open" : "" }`} onClick={handleToggle}>
            <p className="number">{num <9 ? `0${num +1} ` : num + 1}</p>
            <p className="title">{title}</p>
            <p className="icon">{isOpen ? "-" : "+"}</p>
            {isOpen && <div className="contentBox">{text}</div>}
        </div>
    )
}