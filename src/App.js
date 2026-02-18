import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Home from './components/Home';
import Lobby from './components/Lobby';
import GameSetup from './components/GameSetup';
import PlayerRegistration from './components/PlayerRegistration';
import GameBoard from './components/GameBoard';
import GameFinished from './components/GameFinished';

const App = () => {
  return (
    <GameProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lobby" element={<Lobby />} />
          <Route path="/game" element={<GameBoard />} />
          <Route path="/finished" element={<GameFinished />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </GameProvider>
  );
};

export default App; 