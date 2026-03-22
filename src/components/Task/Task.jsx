// src/components/Task/Task.jsx
import React, { useState } from 'react';
import { useTodoContext } from '../../context/TodoContext';
import './Task.css';

const Task = ({ task }) => {
    // useState : On crée un état local pour savoir si la tâche est dépliée ou non
    const [isExpanded, setIsExpanded] = useState(false);
    
    // useContext : On utilise la fonction qu'on a préparée dans TodoContext pour récupérer les dossiers
    const { getFoldersForTask } = useTodoContext();
    const taskFolders = getFoldersForTask(task.id);

    // Fonction pour basculer entre mode simple et complet
    const toggleExpand = () => setIsExpanded(!isExpanded);

    // En mode simple, on ne garde que les 2 premiers dossiers
    const displayedFolders = isExpanded ? taskFolders : taskFolders.slice(0, 2);

    return (
        <div className={`task-card ${isExpanded ? 'expanded' : ''}`}>
            <div className="task-header" onClick={toggleExpand}>
                <div className="task-main-info">
                    {/* Le petit triangle qui tourne selon l'état isExpanded */}
                    <span className="expand-icon">{isExpanded ? '▼' : '▶'}</span>
                    <h3>{task.title}</h3>
                </div>
                <div className="task-meta">
                    <span className="task-date">Échéance : {task.date_echeance}</span>
                    {/* On garde task.etat car ça vient du JSON en français */}
                    <span className={`task-etat badge-${task.etat.replace(' ', '-').toLowerCase()}`}>
                        {task.etat}
                    </span>
                </div>
            </div>

            {/* Affichage des dossiers (commun aux deux modes) */}
            {displayedFolders.length > 0 && (
                <div className="task-folders">
                    {displayedFolders.map(folder => (
                        <span key={folder.id} className="folder-badge" style={{ backgroundColor: folder.color }}>
                            {folder.title}
                        </span>
                    ))}
                    {/* Petit indicateur s'il y a des dossiers cachés en mode simple */}
                    {!isExpanded && taskFolders.length > 2 && (
                        <span className="folder-badge more-folders">+{taskFolders.length - 2}</span>
                    )}
                </div>
            )}

            {/* Le contenu "Complet" qui ne s'affiche que si isExpanded est true */}
            {isExpanded && (
                <div className="task-details">
                    {task.description ? <p><strong>Description :</strong> {task.description}</p> : <p className="empty-desc">Aucune description.</p>}
                    
                    {task.equipiers && task.equipiers.length > 0 && (
                        <div className="task-equipiers">
                            <strong>Équipiers :</strong> {task.equipiers.map(eq => eq.name).join(', ')}
                        </div>
                    )}
                    
                    <div className="task-actions">
                        <button className="btn-edit">Modifier</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Task;