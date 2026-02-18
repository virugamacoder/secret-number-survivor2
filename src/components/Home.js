import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useSocket } from '../context/SocketContext';

const Home = () => {
    const { state, dispatch } = useGame();
    const socket = useSocket();
    const navigate = useNavigate();

    const [playerName, setPlayerName] = useState('');
    const [roomCode, setRoomCode] = useState('');
    const [error, setError] = useState('');

    const [startNumber, setStartNumber] = useState(1);
    const [endNumber, setEndNumber] = useState(100);

    useEffect(() => {
        if (state.gamePhase === 'lobby') {
            navigate('/lobby');
        }
    }, [state.gamePhase, navigate]);

    useEffect(() => {
        if (state.error) {
            setError(state.error);
            const timer = setTimeout(() => {
                dispatch({ type: 'CLEAR_ERROR' });
                setError('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [state.error, dispatch]);

    const handleCreateGame = () => {
        if (!playerName.trim()) {
            setError('Please enter your name');
            return;
        }

        const start = parseInt(startNumber);
        const end = parseInt(endNumber);

        if (isNaN(start) || isNaN(end)) {
            setError('Please enter valid numbers for the range');
            return;
        }

        if (start >= end) {
            setError('Start number must be less than End number');
            return;
        }

        if (socket) {
            socket.emit('create_game', {
                playerName: playerName.trim(),
                range: { min: start, max: end }
            });
        }
    };

    const handleJoinGame = () => {
        if (!playerName.trim()) {
            setError('Please enter your name');
            return;
        }
        if (!roomCode.trim() || roomCode.length !== 4) {
            setError('Please enter a valid 4-digit room code');
            return;
        }
        if (socket) {
            socket.emit('join_game', { roomCode, playerName: playerName.trim() });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-3 sm:p-4">
            <div className="bg-white rounded-xl shadow-2xl p-5 sm:p-8 w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-6 sm:mb-8">
                    <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg border-4 border-white">
                        <span className="text-3xl sm:text-5xl">🎯</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
                        Survivor
                    </h1>
                    <p className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wider mt-1">
                        Multiplayer Edition
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r shadow-sm flex items-center" role="alert">
                        <span className="text-xl mr-2">⚠️</span>
                        <p className="font-medium">{error}</p>
                    </div>
                )}

                {/* Name Input */}
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">
                        Your Name
                    </label>
                    <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleJoinGame()}
                        className="shadow-inner appearance-none border-2 border-gray-200 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-lg"
                        placeholder="Enter your name..."
                        maxLength={20}
                    />
                </div>

                <div className="space-y-4">
                    {/* Create Game Section */}
                    <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-colors">
                        <h3 className="text-blue-800 font-bold mb-4 flex items-center text-lg">
                            <span className="mr-2">👑</span> Host New Game
                        </h3>

                        <div className="flex gap-4 mb-4">
                            <div className="w-1/2">
                                <label className="block text-xs text-blue-600 font-bold uppercase mb-1">Start Number</label>
                                <input
                                    type="number"
                                    value={startNumber}
                                    onChange={(e) => setStartNumber(e.target.value)}
                                    className="w-full rounded-lg border-2 border-blue-200 py-2 px-3 text-center font-mono font-bold text-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none transition-all"
                                />
                            </div>
                            <div className="flex items-center text-gray-400 font-bold pt-4">to</div>
                            <div className="w-1/2">
                                <label className="block text-xs text-blue-600 font-bold uppercase mb-1">End Number</label>
                                <input
                                    type="number"
                                    value={endNumber}
                                    onChange={(e) => setEndNumber(e.target.value)}
                                    className="w-full rounded-lg border-2 border-blue-200 py-2 px-3 text-center font-mono font-bold text-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleCreateGame}
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
                        >
                            Create Room 🚀
                        </button>
                    </div>

                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>

                    {/* Join Game Section */}
                    <div className="bg-green-50 p-6 rounded-xl border-2 border-green-100 hover:border-green-300 transition-colors">
                        <h3 className="text-green-800 font-bold mb-4 flex items-center text-lg">
                            <span className="mr-2">🔑</span> Join Existing Game
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="text"
                                value={roomCode}
                                onChange={(e) => setRoomCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                onKeyDown={(e) => e.key === 'Enter' && handleJoinGame()}
                                className="shadow-inner appearance-none border-2 border-green-200 rounded-lg w-full py-3 px-4 text-center text-gray-700 font-mono font-bold text-xl tracking-widest focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                                placeholder="1234"
                                maxLength="4"
                            />
                            <button
                                onClick={handleJoinGame}
                                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap w-full sm:w-auto"
                            >
                                Join 🎮
                            </button>
                        </div>
                        <p className="text-xs text-green-600 mt-2 text-center">Enter the 4-digit code shared by the host</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
