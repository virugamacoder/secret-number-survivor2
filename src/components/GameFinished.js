import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const GameFinished = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();

  const handleNewGame = () => {
    dispatch({ type: 'RESET_GAME' });
    navigate('/');
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
            <span className="text-5xl">🏆</span>
          </div>

          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Game Complete!
          </h2>

          <p className="text-xl text-gray-600 mb-6">
            The Number Elimination Game has finished.
          </p>
        </div>

        {/* Winner Display */}
        {state.winner && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">
              🎉 Winner: {state.winner.name}
            </h3>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {state.winner.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="text-left">
                <p className="text-lg font-semibold text-gray-800">
                  {state.winner.name}
                </p>
                <p className="text-gray-600">
                  Secret Number: <span className="font-bold text-yellow-600">{state.winner.secretNumber}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Game Statistics */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📊 Final Statistics</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{state.players.length}</p>
              <p className="text-sm text-gray-600">Total Players</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{state.eliminatedNumbers.length}</p>
              <p className="text-sm text-gray-600">Numbers Eliminated</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{state.currentRound}</p>
              <p className="text-sm text-gray-600">Total Rounds</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">{state.endNumber - state.startNumber + 1}</p>
              <p className="text-sm text-gray-600">Number Range</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleNewGame}
            className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            🎮 Start New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameFinished; 