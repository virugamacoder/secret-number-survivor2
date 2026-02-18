import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const PlayerRegistration = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState('');
  const [secretNumber, setSecretNumber] = useState('');
  const [errors, setErrors] = useState({});

  const handleAddPlayer = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    
    if (!playerName.trim()) {
      newErrors.name = 'Player name is required';
    }
    
    if (!secretNumber || secretNumber < state.startNumber || secretNumber > state.endNumber) {
      newErrors.number = `Secret number must be between ${state.startNumber} and ${state.endNumber}`;
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Add player
    const newPlayer = {
      id: Date.now().toString(),
      name: playerName.trim(),
      secretNumber: parseInt(secretNumber),
    };
    
    dispatch({ type: 'ADD_PLAYER', payload: newPlayer });
    
    // Reset form
    setPlayerName('');
    setSecretNumber('');
    setErrors({});
  };

  const handleRemovePlayer = (playerId) => {
    dispatch({ type: 'REMOVE_PLAYER', payload: playerId });
  };

  const handleStartGame = () => {
    if (state.players.length < 2) {
      setErrors({ general: 'At least 2 players are required to start the game' });
      return;
    }
    
    dispatch({ type: 'START_GAME' });
    navigate('/game');
  };

  const handleBackToSetup = () => {
    navigate('/setup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="text-center mb-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">👥 Player Registration</h2>
            <p className="text-gray-600">
              Add players and their secret numbers ({state.startNumber} - {state.endNumber})
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-blue-800 mb-2">📋 Instructions</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Each player enters their name and selects a secret number</li>
              <li>• Secret numbers are kept private and not shown to others</li>
              <li>• Duplicate numbers are allowed - multiple players can choose the same number</li>
              <li>• You need at least 2 players to start the game</li>
            </ul>
          </div>
        </div>

        {/* Add Player Form */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Add New Player</h3>
          
          <form onSubmit={handleAddPlayer} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="playerName" className="block text-sm font-medium text-gray-700 mb-2">
                  Player Name
                </label>
                <input
                  type="text"
                  id="playerName"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter player name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="secretNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Secret Number
                </label>
                <input
                  type="number"
                  id="secretNumber"
                  value={secretNumber}
                  onChange={(e) => setSecretNumber(parseInt(e.target.value) || '')}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.number ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder={`${state.startNumber} - ${state.endNumber}`}
                  min={state.startNumber}
                  max={state.endNumber}
                />
                {errors.number && (
                  <p className="mt-1 text-sm text-red-600">{errors.number}</p>
                )}
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-green-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              ➕ Add Player
            </button>
          </form>
        </div>

        {/* Players List */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Registered Players ({state.players.length})
          </h3>
          
          {state.players.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No players registered yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {state.players.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{player.name}</p>
                      <p className="text-sm text-gray-500">Secret number: 🤐</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemovePlayer(player.id)}
                    className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    🗑️ Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error Messages */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{errors.general}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleBackToSetup}
            className="flex-1 bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors shadow-lg"
          >
            ← Back to Setup
          </button>
          
          <button
            onClick={handleStartGame}
            disabled={state.players.length < 2}
            className={`flex-1 font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg ${
              state.players.length >= 2
                ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700 transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            🎮 Start Game ({state.players.length} players)
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerRegistration; 