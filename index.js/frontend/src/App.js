import React, { useState, useEffect, useCallback } from 'react';
import Home from './pages/Home';
import './styles/App.css';

function App() {
  const [apiBase] = useState(process.env.REACT_APP_API_URL || 'http://localhost:5000/api');

  return (
    <div className="App">
      <Home apiBase={apiBase} />
    </div>
  );
}

export default App;