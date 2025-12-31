import { useState } from 'react';
import './App.css';
import { validateCols, validateRows, validateSubGrids } from './Utils';
const arr = Array.from({ length: 9 }, () => Array(9).fill(""));
function App() {
  const [board, setBoard] = useState(arr);
  const [invalidCells, setInvalidCells] = useState(new Set());
  const [ok, setOk] = useState(false);
  const [show, setShow] = useState(false);

  const handleChange = (e, i, j) => {
    const num = Number(e.target.value);
    setBoard((prev) => {
      const newBoard = prev.map(row => [...row]);
      newBoard[i][j] = num;
      return newBoard;
    });
  }

  const isValid = () => {
    const res = new Set();
    validateRows(board, res);
    validateCols(board, res);
    validateSubGrids(board, res);
    setInvalidCells(res);
    setShow(true);
    if (res.size > 0) {
      setOk(false);
    } else {
      setOk(true);
    }
  }

  const reset = () => {
    setBoard(Array.from({ length: 9 }, () => Array(9).fill("")));
    setInvalidCells(new Set());
    setShow(false);
  }

  const showMessage = () => {
    if (ok) {
      return <p style={{ color: "green", marginTop: "5px" }}>✅ Sudoku is valid so far!</p>
    }
    return <p style={{ color: "lightcoral", marginTop: "5px" }}>❌ Invalid Sudoku! Conflicts found.</p>
  }

  const renderedCells = board.map((row, i) => {
    return row.map((ele, j) => {
      return <input className='cell' type='number' min="0" max="9" value={ele} onChange={(e) => handleChange(e, i, j)} style={{ backgroundColor: invalidCells.has(JSON.stringify([i, j])) ? 'lightcoral' : 'lightgray' }}></input>
    });
  });


  return (
    <div className='container'>
      <h1>Sudoku Validator</h1>
      <p>Enter numbers 1-9 and validate the board.</p>
      <div className='board'>
        {renderedCells}
      </div>
      <div className='btncontainer'>
        <button className='validatebtn' onClick={isValid}>Validate</button>
        <button className='clearbtn' onClick={reset}>Clear</button>
      </div>
      {show ? showMessage() : null}
    </div>
  );
}

export default App;