
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ABCLearning from './pages/ABCLearning';
import NumbersGame from './pages/NumbersGame';
import './index.css';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/abc' element={<ABCLearning/>} />
        <Route path='/numbers' element={<NumbersGame/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />);
