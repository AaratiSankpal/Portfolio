import React from 'react';
import Option from './Option';

function Question({ questionObj, selected, onSelect, onSubmit }) {
  return (
    <div className="question-container">
      <h4>Q{questionObj.id}: {questionObj.question}</h4>
      
      <form onSubmit={(e) => { e.preventDefault(); onSubmit() }}>
        {questionObj.options.map((opt, idx) => (
          <Option key={idx} option={opt} selected={selected} onChange={onSelect} />
        ))}
        
        <button type="submit" className="btn1 btn1-primary mt-3" disabled={!selected}>Submit</button>
      </form>
    </div>
  );
}

export default Question;