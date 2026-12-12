import React from 'react';
import './Option.css'; 

function Option({ option, selected, onChange }) {
  const isSelected = selected === option;

  return (
    <div
      className={`option-container ${
        isSelected ? 'selected-option' : 'unselected-option'
      }`}
      onClick={() => onChange(option)}
    >
      <div className="form-check d-flex align-items-center">
        <input
          type="radio"
          name="option"
          value={option}
          checked={isSelected}
          onChange={() => onChange(option)}
          className="form-check-input me-4"
        />
        <label className="form-check-label option-label">{option}</label>
      </div>
    </div>
  );
}

export default Option;
