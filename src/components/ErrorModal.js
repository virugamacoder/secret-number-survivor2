import React, { useEffect, useState } from 'react';

const ErrorModal = ({ error, onClose }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Animate in the modal content
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Auto-close after 3 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg shadow-2xl max-w-md w-full transform transition-all duration-500 ${
        showContent ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        <div className="p-8 text-center">
          {/* Error Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto animate-bounce-slow">
              <span className="text-4xl">⚠️</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-orange-600 mb-4 animate-pulse-slow">
            OOPS!
          </h2>

          {/* Error Message */}
          <div className="mb-6">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-lg font-semibold text-orange-800 mb-2">
                Invalid Move!
              </p>
              <p className="text-orange-700">
                {error}
              </p>
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-blue-800 mb-2">💡 Game Rule:</h3>
            <p className="text-sm text-blue-700">
              Players cannot eliminate their own secret number. Choose a different number to eliminate!
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors w-full"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorModal; 