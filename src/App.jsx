import React, { useState } from 'react';
import "./App.css";
import Button from "./components/Button.jsx";
import Counter from './components/Counter.jsx';
import Heart from './components/Heart.jsx';
function App() {
  return (
    <>
      <div>
      <h1>Hello its me ishwor </h1>
         
      <Button  label="home"   />
      <Button label="about me" />
      <Button label="images" />
      <Button label="contact" />
      <Button label="login" />
      </div>
      <div>
        <Counter />
        <Heart />
      </div>
    
      </>
  )
}

export default App;