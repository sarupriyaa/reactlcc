import Movies from "../data/Movies";
import Card from "../Components/Card";
import { useEffect, useState } from "react";
import Loader from "../Components/Loader";

const MoviesPage = () => {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
     setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);
  if(loading){
    return <Loader/>
  }
  
  return (
    <div>
       <h1 style={{textAlign: "center"}}>Movies Page</h1> 
       <div className="app-container">					
				{Movies.map((item, i) => {
					return <Card 
           key={item.id}
           title={item.title}
           image={item.image}
           release={item.release}
           director={item.director}/>;
				})}

        </div>     
    </div>
  )
}

export default MoviesPage
