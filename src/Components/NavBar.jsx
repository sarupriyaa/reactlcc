import { Link } from "react-router-dom"
import { FaHome } from "react-icons/fa";
import { IoIosContact } from "react-icons/io";
import { FaBlog } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import React from "react";
import Navitem from "../data/Navitem";
import { useTheme } from "../Context/ThemeContext";
const NavBar = () => {
      const {theme, setTheme} = useTheme();
  function handleClick(){
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));

    // alert("Button clicked!")
  }
  return (
    <div className='nav'>
              <img  src="https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png" alt="daraz" className='daraz1' />  
        <div className='nav-links'>
            <ul>
                {/* <li><Link to="/"><FaHome />Home</Link></li>
                <li><Link to="/contact"><FaPhoneAlt />Contact</Link></li>  
                <li><Link to="/blog"><FaBlog />Blog</Link></li>
                <li><Link to="/about"><IoIosContact />About</Link></li>
                <li><Link to="/movies"><FaBlog />Movies</Link></li>  */}
                {Navitem.map((item, i) => {
                  return(
                    <li key={item.id}>
                      <Link to={item.to}>
                     {/* <item.icon/>*/}{item.title} </Link>
                    </li>
                  )
                })} 
                <li>
                  <button onClick={handleClick}>{theme}</button>
                </li>
            </ul> 
        </div>
      
    </div>
  )
}

export default NavBar
