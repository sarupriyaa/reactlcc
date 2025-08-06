import Movies from "../data/Movies";
import Card from "../Components/Card";

const MoviesPage = () => {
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
