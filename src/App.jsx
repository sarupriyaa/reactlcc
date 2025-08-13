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
// import NavBar from './Components/NavBar';
import Card from "./Components/Card";
import UseState from "./Components/UseState";
import SignUpForm from "./Components/SignUpForm";
import Login from "./Components/Login";
import Logout from "./Components/Logout";
import Navbar2 from "./Components/Navbar2";
import Registration from "./pages/Registration"
import Dashboard from "./Components/Dashboard";
import LoginForm from "./Components/LoginForm";
function App() {
	return (
		<>
		{/* <NavBar/> */}
		{/* <UseEffect/> */}
		{/* <Form/> */}
			<BrowserRouter>
			 <Navbar2 /> 
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/blog" element={<Blog />} />
					<Route path="/about" element={<About />} />
					<Route path="/movies" element={<MoviesPage />} />
					<Route path="/login" element={<LoginForm />} />
					<Route path="/dashboard" element={<Dashboard/>}/>
					<Route path="/registration" element={<Registration/>} />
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
