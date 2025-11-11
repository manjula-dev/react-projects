
import './App.css';


export default function App() {
  return (
    <>
      {/* <h1>TIC-TAC-TOE</h1> */}
      <div className='container'>
      <Board/>
      </div>
    </>
    
  )
}

function Board(){

   const boxArr=["X","O","","O","X","O","O","","X"];
  return(
   <>
      
   {
    boxArr.map((box,i)=>
      <div className='board' key={i}>
        <span className='board_val'>{boxArr[i]}</span>
      </div>
    )
   }
   </>
  )
}