import React from 'react'
import {use} from 'react';
import { LearnContext } from '../Context/MyContext';
const Blog = () => {
  // const { theme, setTheme } = useTheme();
  
  //   function handleClick() {
  //     setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  //   }
      
  const {college} = use(LearnContext);
  return(
    <div>
    Blog, {college}
  </div>
  )
  }

export default Blog
