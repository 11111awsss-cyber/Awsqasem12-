import { useState, useEffect } from 'react';

export default function Game({ socket, room }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState('X');

  const play = (i) => {
    if (board[i]) return;

    const newBoard = [...board];
    newBoard[i] = turn;
    setBoard(newBoard);

    socket.emit('move', { roomId: room, index: i, symbol: turn });
    setTurn(turn === 'X' ? 'O' : 'X');
  };

  useEffect(() => {
    socket.on('opponentMove', ({ index, symbol }) => {
      setBoard(prev => {
        const b = [...prev];
        b[index] = symbol;
        return b;
      });
    });
  }, [socket]);

  return (
    <div>
      <h2>Turn: {turn}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,100px)' }}>
        {board.map((c, i) => (
          <div key={i} onClick={() => play(i)}
            style={{ width:100, height:100, border:'1px solid black',
            display:'flex', justifyContent:'center', alignItems:'center', fontSize:30 }}>
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}