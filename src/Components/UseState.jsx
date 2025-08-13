import React from 'react'
import { useState, useEffect } from 'react';

const UseState = () => {
    // var count = 0;
     const [count, setCount] = useState(0)

    function handleIncrease(){
        setCount(count + 1);
        console.log(count);
     }
     function handleDecrease(){
         if(count > 0 )
        setCount(count - 1),
        console.log(count);
     }
     //const [toggle, setToggle] = useState(true)
    
    // function on(){
    //     setToggle(!toggle);
    // }
  useEffect(() => {
          console.log("Component mounted.")
      }, [count]);
  
 
  return (
     <div>
       {count} <br />
       <button type='button' onClick={handleIncrease} className='inc'>Increase</button>
      <br /><br />
       <button type='button' onClick={handleDecrease} className='inc'>Decrease</button>
     </div>
    // <div>
    //     {toggle ? "ON" : "OFF"} <br />
    //     <button onClick={on}>Toggle</button>

    // </div>
  )
}

export default UseState
