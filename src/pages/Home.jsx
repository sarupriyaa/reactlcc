import React, { useEffect } from 'react'
import Loader from '../Components/Loader'
import UseState from "../Components/UseState"
import { useState } from 'react'
import FetchData from '../Components/FetchData'
import { useTheme } from "../Context/ThemeContext";


const Home = () => {
  const { theme, setTheme } = useTheme();
  
    function handleClick() {
      setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    }
const [loading, setLoading] = useState(false);

useEffect(() => {
   setTimeout(() => {
    setLoading(false);
  }, 1000);
}, []);

if(loading){
  return <Loader/>
}
else{
  return(
  <div className={theme === "dark" ? "bg-black text-white flex justify-between items-center p-4" : "bg-white text-black flex justify-between items-center p-4"}>

       <UseState/> 
       <FetchData/>
    </div>
  )
}

  // return (
  //   <div>
  //      {/* <UseState/>  */}
  //     {/* <Loader/> */}
  //   </div>
  // )
}

export default Home
