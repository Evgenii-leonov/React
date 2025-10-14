
// import { useTheme } from './useTheme';

// export const ThemeToggle = () => {
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <button className="theme-btn" onClick={toggleTheme}>
//       {theme === 'light' ? '🌙 Тёмная' : '☀️ Светлая'}
//     </button>
//   );
// };

// 
import React from "react";
import { useTheme } from './useTheme';


interface ThemeToggle {
  onClick: (message: string) => void;
}

export const ThemeToggle: React.FC<ThemeToggle> = ({ onClick }) => {
  const { theme, toggleTheme } = useTheme();
  const handleClick = () => {
    toggleTheme();
    onClick(theme);
  };

  
  return (
    <button onClick={handleClick}>
       {theme === 'light' ? '🌙 Тёмная' : '☀️ Светлая'}
    </button>
  );
};