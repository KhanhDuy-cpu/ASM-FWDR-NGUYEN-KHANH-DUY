import React from 'react';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div id="top" className="app-wrapper">
      <Header />
      <Body />
      <Footer />
    </div>
  );
}

export default App;
