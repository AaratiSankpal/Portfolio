// import React from "react";
// import { BrowserRouter,Routes,Route } from "react-router";
// import Error from "./Component/404";
// import Home from "./Component/Home";
// import Contact from "./Component/contact";
// import Project from "./Component/Project";
// import About from "./Component/About";
// import Navbar from "./Component/Navbar";
// import User from "./Component/User";



// function App(){
//     return <div>
// <BrowserRouter>
// <Navbar/>
// <Routes>
//     <Route path="/"element={<Home/>}></Route>
//     <Route path="/about"element={<About/>}></Route>
//     <Route path="/project"element={<Project/>}></Route>
//     <Route path="/contact"element={<Contact/>}></Route>
//     <Route path="/*"element={<Error/>}></Route>
//     <Route path="/user/:name"element={<User/>}></Route>

// </Routes>
// </BrowserRouter>
// </div>

// }export default App;


import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import questions from './Component/QuestionData';
import Question from './Component/Question';
import Result from './Component/Result';
import Exitpage from './Component/Exitpage';


import './App.css';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

function QuizScreen() {
  const total = questions.length;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState('');
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleSubmit = () => {
    const currentQ = questions[current];
    const isCorrect = selected === currentQ.answer;
    if (isCorrect) setScore(prev => prev + 1);

    setAnswers(prev => [...prev, {
      id: currentQ.id,
      selected,
      correct: currentQ.answer
    }]);

    setSelected('');
    if (current + 1 < total) {
  setCurrent(current + 1);
    } else {
      
      navigateToResult();
    }
  };

  const navigate = useNavigate();
  const navigateToResult = () => {
    navigate('/result', { state: { score, total, answers } });
  };

  return (
    <div className="quizapp">
      <div className="attempt-count">
      Attempted: {answers.length} / {total}
    </div>
      <Question
        questionObj={questions[current]}
        selected={selected}
        onSelect={setSelected}
        onSubmit={handleSubmit}
      />
  
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<QuizScreen />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/exit" element={<Exitpage />} />
      </Routes>
    </Router>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">
      <h1>Welcome to the Quiz App</h1>
      <h3>General instructions for the quiz:</h3>
      <h5>1. The question screen displays the question number along with the question respective option.</h5>
   
      <h5>2.Test must be completed in one attempt .</h5>
     
      <h5>3.Once the test is attempted you can check the correct or wrong answers</h5>
     
      <h5>4.You should not chamge or close the screen while attempting the test</h5>
      
      <h5>5.You cant skip the question and jump to the next .</h5>
      
      <h5>6.You should have to attempt all the questions unless you cant able to submit the test.</h5>

      <h5>7.After completion of the test summary will be displayed on the screen .</h5>
    
      <h5>8.The summary includes your result and the correct and wrong answers which you have attempted.</h5>
    
      <h5>9.You can go to main oage again if you want to resummit the test.</h5>
   
      <h5>10.If something goes wrong, contact your tutor and communicate the problem  </h5>
      <button onClick={() => navigate('/quiz')} className="btn2 btn-primary">
        Start Quiz
        
      </button>
    </div>
  );
}

function ResultPage() {
  const { state } = useLocation();
  if (!state) return <p>No result data</p>;
  return <Result score={state.score} total={state.total} answers={state.answers} />;
}

export default App;