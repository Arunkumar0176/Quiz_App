import React, { useState } from "react";
import questions from "../data";
import "./Quiz.css"; // Import CSS

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-title">Quiz App</div>

      {finished ? (
        <div className="quiz-score">
          🎉 Your Score: {score} / {questions.length}
        </div>
      ) : (
        <div>
          <h2 className="quiz-question">{questions[current].question}</h2>
          {questions[current].options.map((option, index) => (
            <button 
              key={index} 
              onClick={() => handleAnswer(option)} 
              className="quiz-button"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Quiz;
