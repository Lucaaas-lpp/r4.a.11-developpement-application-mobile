// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './components/App/App';
import { TodoProvider } from './context/TodoContext'; // <-- On importe le Provider

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* On englobe l'application ici */}
    <TodoProvider>
      <App />
    </TodoProvider>
  </React.StrictMode>
);