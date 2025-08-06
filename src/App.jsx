import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";	
import Contact from "./pages/Contact";
import Movies from "./data/Movies";
import MoviesPage from "./pages/MoviesPage";
//import UseEffect from "./Components/UseEffect";
//  import Props from "./components/Props";
import NavBar from './Components/NavBar';
import Card from "./Components/Card";
import UseState from "./Components/UseState";
import SignUpForm from "./Components/SignUpForm";
import Login from "./Components/Login";

function App() {
	return (
		<>
		{/* <NavBar/> */}
		{/* <UseEffect/> */}
		{/* <Form/> */}
			<BrowserRouter>
			 <NavBar /> 
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/blog" element={<Blog />} />
					<Route path="/about" element={<About />} />
					<Route path="/movies" element={<MoviesPage />} />
					<Route path="/login" element={<Login />} />
				</Routes>
			</BrowserRouter>
			{/* <SignUpForm/> */}
			{/* <Login/> */}
						{/* <UseState/> */}
			{/* <div className="app-container">					
				{Movies.map((item, i) => {
					return <Card 
           title={item.title}
           image={item.image}
           release={item.release}
           director={item.director}/>;
				})} 
            </div> */}
        {/* <CompA data="This is data from component " /> */}
			{/* </div>  */}
			{/* <Props title="Lumbini City College" /> */}
		</>
	);
}

export default App;
