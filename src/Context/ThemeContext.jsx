import React, { createContext, useState, use } from 'react'
export const Theme = createContext();

const ThemeContext = ({children}) => {
    const [theme, setTheme] = useState("light");
  return (
    <Theme.Provider value={{theme, setTheme}}>{children}
    </Theme.Provider>
);
};
export const useTheme = () => {
    const themeContextVlaue = use(Theme);
    if(!themeContextVlaue){
        throw new Error("useTheme must be used within an ThemeProvider");
    }
    return themeContextVlaue;
}

export default ThemeContext
