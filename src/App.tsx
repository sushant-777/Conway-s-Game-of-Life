import { useCallback, useEffect, useRef, useState } from "react"
import { COLS, createEmptyGrid, DIRECTIONS, ROWS,countActiveCells } from "./utils/utils";
import { twMerge} from "tailwind-merge";
import { PlayPauseButton } from "./componenets/PlayPauseButton";
import { Button } from "./componenets/Button";
import { Select } from "./componenets/Select";

function App() {

  const [grid,setGrid] = useState<number[][] > (createEmptyGrid()) ; 
  const [isPlaying , setIsPlaying] = useState(false) ;
  const [isMouseDown , setIsMouseDown] = useState(false) ;
  const [speed , setSpeed] = useState(100) ;

  const getGridSize = () => {
    const size = Math.min(
      (window.innerWidth - 32)/COLS,
      (window.innerWidth - 200)/ROWS,
      15
    )
    return size
  }
  const [cellSize, setCellSize] = useState(getGridSize()) ;

  useEffect(() => {
    const handleResize = () =>  {
      setCellSize(getGridSize());
    }
    window.addEventListener('resize',handleResize) ;

    return () => {
      window.removeEventListener('resize',handleResize) ;
    }
  },[])

  const speedRef = useRef(speed) ;
  speedRef.current = speed ;

  const playingRef = useRef(isPlaying) ;
  playingRef.current = isPlaying ;

  const runGameOfLife = useCallback(() => {
    if(!playingRef.current){
      return ;
    }

    setGrid((currentGrid) =>{
      const newGrid = currentGrid.map((arr)=>[...arr]) ;

      for(let row=0 ; row < ROWS ;row++){
        for(let col=0 ; col<COLS ; col++){
          let liveNeighbours = 0 ;

          DIRECTIONS.forEach(([directionX,directionY]) => {
            const neighbourRow = row + directionX ;
            const neighbourCol = col + directionY ;

             if(
              neighbourRow >= 0 &&
              neighbourRow < ROWS &&                
              neighbourCol >= 0 &&                
              neighbourCol < COLS               
             ) {
                liveNeighbours += currentGrid[neighbourRow][neighbourCol] ? 1 : 0 ;
             }
          })

          if(liveNeighbours < 2 || liveNeighbours > 3){
            newGrid[row][col] = 0;
          }else if(currentGrid[row][col] === 0 &&liveNeighbours === 3){
              newGrid[row][col] = 1 ;
          }
        }
      }

      return newGrid ;
    } ) ;

    setTimeout(runGameOfLife,speedRef.current) ;
  },[setGrid]) ;

   const handleMouseDown = () => {
    setIsMouseDown(true) ;
   }

   const handleMouseUp = () => {
    setIsMouseDown(false) ;
   }

   const toggleCellState = (rowToToggle: number , colToToggle: number) => {
    const newGrid = grid.map((row,rowIndex) =>
      row.map((cell,colIndex) =>
      rowIndex === rowToToggle && colIndex === colToToggle ? (cell ? 0 : 1) :cell
   ))
    setGrid(newGrid) ;
   }
   const handleMouseEnter = (row: number , col: number) => {
    if(isMouseDown){
      // toggle the cell state
      toggleCellState(row,col) ;
    }
   }

    

  return (
    <div className="bg-blue-400 h-screen w-screen flex items-center  font-bold  flex-col gap-4  p-4  relative">
     <h1 className="md:text-2xl text-xl w-72 mx-auto bg-amber-500 text-slate rounded-2xl text-center">Conway's Game of Life</h1>
     <div className="flex gap-4 items-center">
        <PlayPauseButton 
        isPlaying = {isPlaying}
          onClick={() => {
            setIsPlaying(!isPlaying) ;
            if(!isPlaying){
              playingRef.current = true ;
              // run simulation
              runGameOfLife() ;
            }
          }}
        />
        <Button
         onClick = {()=>{
          const rows = [] 
          for(let i=0 ;i < ROWS ;i++){
            rows.push(
              Array.from(Array(COLS),() => (Math.random() > 0.8 ? 1 : 0))
            ) ;
          }
          setGrid(rows) ;
        }}
        >
          Seed 
        </Button>
        <Button
        onClick={() => {
          setGrid(createEmptyGrid()) ;
          setIsPlaying(false) ;
        }}
        >
          Clear
        </Button>
        <Select
        label="speed selector"
        value={speed}
        onChange={(e) => setSpeed(parseInt(e.target.value))}
        >
          <option value="1000">Slow</option>
          <option value="500">Medium</option>
          <option value="100">Fast</option>
          <option value="50">Lightning</option>
          <option value="10">Blink</option>
        </Select>
     </div>
     <p className="text-Black font-bold underline">
         Active Cells: {countActiveCells(grid)}
      </p>
     <div
       style={{
        display:"grid" ,
        gridTemplateColumns: `repeat(${COLS},${cellSize}px)`,
        gridTemplateRows: `repeat(${ROWS},${cellSize}px)`,
       }}
     >
      {grid.map((rows,originalRowIndex) =>
        rows.map((col,originalColIndex) => (
          <button
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseEnter={() => {
            handleMouseEnter(originalRowIndex,originalColIndex) ;
          }}
          onClick={() => {
            toggleCellState(originalRowIndex,originalColIndex) ;
          }}
            key = {`${originalRowIndex} - ${originalColIndex}`}
            className={twMerge("border border-[#9050e9]" , 
              // grid[originalRowIndex][originalColIndex] 
              col
              ? "bg-purple-400" 
              : "bg-white"
             )}
          />
        ))
        )}
     </div>
    </div>
  ) ;
}


export default App


