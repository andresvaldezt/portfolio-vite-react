import { IconBrandGithub, IconBrandLinkedin, IconBrandInstagram } from '@tabler/icons-react';
import flag  from '../assets/Flag_of_Mexico.svg.png'; 
import {JobExperience} from '../components/JobExperience';
import { Skills } from '../components/Skills';
import Hero from "../components/Hero";

export default function HomePage (){
    const socialLink = 'text-fg-muted hover:text-fg'
    const label = 'text-xs font-medium uppercase tracking-wider text-fg-subtle'

    return (
    <div className="mx-auto max-w-5xl px-6">
        <Hero />
        <section id='about' className="scroll-mt-24 border-t border-line py-20">
            <h2 className="mb-10 w-fit text-3xl font-semibold text-gradient">About</h2>
            <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
                <div>
                    <p className='max-w-2xl text-fg-muted leading-relaxed'>
                        Frontend Developer with 7+ years of experience building scalable, high-performance web platforms. Specialized in the React and TypeScript ecosystem, with a strong track record delivering pixel-perfect, responsive interfaces for global e-commerce platforms serving 100+ country markets. Experienced working in cross-functional agile teams, collaborating with design, backend, content, and business stakeholders. Proven ability to lead UI technical decisions, onboard junior developers, and manage release cycles with Azure DevOps.
                    </p>

                    <h3 className={`${label} mt-10 mb-3`}>Education</h3>
                    <p className='font-medium'>B.S. Computer Science Engineering</p>
                    <p className='text-fg-muted'>Universidad Politécnica de Sinaloa</p>
                    <p className='text-sm text-fg-subtle'>Sinaloa, Mexico · 2010 – 2014</p>
                </div>

                <dl className='flex flex-col gap-6'>
                    <div>
                        <dt className={label}>Location</dt>
                        <dd className='mt-1 flex items-center gap-2'>
                            <img src={flag} alt="Mexico flag" width={20} />
                            Guadalajara, México
                        </dd>
                    </div>
                    <div>
                        <dt className={label}>Email</dt>
                        <dd className='mt-1'>
                            <a className="text-fg underline decoration-line underline-offset-4 hover:decoration-fg" href="mailto:andres.valdez.t@gmail.com">
                                andres.valdez.t@gmail.com
                            </a>
                        </dd>
                    </div>
                    <div>
                        <dt className={label}>Languages</dt>
                        <dd className='mt-1 text-fg-muted'>Spanish: Native<br />English: Medium / Advanced</dd>
                    </div>
                    <div>
                        <dt className={label}>Socials</dt>
                        <dd className='mt-2 flex items-center gap-4'>
                            <a target="_blank" rel="noopener noreferrer" aria-label="GitHub" href="https://github.com/andresvaldezt/" className={socialLink}><IconBrandGithub stroke={1.5} size={24}/></a>
                            <a target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" href="https://www.linkedin.com/in/andresvaldeztirado/" className={socialLink}><IconBrandLinkedin stroke={1.5} size={24}/></a>
                            <a target="_blank" rel="noopener noreferrer" aria-label="Instagram" href="https://www.instagram.com/antrick_/" className={socialLink}><IconBrandInstagram stroke={1.5} size={24}/></a>
                        </dd>
                    </div>
                </dl>
            </div>
        </section>
        <JobExperience />
        <Skills />
    </div>
    )
}
