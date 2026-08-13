
export const ROWS = 30 ;
export const COLS = 30 ;

export const createEmptyGrid = () => {
    return Array.from({length:ROWS} , () => Array(COLS).fill(0)) ;
}


export const DIRECTIONS = [   // WRITTEN in clockwise order
  [0, 1], // Right
  [1, 1], // Down-Right
  [1, 0], // Down
  [1, -1], // Down-Left
  [0, -1], // Left
  [-1, -1], // Up-Left
  [-1, 0], // Up
  [-1, 1], // Up-Right
];

export const countActiveCells = (grid: number[][]): number => {
  return grid.reduce(
    (total, row) => total + row.reduce((rowSum, cell) => rowSum + cell, 0),
    0
  );
};
