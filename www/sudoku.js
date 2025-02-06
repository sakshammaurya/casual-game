// Global variables
const boardElement = document.getElementById("sudoku-board");
const messageElement = document.getElementById("message");
const timerElement = document.getElementById("timer");

let completeBoard = [];  // The solution board
let puzzleBoard = [];    // The board shown to the user (with blanks)
let userBoard = [];      // The current state (might include user inputs)

let timerInterval = null;
let elapsedSeconds = 0;
const cellsToRemove = 40; // Adjust for difficulty

// When the page loads, either resume from local storage or generate a new game.
window.onload = () => {
  if (localStorage.getItem("sudokuPuzzle")) {
    loadGame();
  } else {
    newGame();
  }
};

// *******************
// Sudoku Generation
// *******************

// Generate a complete board using backtracking.
function generateCompleteBoard() {
  let board = Array.from({ length: 9 }, () => Array(9).fill(0));

  function isSafe(board, row, col, num) {
    // Check row and column
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num || board[i][col] === num) return false;
    }
    // Check 3x3 grid
    let startRow = row - (row % 3);
    let startCol = col - (col % 3);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[startRow + i][startCol + j] === num) return false;
      }
    }
    return true;
  }

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function fillBoard(row, col) {
    if (row === 9) return true;

    let nextRow = (col === 8) ? row + 1 : row;
    let nextCol = (col === 8) ? 0 : col + 1;

    let numbers = shuffle([1,2,3,4,5,6,7,8,9]);
    for (let num of numbers) {
      if (isSafe(board, row, col, num)) {
        board[row][col] = num;
        if (fillBoard(nextRow, nextCol)) return true;
        board[row][col] = 0;
      }
    }
    return false;
  }

  fillBoard(0, 0);
  return board;
}

// Remove numbers from the complete board to create a puzzle.
function generatePuzzle(completeBoard, cellsToRemove) {
  let puzzle = completeBoard.map(row => row.slice());
  let removed = 0;
  while (removed < cellsToRemove) {
    let row = Math.floor(Math.random() * 9);
    let col = Math.floor(Math.random() * 9);
    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }
  return puzzle;
}

// *******************
// Board Rendering
// *******************

function createBoard() {
  boardElement.innerHTML = "";
  
  // Create 2D array for userBoard (copy of puzzleBoard)
  userBoard = puzzleBoard.map(row => row.slice());
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      let cell = document.createElement("input");
      cell.type = "text";
      cell.className = "cell";
      cell.id = `cell-${row}-${col}`;
      cell.maxLength = 1;
      
      // Add thicker borders for the 3x3 subgrid boundaries.
      if (col % 3 === 0) cell.classList.add("thick-left");
      if (col === 8) cell.classList.add("thick-right");
      if (row % 3 === 0) cell.classList.add("thick-top");
      if (row === 8) cell.classList.add("thick-bottom");

      let value = puzzleBoard[row][col];

      if (value !== 0) {
        cell.value = value;
        cell.disabled = true;
        cell.classList.add("pre-filled");
      } else {
        cell.addEventListener("input", (e) => handleInput(e, row, col));
      }

      boardElement.appendChild(cell);
    }
  }
}

// Update board state when user types a number.
function handleInput(event, row, col) {
  let input = event.target.value;
  if (/^[1-9]$/.test(input)) {
    userBoard[row][col] = parseInt(input);
  } else {
    event.target.value = "";
    userBoard[row][col] = 0;
  }
  saveGame();
}

// *******************
// Game Functionality
// *******************

// Validate the solution.
function checkSolution() {
  if (isSudokuValid(userBoard)) {
    messageElement.textContent = "🎉 Congratulations! Your solution is correct.";
    messageElement.style.color = "green";
  } else {
    messageElement.textContent = "❌ There are mistakes in your solution.";
    messageElement.style.color = "red";
  }
}

// Validate the board (all rows, columns, and 3x3 grids must contain numbers 1-9 without repetition).
function isSudokuValid(board) {
  function isValidSet(numbers) {
    let set = new Set();
    for (let num of numbers) {
      if (num === 0) return false; // Incomplete board
      if (set.has(num)) return false; // Duplicate found
      set.add(num);
    }
    return true;
  }
  // Check rows and columns
  for (let i = 0; i < 9; i++) {
    let row = [];
    let col = [];
    for (let j = 0; j < 9; j++) {
      row.push(board[i][j]);
      col.push(board[j][i]);
    }
    if (!isValidSet(row) || !isValidSet(col)) return false;
  }
  // Check 3x3 grids
  for (let row = 0; row < 9; row += 3) {
    for (let col = 0; col < 9; col += 3) {
      let grid = [];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          grid.push(board[row + i][col + j]);
        }
      }
      if (!isValidSet(grid)) return false;
    }
  }
  return true;
}

// Reveal a hint by filling one empty cell with the correct value.
function giveHint() {
  let emptyCells = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (userBoard[row][col] === 0) {
        emptyCells.push({ row, col });
      }
    }
  }
  if (emptyCells.length === 0) return;
  // Choose a random empty cell.
  let { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  userBoard[row][col] = completeBoard[row][col];
  let cellElem = document.getElementById(`cell-${row}-${col}`);
  cellElem.value = completeBoard[row][col];
  cellElem.disabled = true;
  cellElem.classList.add("pre-filled");
  saveGame();
}

// Start a new game.
function newGame() {
  // Stop any existing timer.
  if (timerInterval) clearInterval(timerInterval);
  
  // Generate complete solution board.
  completeBoard = generateCompleteBoard();
  // Generate puzzle board by removing cells.
  puzzleBoard = generatePuzzle(completeBoard, cellsToRemove);
  // Reset message.
  messageElement.textContent = "";
  // Reset timer.
  elapsedSeconds = 0;
  timerElement.textContent = `Time: 0s`;
  timerInterval = setInterval(() => {
    elapsedSeconds++;
    timerElement.textContent = `Time: ${elapsedSeconds}s`;
    saveGame();
  }, 1000);
  // Create the board.
  createBoard();
  // Save game state.
  saveGame();
}

// *******************
// Local Storage Handling
// *******************

// Save the game state to local storage.
function saveGame() {
  const gameState = {
    completeBoard,
    puzzleBoard,
    userBoard,
    elapsedSeconds
  };
  localStorage.setItem("sudokuPuzzle", JSON.stringify(gameState));
}

// Load the game state from local storage.
function loadGame() {
  const state = JSON.parse(localStorage.getItem("sudokuPuzzle"));
  if (state) {
    completeBoard = state.completeBoard;
    puzzleBoard = state.puzzleBoard;
    userBoard = state.userBoard;
    elapsedSeconds = state.elapsedSeconds;
    timerElement.textContent = `Time: ${elapsedSeconds}s`;
    createBoard();
    // Resume timer
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      timerElement.textContent = `Time: ${elapsedSeconds}s`;
      saveGame();
    }, 1000);
  }
}
