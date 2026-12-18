import { useState, useEffect } from 'react';
import { ThemeContext } from './themeState.js';

// Proveedor del contexto
export function ThemeProvider({ children }) {
    // Cargar tema guardado al inicializar el estado
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

    // Sincronizar la clase del documento con el tema
    useEffect(() => {
        document.documentElement.classList.toggle('light', theme === 'light');
    }, [theme]);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
