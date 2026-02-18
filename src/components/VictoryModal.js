import React, { useEffect, useState } from 'react';

const VictoryModal = ({ winner, onClose, onNewGame }) => {
  const [showContent, setShowContent] = useState(false);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Animate in the modal content
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Generate confetti
    const confettiColors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    const newConfetti = [];
    
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 3,
      });
    }
    
    setConfetti(newConfetti);
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      {/* Confetti Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute w-2 h-2 rounded-full animate-bounce"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              backgroundColor: piece.color,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
            }}
          />
        ))}
      </div>

      <div className={`bg-white rounded-lg shadow-2xl max-w-lg w-full transform transition-all duration-700 ${
        showContent ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        <div className="p-8 text-center">
          {/* Trophy Icon */}
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto animate-bounce-slow shadow-lg">
              <span className="text-5xl">🏆</span>
            </div>
          </div>

          {/* Victory Title */}
          <h2 className="text-4xl font-bold text-yellow-600 mb-4 animate-pulse-slow">
            VICTORY!
          </h2>

          {/* Winner Info */}
          <div className="mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-white">
                {winner.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-2">
              {winner.name}
            </p>
            <p className="text-gray-600 text-lg">
              is the last survivor!
            </p>
          </div>

          {/* Secret Number */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-700 mb-2">Their Secret Number:</p>
            <p className="text-3xl font-bold text-yellow-600">
              {winner.secretNumber}
            </p>
          </div>

          {/* Victory Message */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-gray-700 font-medium">
              🎉 Congratulations! You've outlasted all other players and won the Number Elimination Game!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onNewGame}
              className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              🎮 New Game
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VictoryModal; 