import { IconMoon, IconMenu2, IconSun, IconX } from '@tabler/icons-react';
import { useTheme } from '../context/themeState.js';
import { navbarLinks } from '../data/navbarLinks';
import { useState } from 'react';

export function Header(){
    const linkStyles = 'text-sm text-fg-muted hover:text-fg'
    const [open, setOpen] = useState(false)

    return(
        <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
            <nav aria-label="Main" className='mx-auto flex max-w-5xl items-center justify-between px-6 h-16'>
                <a href="/" className='group flex items-center gap-2.5'>
                    <span
                        className='grid h-8 w-8 place-items-center rounded-lg bg-gradient-accent text-xs font-bold text-(--on-accent) transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none'
                        aria-hidden="true"
                    >
                        AV
                    </span>
                    <span className='text-gradient bg-[length:200%_auto] bg-left text-lg font-bold tracking-tight transition-[background-position] duration-500 group-hover:bg-right motion-reduce:transition-none'>
                        Andrés Valdez
                    </span>
                </a>

                <div className='flex items-center gap-6'>
                    <ul className='hidden sm:flex items-center gap-6'>
                        {navbarLinks.map((item) => (
                            <li key={item.id}>
                                <a className={linkStyles} href={item.url} {...(item.isExternal && { target: '_blank', rel: 'noopener noreferrer' })}>{item.title}</a>
                            </li>
                        ))}
                    </ul>
                    <ThemeButton />
                    <button
                        className='sm:hidden text-fg-muted hover:text-fg cursor-pointer'
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                    >
                        {open ? <IconX stroke={1.5} /> : <IconMenu2 stroke={1.5} />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu: animates height via grid rows (0fr -> 1fr); inert keeps closed links out of tab order */}
            <div
                id="mobile-menu"
                inert={!open}
                className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className='overflow-hidden'>
                    <ul className='flex flex-col gap-4 border-t border-line px-6 py-4'>
                        {navbarLinks.map((item, index) => (
                            <li
                                key={item.id}
                                className={`transition-all duration-300 ease-out motion-reduce:transition-none ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}
                                style={{ transitionDelay: open ? `${index * 50}ms` : '0ms' }}
                            >
                                <a onClick={() => setOpen(false)} className={linkStyles} href={item.url} {...(item.isExternal && { target: '_blank', rel: 'noopener noreferrer' })}>{item.title}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    )
}

const ThemeButton = () => {
    const {theme, toggleTheme} = useTheme()

    return(
        <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="text-fg-muted hover:text-fg cursor-pointer"
        >
            {theme === 'dark' ? <IconSun stroke={1.5} size={20} /> : <IconMoon stroke={1.5} size={20} />}
        </button>
    )
}
