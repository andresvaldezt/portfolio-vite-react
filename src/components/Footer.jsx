import { IconBrandGithub, IconBrandLinkedin, IconMail } from '@tabler/icons-react';

export function Footer(){
    const currentYear = new Date().getFullYear();
    const iconLink = "text-fg-muted hover:text-fg";

    return(
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-fg-subtle sm:flex-row">
                <p>&copy; {currentYear} Andrés Valdez Tirado. Built with React, Tailwind & Vite.</p>
                <div className="flex gap-5">
                    <a href="https://github.com/andresvaldezt" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
                        <IconBrandGithub stroke={1.5} size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/andresvaldeztirado/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
                        <IconBrandLinkedin stroke={1.5} size={20} />
                    </a>
                    <a href="mailto:andres.valdez.t@gmail.com" aria-label="Email" className={iconLink}>
                        <IconMail stroke={1.5} size={20} />
                    </a>
                </div>
            </div>
        </footer>
    )
}
