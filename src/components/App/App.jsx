// src/components/App/App.jsx
import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      {/* Notre En-tête branché au Context */}
      <Header />

      {/* La zone principale de l'application */}
      <main className="main-content">
        <p>Bientôt, la liste des tâches s'affichera ici !</p>
      </main>

      {/* Notre Pied de page avec le bouton d'ajout */}
      <Footer />
    </div>
  );
};

export default App;