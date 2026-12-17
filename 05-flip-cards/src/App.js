import { useState } from "react";
import "./index.css"

// Flash Cards App
export default function App (){
    return(
        <div className="app">
            <Flashcards />
        </div>
    )
}

const questions = [
  {id:1, question: "What is React", answer: "It is a JS framework" },
  {id:2, question: "What is CSS", answer: "It is a style sheet language" },
  {id:3, question: "What is JS", answer: "It is a programming language" },
  {id:4, question: "What is HTML", answer: "It is a markup language" },
  {id:5, question: "What is Python", answer: "It is a programming language" },
]

function Flashcards(){
  const [selectedId, setSelectedId] = useState(null);
  function handleClick(id) {
    setSelectedId(id !==selectedId ? id : null)
  }
  return <div className="flashcards">
    {questions.map((question) => (<div key={question.id} className={question.id === selectedId ? "selected" : ""} onClick={() => handleClick(question.id)}>
      <p>
        {question.id === selectedId ? question.answer : question.question}
      </p>
      </div>))}
  </div>
}
