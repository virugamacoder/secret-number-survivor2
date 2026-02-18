import React, { useEffect, useState } from 'react';

const EliminationModal = ({ players, onClose }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Animate in the modal content
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const isMultiplePlayers = players.length > 1;
  const eliminatedNumber = players[0]?.secretNumber;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg shadow-2xl max-w-lg w-full transform transition-all duration-500 ${
        showContent ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        <div className="p-8 text-center">
          {/* Elimination Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto animate-bounce-slow">
              <span className="text-4xl">💀</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-red-600 mb-4 animate-pulse-slow">
            {isMultiplePlayers ? 'MULTIPLE ELIMINATIONS!' : 'ELIMINATED!'}
          </h2>

          {/* Players Info */}
          <div className="mb-6">
            {isMultiplePlayers ? (
              <div>
                <p className="text-lg text-gray-800 mb-4">
                  The following players were eliminated:
                </p>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {players.map((player, index) => (
                    <div key={player.id} className="flex items-center justify-center space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-red-600">
                          {player.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{player.name}</p>
                        <p className="text-sm text-gray-600">Player {index + 1}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-red-600">
                    {players[0].name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <p className="text-xl font-semibold text-gray-800 mb-2">
                  {players[0].name}
                </p>
                <p className="text-gray-600">
                  has been eliminated!
                </p>
              </div>
            )}
          </div>

          {/* Secret Number Reveal */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-700 mb-2">
              {isMultiplePlayers ? 'Shared Secret Number Revealed:' : 'Secret Number Revealed:'}
            </p>
            <p className="text-2xl font-bold text-red-600">
              {eliminatedNumber}
            </p>
            {isMultiplePlayers && (
              <p className="text-xs text-red-600 mt-1">
                All players with this number were eliminated!
              </p>
            )}
          </div>

          {/* Message */}
          <p className="text-gray-600 mb-6">
            {isMultiplePlayers 
              ? `Their shared secret number (${eliminatedNumber}) was eliminated from the grid.`
              : 'Their secret number was eliminated from the grid.'
            }
          </p>

          {/* OK Button */}
          <button
            onClick={onClose}
            className="bg-red-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-700 transition-colors w-full"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default EliminationModal; 