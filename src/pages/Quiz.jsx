import { useState } from "react";
import {QUESTIONS} from "../data/questions.js";
import styles from "./Quiz.module.css";

export default function Quiz({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const question = QUESTIONS[currentIndex];

  function handleNext() {
    const updatedAnswers = [...answers, currentAnswer];
    if (currentIndex === QUESTIONS.length - 1) {
      onComplete(updatedAnswers);
    } else {
      setAnswers(updatedAnswers);
      setCurrentAnswer(null);
      setCurrentIndex(currentIndex + 1);
    }
  }

 return (
  <div className = {styles.container}>

    <div className = {styles.progressBar}>
      <div 
      className = {styles.progressFill} 
      style={{ width: `${(currentIndex / QUESTIONS.length) * 100}%` }} />
    </div>

    <p className = {styles.counter}>Question {currentIndex + 1} of {QUESTIONS.length}</p>

    <h2 className = {styles.question}>{question.text}</h2>

    {/* if type is options — show buttons */}
    {question.type === "options" && (
      <div className = {styles.optionsContainer}>
        {question.options.map((option, index) => (
          <button 
          key={index} 
          className = {styles.option + (currentAnswer === index ? " " + styles.selected : "")} 
          onClick={() => setCurrentAnswer(index)}>
            {option}
          </button>
        ))}
      </div>
    )}

    {/* if type is free — show a text box */}
    {question.type === "free" && (
      <textarea
        placeholder={question.placeholder}
        value={currentAnswer || ""}
        onChange={(e) => setCurrentAnswer(e.target.value)}
        className = {styles.textarea}
      />
    )}

    <button className = {styles.nextBtn} onClick={handleNext} disabled={currentAnswer === null}>
      Next →
    </button>

  </div>
)
}
