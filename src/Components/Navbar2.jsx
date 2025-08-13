import { Link } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";
import Navitem from "../data/Navitem";

const Navbar2 = () => {
	const { theme, setTheme } = useTheme();

	function handleClick() {
		setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
	}
    
    

	return (
		<div className={theme === "dark" ? "bg-black text-white flex justify-between items-center p-4" : "bg-white text-black flex justify-between items-center p-4"}>
			<div>
				<img width={200} src="daraz.png" alt="" />
			</div>
			<div className="">
				<ul className="flex space-x-4 gap-6">
					{Navitem.map((item, i) => {
						return (
							<li key={item.id}>
								<Link to={item.to}>
									{/* <item.icon /> */} {item.title}
								</Link>
							</li>
						);
					})}
					<li>
						<button onClick={handleClick}>{theme}</button>
					</li>
				</ul>
			</div>
		</div>
	);
};

export default Navbar2;
