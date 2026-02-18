import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useSocket } from './SocketContext';

const GameContext = createContext();

const initialState = {
  gamePhase: 'home', // 'home', 'lobby', 'setup', 'playing', 'finished'
  roomCode: null,
  playerId: null, // My socket ID
  playerName: '',
  isHost: false,
  startNumber: 1,
  endNumber: 100,
  players: [],
  currentRound: 1,
  currentPlayerIndex: 0,
  eliminatedNumbers: [],
  eliminatedPlayers: [], // Array of IDs
  winner: null,
  error: null,
  lastEliminatedNumber: null,
  gameLog: [], // Track game actions
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PLAYER_NAME':
      return { ...state, playerName: action.payload };

    case 'JOIN_GAME_SUCCESS':
      return {
        ...state,
        gamePhase: 'lobby',
        roomCode: action.payload.roomCode,
        players: action.payload.players,
        isHost: action.payload.players.some(p => p.id === action.payload.myId && p.isHost),
        playerId: action.payload.myId,
        startNumber: action.payload.minNumber || 1,
        endNumber: action.payload.maxNumber || 100,
        error: null
      };

    case 'UPDATE_PLAYERS':
      return {
        ...state,
        players: action.payload,
        isHost: action.payload.some(p => p.id === state.playerId && p.isHost),
      };

    case 'GAME_STARTED':
      return {
        ...state,
        gamePhase: 'playing',
        startNumber: action.payload.minNumber,
        endNumber: action.payload.maxNumber,
        players: action.payload.players || state.players,
        currentRound: 1,
        currentPlayerIndex: 0,
        eliminatedNumbers: [],
        eliminatedPlayers: [],
        winner: null,
        gameLog: [],
        error: null,
      };

    case 'NUMBER_ELIMINATED':
      return {
        ...state,
        eliminatedNumbers: [...state.eliminatedNumbers, action.payload.number],
        // Server sends full player objects now; safely extract IDs
        eliminatedPlayers: [
          ...state.eliminatedPlayers,
          ...action.payload.eliminatedPlayers
            .map(p => (typeof p === 'object' ? p.id : p))
            .filter(id => !state.eliminatedPlayers.includes(id))
        ],
        currentPlayerIndex: action.payload.currentTurnIndex,
        lastEliminatedNumber: action.payload.number,
        gameLog: action.payload.gameLog || state.gameLog,
      };

    case 'GAME_OVER':
      return {
        ...state,
        gamePhase: 'finished',
        winner: action.payload.winner,
      };

    case 'SET_ERROR':
      return { ...state, error: action.payload };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    case 'RESET_GAME':
      return {
        ...initialState,
        playerName: state.playerName
      };

    default:
      return state;
  }
};

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const socket = useSocket();

  // Persist session to localStorage so page refresh can rejoin
  useEffect(() => {
    if (state.roomCode && state.playerName && state.gamePhase !== 'home' && state.gamePhase !== 'finished') {
      localStorage.setItem('sns_session', JSON.stringify({
        roomCode: state.roomCode,
        playerName: state.playerName,
        gamePhase: state.gamePhase,
      }));
    } else if (state.gamePhase === 'home' || state.gamePhase === 'finished') {
      localStorage.removeItem('sns_session');
    }
  }, [state.roomCode, state.playerName, state.gamePhase]);

  useEffect(() => {
    if (!socket) return;

    socket.on('game_created', (game) => {
      dispatch({ type: 'JOIN_GAME_SUCCESS', payload: { ...game, myId: socket.id } });
    });

    socket.on('game_joined', (game) => {
      dispatch({ type: 'JOIN_GAME_SUCCESS', payload: { ...game, myId: socket.id } });
    });

    // Fired after rejoin_game (page refresh reconnect)
    socket.on('game_rejoined', (game) => {
      dispatch({ type: 'JOIN_GAME_SUCCESS', payload: { ...game, myId: socket.id } });
      if (game.gameState === 'PLAYING') {
        dispatch({ type: 'GAME_STARTED', payload: game });
      }
    });

    socket.on('player_joined', ({ players }) => {
      dispatch({ type: 'UPDATE_PLAYERS', payload: players });
    });

    socket.on('player_left', ({ players }) => {
      dispatch({ type: 'UPDATE_PLAYERS', payload: players });
    });

    socket.on('game_started', (game) => {
      dispatch({ type: 'GAME_STARTED', payload: game });
    });

    socket.on('number_eliminated', (data) => {
      dispatch({ type: 'NUMBER_ELIMINATED', payload: data });
    });

    socket.on('game_over', ({ winner }) => {
      dispatch({ type: 'GAME_OVER', payload: { winner } });
    });

    socket.on('error', ({ message }) => {
      dispatch({ type: 'SET_ERROR', payload: message });
    });

    socket.on('player_ready_update', ({ players }) => {
      dispatch({ type: 'UPDATE_PLAYERS', payload: players });
    });

    return () => {
      socket.off('game_created');
      socket.off('game_joined');
      socket.off('game_rejoined');
      socket.off('player_joined');
      socket.off('player_ready_update');
      socket.off('player_left');
      socket.off('game_started');
      socket.off('number_eliminated');
      socket.off('game_over');
      socket.off('error');
    };
  }, [socket]);


  return (
    <GameContext.Provider value={{ state, dispatch, socket }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};