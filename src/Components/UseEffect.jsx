import React, { useEffect } from 'react'

const UseEffect = () => {
    useEffect(() => {
        console.log("Component mounted.")
    }, []);
  return (
    <div>
      UseEffect
    </div>
  )
}

export default UseEffect
