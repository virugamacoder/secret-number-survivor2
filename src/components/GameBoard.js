import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useSocket } from '../context/SocketContext';
import VictoryModal from './VictoryModal';
import ErrorModal from './ErrorModal';

const GameBoard = () => {
    const { state, dispatch } = useGame();
    const socket = useSocket();
    const navigate = useNavigate();

    const [showVictoryModal, setShowVictoryModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);

    // Route protection: allow 'playing' and 'finished' (finished shows victory modal)
    useEffect(() => {
        if (!state.roomCode || (state.gamePhase !== 'playing' && state.gamePhase !== 'finished')) {
            navigate('/');
        }
    }, [state.roomCode, state.gamePhase, navigate]);

    // Show victory modal when game finishes
    useEffect(() => {
        if (state.gamePhase === 'finished' || state.winner) {
            setShowVictoryModal(true);
        }
    }, [state.gamePhase, state.winner]);

    useEffect(() => {
        if (state.error) {
            setShowErrorModal(true);
        }
    }, [state.error]);

    const handleNumberClick = (number) => {
        if (!socket) return;
        const currentPlayer = state.players[state.currentPlayerIndex];
        // Client-side guard: only emit if it's my turn
        if (!currentPlayer || currentPlayer.id !== state.playerId) return;
        socket.emit('eliminate', { roomCode: state.roomCode, number });
    };

    const handleResetGame = () => {
        dispatch({ type: 'RESET_GAME' });
        navigate('/');
    };

    const handleClearError = () => {
        dispatch({ type: 'CLEAR_ERROR' });
        setShowErrorModal(false);
    };

    const getCurrentPlayer = () => state.players[state.currentPlayerIndex];

    const getNumberClass = (number) => {
        const isEliminated = state.eliminatedNumbers.includes(number);
        const currentPlayer = getCurrentPlayer();
        const isMyTurn = currentPlayer?.id === state.playerId;
        const amIEliminated = state.eliminatedPlayers.includes(state.playerId);

        const base = 'w-12 h-12 md:w-14 md:h-14 flex items-center justify-center text-sm font-bold rounded-lg border-2 transition-all duration-200';

        if (isEliminated) {
            return `${base} bg-red-100 text-red-400 border-red-200 line-through cursor-not-allowed opacity-60`;
        }
        if (amIEliminated || !isMyTurn) {
            return `${base} bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed`;
        }
        return `${base} bg-white text-gray-800 border-gray-300 hover:bg-blue-500 hover:text-white hover:border-blue-600 hover:scale-110 hover:shadow-md cursor-pointer`;
    };

    const numbers = [];
    for (let i = state.startNumber; i <= state.endNumber; i++) {
        numbers.push(i);
    }

    const currentPlayer = getCurrentPlayer();
    const isMyTurn = currentPlayer?.id === state.playerId;
    const amIEliminated = state.eliminatedPlayers.includes(state.playerId);
    const myPlayer = state.players.find(p => p.id === state.playerId);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-700 via-blue-700 to-indigo-800 p-4">
            <div className="max-w-5xl mx-auto space-y-4">

                {/* Top Bar: Player Identity */}
                <div className="bg-white/10 backdrop-blur rounded-xl px-6 py-3 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-gray-900 text-sm">
                            {myPlayer?.name?.[0]?.toUpperCase() || '?'}
                        </div>
                        <span className="font-semibold">{myPlayer?.name || 'Unknown'}</span>
                        {myPlayer?.isHost && <span className="text-yellow-400 text-xs ml-1">👑 Host</span>}
                    </div>
                    <div className="text-sm opacity-75">Room: <span className="font-mono font-bold">{state.roomCode}</span></div>
                </div>

                {/* Turn Indicator */}
                <div className={`rounded-xl shadow-xl p-5 text-center transition-all duration-500 ${state.winner ? 'bg-green-50 border-2 border-green-400' :
                    amIEliminated ? 'bg-red-50 border-2 border-red-300' :
                        isMyTurn ? 'bg-green-50 border-2 border-green-400' : 'bg-white'
                    }`}>
                    {state.winner ? (
                        <div>
                            <div className="text-4xl mb-2">🏆</div>
                            <div className="text-green-700 font-bold text-2xl">
                                {state.winner.id === state.playerId ? 'You Won!' : `${state.winner.name} Wins!`}
                            </div>
                        </div>
                    ) : amIEliminated ? (
                        <div>
                            <div className="text-4xl mb-2">👻</div>
                            <div className="text-red-600 font-bold text-xl">You've been eliminated!</div>
                            <div className="text-gray-500 text-sm mt-1">Spectating the remaining players...</div>
                        </div>
                    ) : (
                        <div>
                            {isMyTurn && <div className="text-green-600 text-xs font-bold uppercase tracking-widest mb-1">⚡ Your Turn</div>}
                            <h2 className={`text-2xl font-bold mb-1 ${isMyTurn ? 'text-green-700' : 'text-gray-800'}`}>
                                {isMyTurn ? '🟢 Choose a Number!' : `⏳ ${currentPlayer?.name}'s turn...`}
                            </h2>
                            <p className="text-gray-400 text-sm">Range: {state.startNumber} – {state.endNumber}</p>
                        </div>
                    )}
                </div>

                {/* Number Grid */}
                <div className={`bg-white rounded-xl shadow-xl p-5 ${isMyTurn && !amIEliminated && !state.winner ? 'ring-2 ring-green-400' : ''}`}>
                    {/* Last Action Strip */}
                    {state.gameLog && state.gameLog.length > 0 && (() => {
                        const last = state.gameLog[state.gameLog.length - 1];
                        return (
                            <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-lg text-sm font-medium ${last.eliminated && last.eliminated.length > 0 ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                                <span>{last.eliminated && last.eliminated.length > 0 ? '💀' : '✅'}</span>
                                <span>
                                    <strong>{last.player}</strong> picked <strong>#{last.number}</strong>
                                    {last.eliminated && last.eliminated.length > 0
                                        ? <> → <strong>{last.eliminated.join(', ')}</strong> eliminated!</>
                                        : <> → Safe</>}
                                </span>
                            </div>
                        );
                    })()}
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-80 overflow-y-auto p-1">
                        {numbers.map((number) => {
                            const isEliminated = state.eliminatedNumbers.includes(number);
                            return (
                                <button
                                    key={number}
                                    onClick={() => handleNumberClick(number)}
                                    className={getNumberClass(number)}
                                    disabled={isEliminated || !isMyTurn || amIEliminated || !!state.winner}
                                >
                                    {number}
                                </button>
                            );
                        })}
                    </div>
                    {!isMyTurn && !amIEliminated && !state.winner && (
                        <p className="text-center text-gray-400 text-sm mt-3">
                            🔒 Grid locked — waiting for {currentPlayer?.name}
                        </p>
                    )}
                </div>

                {/* Players List */}
                <div className="bg-white rounded-xl shadow-xl p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">👥 Players</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {state.players.map((player, index) => {
                            const isEliminated = state.eliminatedPlayers.includes(player.id);
                            const isCurrent = state.currentPlayerIndex === index && !state.winner;
                            const isMe = player.id === state.playerId;

                            return (
                                <div
                                    key={player.id}
                                    className={`p-3 rounded-lg border-2 flex items-center gap-2 transition-all ${isEliminated ? 'bg-red-50 border-red-200 opacity-60' :
                                        isCurrent ? 'bg-green-50 border-green-400 shadow-md scale-105' :
                                            isMe ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'
                                        }`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 ${isEliminated ? 'bg-red-400' : isCurrent ? 'bg-green-500' : 'bg-blue-500'
                                        }`}>
                                        {isEliminated ? '💀' : player.name[0].toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                        <p className={`font-semibold text-sm truncate ${isEliminated ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                                            {player.name} {player.isHost ? '👑' : ''} {isMe ? '(You)' : ''}
                                        </p>
                                        <p className="text-xs">
                                            {isEliminated ? <span className="text-red-500 font-bold">OUT</span> :
                                                isCurrent ? <span className="text-green-600 font-bold">Playing</span> :
                                                    <span className="text-gray-400">Waiting</span>}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Game Action Log */}
                {state.gameLog && state.gameLog.length > 0 && (
                    <div className="bg-white rounded-xl shadow-xl p-5">
                        <h3 className="text-lg font-bold text-gray-800 mb-3">📜 Action Log</h3>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                            {[...state.gameLog].reverse().slice(0, 10).map((log, index) => (
                                <div key={index} className={`flex items-start gap-2 p-2 rounded-lg text-sm ${index === 0 ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                                    <span className="text-lg flex-shrink-0">
                                        {log.eliminated && log.eliminated.length > 0 ? '💀' : '✅'}
                                    </span>
                                    <span>
                                        <span className="font-bold text-blue-700">{log.player}</span>
                                        {' '}picked{' '}
                                        <span className="font-bold text-gray-900">#{log.number}</span>
                                        {log.eliminated && log.eliminated.length > 0 ? (
                                            <span className="text-red-600"> → <strong>{log.eliminated.join(', ')}</strong> eliminated!</span>
                                        ) : (
                                            <span className="text-gray-500"> → Safe, no one eliminated</span>
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Modals */}
                {showVictoryModal && state.winner && (
                    <VictoryModal
                        winner={state.winner}
                        onClose={() => setShowVictoryModal(false)}
                        onNewGame={handleResetGame}
                    />
                )}
                {showErrorModal && state.error && (
                    <ErrorModal
                        error={state.error}
                        onClose={handleClearError}
                    />
                )}
            </div>
        </div>
    );
};

export default GameBoard;
