import { createContext, useContext } from 'react';

// Contexto del tema
export const ThemeContext = createContext();

// Hook personalizado para usar el tema
export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme debe ser usado dentro de ThemeProvider');
    }
    return context;
}
