// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
    // Cette fonction servira plus tard à ouvrir la modale d'ajout
    const handleOpenAddModal = () => {
        console.log("Ouverture de la modale d'ajout !");
        // On ajoutera la logique du state ici plus tard
    };

    return (
        <footer className="app-footer">
            <button className="fab-button" onClick={handleOpenAddModal} title="Ajouter une tâche">
                +
            </button>
        </footer>
    );
};

export default Footer;