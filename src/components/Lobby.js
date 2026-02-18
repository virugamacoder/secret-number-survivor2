import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useSocket } from '../context/SocketContext';

const Lobby = () => {
    const { state } = useGame();
    const socket = useSocket();
    const navigate = useNavigate();

    const [secretNumber, setSecretNumber] = useState('');
    const [isReady, setIsReady] = useState(false);
    const [secretError, setSecretError] = useState('');

    const startNumber = state.startNumber || 1;
    const endNumber = state.endNumber || 100;

    useEffect(() => {
        if (state.gamePhase === 'playing') {
            navigate('/game');
        }
        if (!state.roomCode) {
            navigate('/');
        }
    }, [state.gamePhase, state.roomCode, navigate]);

    const handleSetSecret = () => {
        const num = parseInt(secretNumber);
        if (isNaN(num)) {
            setSecretError('Please enter a valid number');
            return;
        }
        if (num < startNumber || num > endNumber) {
            setSecretError(`Number must be between ${startNumber} and ${endNumber}`);
            return;
        }
        setSecretError('');
        setIsReady(true);
        socket.emit('player_ready', {
            roomCode: state.roomCode,
            secretNumber: num
        });
    };

    const handleStartGame = () => {
        if (socket && state.isHost) {
            socket.emit('start_game', {
                roomCode: state.roomCode
            });
        }
    };

    const copyRoomCode = () => {
        navigator.clipboard.writeText(state.roomCode);
    };

    const me = state.players.find(p => p.id === state.playerId);
    const myReadyStatus = me?.isReady || isReady;

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex flex-col items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-2xl w-full">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Room Code</h2>
                    <div
                        className="text-6xl font-mono font-bold text-blue-600 my-4 tracking-widest cursor-pointer hover:text-blue-700 hover:scale-105 transform transition-transform"
                        onClick={copyRoomCode}
                        title="Click to copy"
                    >
                        {state.roomCode}
                    </div>
                    <div className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-2">
                        Range: {startNumber} - {endNumber}
                    </div>
                    <p className="text-gray-500 text-sm">Waiting for players to lock in...</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Players List */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h3 className="font-bold text-gray-700 mb-4 flex items-center justify-between">
                            <span>👥 Players</span>
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                {state.players.length}
                            </span>
                        </h3>
                        <ul className="space-y-2 max-h-60 overflow-y-auto">
                            {state.players.map((player) => (
                                <li key={player.id} className="flex items-center justify-between bg-white p-2 rounded shadow-sm">
                                    <div className="flex items-center space-x-2">
                                        <div className={`w-3 h-3 rounded-full ${player.id === state.playerId ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
                                        <span className={`text-sm ${player.id === state.playerId ? 'font-bold text-gray-900' : 'text-gray-700'}`}>
                                            {player.name} {player.isHost && '👑'}
                                        </span>
                                    </div>
                                    {player.isReady ? (
                                        <span className="text-green-600 text-xs font-bold flex items-center">
                                            <span className="mr-1">🔒</span> Ready
                                        </span>
                                    ) : (
                                        <span className="text-gray-400 text-xs animate-pulse">Thinking...</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Secret Number Selection */}
                    <div className="space-y-4">
                        <div className={`p-6 rounded-lg border-2 shadow-sm transition-all duration-300 ${myReadyStatus
                            ? 'bg-green-50 border-green-300 transform scale-105'
                            : 'bg-white border-blue-200'
                            }`}>
                            <h3 className="font-bold text-gray-800 mb-3 text-center">
                                {myReadyStatus ? '✅ You are Ready!' : '🤫 Secret Number'}
                            </h3>

                            {!myReadyStatus ? (
                                <>
                                    <p className="text-xs text-gray-500 mb-4 text-center">
                                        Pick a number between {startNumber} and {endNumber}. <br />
                                        If this gets eliminated, you're out!
                                    </p>
                                    <div className="flex flex-col gap-3">
                                        <input
                                            type="number"
                                            value={secretNumber}
                                            onChange={(e) => { setSecretNumber(e.target.value); setSecretError(''); }}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSetSecret()}
                                            min={startNumber}
                                            max={endNumber}
                                            placeholder={`${startNumber}-${endNumber}`}
                                            className={`w-full text-center text-xl font-bold py-3 rounded-lg border-2 outline-none transition-colors ${secretError ? 'border-red-400 focus:border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200'
                                                }`}
                                            autoFocus
                                        />
                                        {secretError && (
                                            <p className="text-red-600 text-sm font-medium text-center">⚠️ {secretError}</p>
                                        )}
                                        <button
                                            onClick={handleSetSecret}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transition transform active:scale-95"
                                        >
                                            Lock In Number 🔒
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center">
                                    <div className="text-5xl mb-2">🤐</div>
                                    <p className="text-sm text-green-700 font-medium">
                                        Waiting for other players...
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Start Button (Host Only) */}
                {state.isHost && (
                    <div className="mt-8">
                        <button
                            onClick={handleStartGame}
                            disabled={state.players.length < 2 || !state.players.every(p => p.isReady)}
                            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all duration-200 text-xl flex items-center justify-center space-x-2 ${state.players.length >= 2 && state.players.every(p => p.isReady)
                                    ? 'bg-gradient-to-r from-green-500 to-green-700 text-white transform hover:scale-105'
                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <span>🚀</span>
                            <span>
                                {state.players.length < 2
                                    ? `Need ${2 - state.players.length} more player${2 - state.players.length > 1 ? 's' : ''}`
                                    : state.players.every(p => p.isReady)
                                        ? 'START GAME'
                                        : 'Waiting for players...'}
                            </span>
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-2">
                            {state.players.length < 2
                                ? 'Minimum 2 players required to start the game.'
                                : 'All players must lock in their numbers before starting.'}
                        </p>
                    </div>
                )}

                {/* Waiting Message (Non-Host) */}
                {!state.isHost && (
                    <div className="mt-8 text-center text-gray-500 animate-pulse">
                        {state.players.every(p => p.isReady)
                            ? "Waiting for Host to start the game..."
                            : "Waiting for everyone to get ready..."}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Lobby;
