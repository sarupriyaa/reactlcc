import React from 'react'

const name = "Lumbini City College";
const tel = "490239";
const address = "Drivertole";
const age = 18;
const english = 50;
const nepali = 60;
const math = 70;

const Conditional = () => {
    if(english >= 40 && math >= 40 && nepali >=40)
        return <div>You have passed.</div>
        else
            return <div>You have failed.</div>
            
  return (
    <div>
      
    </div>
  )
}

export default Conditional
