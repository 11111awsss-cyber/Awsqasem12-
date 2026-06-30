import { useState } from 'react';
import io from 'socket.io-client';
import Game from './Game';

const socket = io('http://localhost:5000');

export default function App() {
  const [room, setRoom] = useState('');
  const [joined, setJoined] = useState(false);

  const joinRoom = () => {
    socket.emit('joinGame', room);
    setJoined(true);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      {!joined ? (
        <>
          <h1>XO Online</h1>
          <input onChange={(e) => setRoom(e.target.value)} placeholder="Room ID" />
          <button onClick={joinRoom}>Join</button>
        </>
      ) : (
        <Game socket={socket} room={room} />
      )}
    </div>
  );
}