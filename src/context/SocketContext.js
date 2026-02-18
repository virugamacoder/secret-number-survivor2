import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';
        const newSocket = io(BACKEND_URL, {
            reconnection: true,
            reconnectionAttempts: 10,
            reconnectionDelay: 1000,
        });

        newSocket.on('connect', () => {
            // On every (re)connect, check if we have a saved session
            const savedSession = localStorage.getItem('sns_session');
            if (savedSession) {
                try {
                    const { roomCode, playerName, gamePhase } = JSON.parse(savedSession);
                    // Only attempt rejoin if game was in progress (not finished/home)
                    if (roomCode && playerName && (gamePhase === 'lobby' || gamePhase === 'playing')) {
                        console.log(`Attempting to rejoin room ${roomCode} as ${playerName}`);
                        newSocket.emit('rejoin_game', { roomCode, playerName });
                    }
                } catch (e) {
                    localStorage.removeItem('sns_session');
                }
            }
        });

        setSocket(newSocket);

        return () => newSocket.close();
    }, []);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};
