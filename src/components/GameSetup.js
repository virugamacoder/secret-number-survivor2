import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const GameSetup = () => {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const [startNumber, setStartNumber] = useState(state.startNumber);
  const [endNumber, setEndNumber] = useState(state.endNumber);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    
    if (startNumber < 1) {
      newErrors.startNumber = 'Start number must be at least 1';
    }
    
    if (endNumber < startNumber) {
      newErrors.endNumber = 'End number must be greater than start number';
    }
    
    if (endNumber - startNumber < 9) {
      newErrors.range = 'Range must be at least 10 numbers for a good game';
    }
    
    if (endNumber - startNumber > 200) {
      newErrors.range = 'Range should not exceed 200 numbers for better performance';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Save game range and move to registration
    dispatch({
      type: 'SET_GAME_RANGE',
      payload: { startNumber: parseInt(startNumber), endNumber: parseInt(endNumber) }
    });
    
    // Move to registration phase
    dispatch({ type: 'LOAD_GAME', payload: { gamePhase: 'registration' } });
    navigate('/registration');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">🎮 Game Setup</h2>
          <p className="text-gray-600">
            Set the number range for the elimination game
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="startNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Start Number
            </label>
            <input
              type="number"
              id="startNumber"
              value={startNumber}
              onChange={(e) => setStartNumber(parseInt(e.target.value) || 1)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.startNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              min="1"
            />
            {errors.startNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.startNumber}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="endNumber" className="block text-sm font-medium text-gray-700 mb-2">
              End Number
            </label>
            <input
              type="number"
              id="endNumber"
              value={endNumber}
              onChange={(e) => setEndNumber(parseInt(e.target.value))}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.endNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              min={startNumber + 1}
            />
            {errors.endNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.endNumber}</p>
            )}
          </div>
          
          {errors.range && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{errors.range}</p>
            </div>
          )}
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-800 mb-2">📊 Game Range Preview</h3>
            <p className="text-sm text-blue-700">
              Numbers: {startNumber} to {endNumber} ({endNumber - startNumber + 1} total)
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={handleBackToHome}
              className="flex-1 bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors shadow-lg"
            >
              ← Back
            </button>
            
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Continue →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GameSetup; 