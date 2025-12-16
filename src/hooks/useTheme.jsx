import { useState, useEffect } from 'react';

const useTheme = () => {
    const [theme, setTheme] = useState(
        localStorage.getItem('theme') ? localStorage.getItem('theme') : 'system'
    );

    useEffect(() => {
        const element = document.documentElement;
        const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const applyTheme = () => {
            if (theme === 'dark' || (theme === 'system' && darkQuery.matches)) {
                element.classList.add('dark');
            } else {
                element.classList.remove('dark');
            }
        };

        applyTheme();

        const handleSystemChange = (e) => {
            if (theme === 'system') {
                if (e.matches) {
                    element.classList.add('dark');
                } else {
                    element.classList.remove('dark');
                }
            }
        };

        darkQuery.addEventListener('change', handleSystemChange);

        if (theme === 'system') {
            localStorage.removeItem('theme');
        } else {
            localStorage.setItem('theme', theme);
        }

        return () => darkQuery.removeEventListener('change', handleSystemChange);
    }, [theme]);

    return { theme, setTheme };
};

export default useTheme;
