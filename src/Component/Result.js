import React from 'react';
import { useNavigate } from 'react-router-dom';

function Result({ score, total, answers }) {
  const navigate = useNavigate();

  return (
    <div className="result-page">
      <div className="result-box">
        <h1>🎉 You Finished the Quiz!</h1>
        <h2>Your Score: <span className="score">{score}</span> / {total}</h2>

        <h3 className="mt-4">📝 Review Your Answers</h3>
        <ul className="review-list">
          {answers.map((ans, idx) => (
            <li key={idx} className={ans.selected === ans.correct ? 'correct' : 'incorrect'}>
              <strong>Q{ans.id}</strong>: Your answer: <strong>{ans.selected}</strong><br />
              Correct answer: <strong>{ans.correct}</strong>
            </li>
          ))}
        </ul>
<button
  onClick={() => {
    const confirmed = window.confirm('Are you sure you want to restart the quiz?');
    if (confirmed) {
      navigate('/');
    }
  }}
  className="btn btn-primary mt-4"
>
  🔁 Restart Quiz
</button>


        <button onClick={() => navigate('/exit')} className="btn btn-danger mt-3">
  🚪 Exit Quiz
</button>

      </div>
    </div>
  );
}

export default Result;
