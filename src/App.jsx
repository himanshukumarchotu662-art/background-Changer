import { useState } from 'react'

import './App.css'

function App() {
  const [colour, setColour] = useState('#0c0cd7')

  return(
    <div className="w-full h-screen flex items-center justify-center"
    style={{ backgroundColor: colour }}
    >

      <div className=" fixed flex flex wrap justify-center bottom-12 px-3 py-2 gap-4"
      style={{ backgroundColor: 'rgba(241, 238, 238, 0.93)', padding: '5px', borderRadius: '10px'
      }}>


        <div className="flex justify-center items-center gap-3 px-3 py-2 rounded-3xl"
        

        >
          <button 
          
          onClick={() => setColour('red')}

          className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'red' }}
          >
            RED

        </button>


        <button 
        onClick={() => setColour('pink')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'pink' }}
          >
            PINK

        </button>


        <button 
        onClick={() => setColour('magenta')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'magenta' }}
          >
            MAGENTA

        </button>



        <button 
        onClick={() => setColour('yellow')}
        className="outline-none border-none justify-content text-justify    text-black font-semibold"
          style={{ backgroundColor: 'yellow' }}
          >
          
            YELLOW

        </button>


        <button 
        onClick={() => setColour('orange')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'orange' }}
          >
            ORANGE

        </button>


        <button 
        onClick={() => setColour('blue')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'blue' }}
          >
            BLUE

        </button>


        <button 
        onClick={() => setColour('black')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'black' }}
          >
            BLACK

        </button>


        <button 
        onClick={() => setColour('green')}
        className="outline-none border-none justify-content text-justify    text-white font-semibold"
          style={{ backgroundColor: 'green' }}
          >
            GREEN

        </button>


        <button 
        onClick={() => setColour('white')}
        className="outline-none border-none justify-content text-justify    text-black font-semibold"
          style={{ backgroundColor: 'white' }}
          >
            WHITE

        </button>

        </div>
      </div>
      </div>
  )
}

export default App
